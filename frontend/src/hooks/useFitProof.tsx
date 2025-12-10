import { ethers } from "ethers";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FhevmInstance } from "../fhevm/types";
import { FhevmDecryptionSignature } from "../fhevm/FhevmDecryptionSignature";
import { GenericStringStorage } from "../fhevm/GenericStringStorage";
import { FitProofTrackerABI } from "../abi/FitProofTrackerABI";
import { FitProofTrackerAddresses } from "../abi/FitProofTrackerAddresses";

type ClearValueType = {
  handle: string;
  clear: string | bigint | boolean;
};

function getFitProofByChainId(chainId: number | undefined): {
  abi: typeof FitProofTrackerABI.abi;
  address?: `0x${string}`;
  chainId?: number;
} {
  if (!chainId) {
    return { abi: FitProofTrackerABI.abi };
  }

  const entry = FitProofTrackerAddresses[chainId.toString() as keyof typeof FitProofTrackerAddresses];

  if (!entry || !("address" in entry) || entry.address === ethers.ZeroAddress) {
    return { abi: FitProofTrackerABI.abi, chainId };
  }

  return {
    address: entry.address as `0x${string}`,
    chainId: entry.chainId ?? chainId,
    abi: FitProofTrackerABI.abi,
  };
}

export const useFitProof = (parameters: {
  instance: FhevmInstance | undefined;
  fhevmDecryptionSignatureStorage: GenericStringStorage;
  provider: ethers.Eip1193Provider | undefined;
  chainId: number | undefined;
  signer: ethers.JsonRpcSigner | undefined;
}) => {
  const {
    instance,
    fhevmDecryptionSignatureStorage,
    chainId,
    signer,
  } = parameters;

  const [totalScoreHandle, setTotalScoreHandle] = useState<string | undefined>(undefined);
  const [clearTotalScore, setClearTotalScore] = useState<ClearValueType | undefined>(undefined);
  const [recordCount, setRecordCount] = useState<number>(0);
  const [userRecords, setUserRecords] = useState<{ timestamps: bigint[]; workoutTypes: number[]; recordCount: number } | undefined>(undefined);
  const [typeScores, setTypeScores] = useState<Record<number, { handle: string; clear?: number }>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isDecrypting, setIsDecrypting] = useState<boolean>(false);
  const [isDecryptingType, setIsDecryptingType] = useState<number | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const clearTotalScoreRef = useRef<ClearValueType>(undefined);
  const fitProofRef = useRef<ReturnType<typeof getFitProofByChainId> | undefined>(undefined);
  const typeScoresDecryptedRef = useRef<Record<number, number>>({});

  const fitProof = useMemo(() => {
    const c = getFitProofByChainId(chainId);
    fitProofRef.current = c;
    if (!c.address) {
      setMessage(`FitProof contract not deployed to chainId=${chainId}`);
    }
    return c;
  }, [chainId]);

  const isDeployed = useMemo(() => {
    return Boolean(fitProof.address && fitProof.address !== ethers.ZeroAddress);
  }, [fitProof.address]);

  const canSubmit = useMemo(() => {
    return Boolean(fitProof.address && instance && signer && !isSubmitting && !isRefreshing);
  }, [fitProof.address, instance, signer, isSubmitting, isRefreshing]);

  const canDecrypt = useMemo(() => {
    return Boolean(
      fitProof.address &&
      instance &&
      signer &&
      !isRefreshing &&
      !isDecrypting &&
      totalScoreHandle &&
      totalScoreHandle !== ethers.ZeroHash &&
      totalScoreHandle !== clearTotalScore?.handle
    );
  }, [fitProof.address, instance, signer, isRefreshing, isDecrypting, totalScoreHandle, clearTotalScore]);

  const refreshTotalScore = useCallback(async () => {
    if (isRefreshing) return;

    if (!fitProofRef.current?.address || !signer) {
      setTotalScoreHandle(undefined);
      return;
    }

    setIsRefreshing(true);

    try {
      const provider = await signer.provider;
      const contract = new ethers.Contract(
        fitProofRef.current.address,
        fitProofRef.current.abi,
        provider
      );

      const userAddress = await signer.getAddress();
      const [encTotalScore, count] = await contract.getTotalScore(userAddress);
      setTotalScoreHandle(encTotalScore);
      setRecordCount(Number(count));

      // Also fetch user records (including workout types)
      const [timestamps, workoutTypes, recordCount] = await contract.getUserRecords(userAddress);
      setUserRecords({ 
        timestamps, 
        workoutTypes: workoutTypes.map((t: bigint) => Number(t)),
        recordCount: Number(recordCount) 
      });

      // Get total scores for each type (parallel fetching)
      const typeScorePromises = [];
      for (let type = 0; type < 4; type++) {
        typeScorePromises.push(
          contract.getTypeScore(userAddress, type).catch(() => null)
        );
      }
      
      const typeScoreHandles = await Promise.all(typeScorePromises);
      setTypeScores(prev => {
        const updatedTypeScores: Record<number, { handle: string; clear?: number }> = {};
        
        typeScoreHandles.forEach((handle, type) => {
          if (handle && handle !== ethers.ZeroHash && handle !== "0x0000000000000000000000000000000000000000000000000000000000000000") {
            // Keep decrypted values (from ref)
            const existingClear = typeScoresDecryptedRef.current[type];
            updatedTypeScores[type] = { 
              handle: handle,
              ...(existingClear !== undefined && { clear: existingClear })
            };
          }
        });
        
        return { ...prev, ...updatedTypeScores };
      });
    } catch (e) {
      setMessage("Failed to fetch total score: " + (e as Error).message);
    } finally {
      setIsRefreshing(false);
    }
  }, [signer]);

  useEffect(() => {
    refreshTotalScore();
  }, [refreshTotalScore]);

  const decryptTypeScore = useCallback(async (workoutType: number) => {
    if (isDecryptingType !== null || !instance || !signer || !fitProof.address) {
      return;
    }

    const typeScore = typeScores[workoutType];
    if (!typeScore || !typeScore.handle || typeScore.handle === ethers.ZeroHash) {
      setMessage("No data for this workout type yet");
      return;
    }

    if (typeScore.clear !== undefined) {
      return; // Already decrypted
    }

    setIsDecryptingType(workoutType);
    setMessage(`Starting decryption for workout type ${workoutType}...`);

    try {
      const sig = await FhevmDecryptionSignature.loadOrSign(
        instance,
        [fitProof.address as `0x${string}`],
        signer,
        fhevmDecryptionSignatureStorage
      );

      if (!sig) {
        setMessage("Failed to create decryption signature");
        return;
      }

      setMessage("Calling FHEVM userDecrypt...");

      const res = await instance.userDecrypt(
        [{ handle: typeScore.handle, contractAddress: fitProof.address as `0x${string}` }],
        sig.privateKey,
        sig.publicKey,
        sig.signature,
        sig.contractAddresses,
        sig.userAddress,
        sig.startTimestamp,
        sig.durationDays
      );

      setMessage("Decryption complete!");

      const clear = Number((res as Record<string, bigint>)[typeScore.handle]);
      
      // Save to ref and state
      typeScoresDecryptedRef.current[workoutType] = clear;
      setTypeScores(prev => ({
        ...prev,
        [workoutType]: { ...prev[workoutType], clear }
      }));

      const typeNames = ['Push-ups', 'Running', 'Cycling', 'Strength Training'];
      setMessage(`${typeNames[workoutType]} total score: ${clear}`);
    } catch (e) {
      setMessage("Decryption failed: " + (e as Error).message);
    } finally {
      setIsDecryptingType(null);
    }
  }, [instance, signer, fitProof.address, fhevmDecryptionSignatureStorage, typeScores, isDecryptingType]);

  const decryptTotalScore = useCallback(async () => {
    if (isDecrypting || !totalScoreHandle || !instance || !signer || !fitProof.address) {
      return;
    }

    if (totalScoreHandle === clearTotalScoreRef.current?.handle) {
      return;
    }

    if (totalScoreHandle === ethers.ZeroHash) {
      setClearTotalScore({ handle: totalScoreHandle, clear: BigInt(0) });
      clearTotalScoreRef.current = { handle: totalScoreHandle, clear: BigInt(0) };
      return;
    }

    setIsDecrypting(true);
    setMessage("Starting decryption...");

    try {
      const sig = await FhevmDecryptionSignature.loadOrSign(
        instance,
        [fitProof.address as `0x${string}`],
        signer,
        fhevmDecryptionSignatureStorage
      );

      if (!sig) {
        setMessage("Failed to create decryption signature");
        return;
      }

      setMessage("Calling FHEVM userDecrypt...");

      const res = await instance.userDecrypt(
        [{ handle: totalScoreHandle, contractAddress: fitProof.address as `0x${string}` }],
        sig.privateKey,
        sig.publicKey,
        sig.signature,
        sig.contractAddresses,
        sig.userAddress,
        sig.startTimestamp,
        sig.durationDays
      );

      setMessage("Decryption complete!");

      const clear = (res as Record<string, bigint>)[totalScoreHandle];
      setClearTotalScore({ handle: totalScoreHandle, clear });
      clearTotalScoreRef.current = { handle: totalScoreHandle, clear };

      setMessage(`Total score: ${clear}`);
    } catch (e) {
      setMessage("Decryption failed: " + (e as Error).message);
    } finally {
      setIsDecrypting(false);
    }
  }, [instance, signer, totalScoreHandle, fitProof.address, fhevmDecryptionSignatureStorage]);

  const submitWorkout = useCallback(async (workoutValue: number, workoutType: number = 0) => {
    if (isSubmitting || !fitProof.address || !instance || !signer) {
      return;
    }

    if (workoutValue <= 0 || workoutValue > 10000) {
      setMessage("Workout value must be between 1-10000");
      return;
    }

    setIsSubmitting(true);
    setMessage(`Starting encryption and submission of workout value ${workoutValue}...`);

    try {
      const userAddress = await signer.getAddress();
      const input = instance.createEncryptedInput(
        fitProof.address as `0x${string}`,
        userAddress
      );
      input.add32(workoutValue);

      setMessage("Encrypting (this may take a few seconds)...");
      const enc = await input.encrypt();

      setMessage("Calling contract submitWorkout...");
      const contract = new ethers.Contract(
        fitProof.address,
        fitProof.abi,
        signer
      );

      const tx = await contract.submitWorkout(enc.handles[0], enc.inputProof, workoutType);
      setMessage(`Transaction submitted: ${tx.hash}, waiting for confirmation...`);

      await tx.wait();
      setMessage("Submission successful!");

      // Refresh total score
      await refreshTotalScore();
    } catch (e) {
      setMessage("Submission failed: " + (e as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  }, [instance, signer, fitProof.address, fitProof.abi, refreshTotalScore, isSubmitting]);

  return {
    contractAddress: fitProof.address,
    isDeployed,
    canSubmit,
    canDecrypt,
    submitWorkout,
    decryptTotalScore,
    decryptTypeScore,
    refreshTotalScore,
    totalScore: clearTotalScore?.clear ? Number(clearTotalScore.clear) : undefined,
    recordCount,
    userRecords,
    typeScores,
    isSubmitting,
    isDecrypting,
    isDecryptingType,
    isRefreshing,
    message,
  };
};

