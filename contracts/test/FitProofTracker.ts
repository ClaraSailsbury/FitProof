import { HardhatEthersSigner } from "@nomicfoundation/hardhat-ethers/signers";
import { ethers, fhevm } from "hardhat";
import { FitProofTracker, FitProofTracker__factory } from "../types";
import { expect } from "chai";
import { FhevmType } from "@fhevm/hardhat-plugin";

type Signers = {
  deployer: HardhatEthersSigner;
  alice: HardhatEthersSigner;
  bob: HardhatEthersSigner;
};

async function deployFixture() {
  const factory = (await ethers.getContractFactory("FitProofTracker")) as FitProofTracker__factory;
  const fitProof = (await factory.deploy()) as FitProofTracker;
  const fitProofAddress = await fitProof.getAddress();

  return { fitProof, fitProofAddress };
}

describe("FitProofTracker", function () {
  let signers: Signers;
  let fitProof: FitProofTracker;
  let fitProofAddress: string;

  before(async function () {
    const ethSigners: HardhatEthersSigner[] = await ethers.getSigners();
    signers = { deployer: ethSigners[0], alice: ethSigners[1], bob: ethSigners[2] };
  });

  beforeEach(async function () {
    // Check whether the tests are running against an FHEVM mock environment
    if (!fhevm.isMock) {
      console.warn(`This hardhat test suite cannot run on Sepolia Testnet`);
      this.skip();
    }

    ({ fitProof, fitProofAddress } = await deployFixture());
  });

  it("should initialize with achievement thresholds", async function () {
    const thresholds = await fitProof.getAchievementThresholds();
    expect(thresholds.length).to.be.greaterThan(0);
    expect(thresholds[0]).to.eq(100);
  });

  it("should have uninitialized score after deployment", async function () {
    const [encTotalScore] = await fitProof.getTotalScore(signers.alice.address);
    expect(encTotalScore).to.eq(ethers.ZeroHash);
  });

  it("should submit workout and increment total score", async function () {
    const workoutValue = 50;

    // Encrypt workout value
    const encryptedWorkout = await fhevm
      .createEncryptedInput(fitProofAddress, signers.alice.address)
      .add32(workoutValue)
      .encrypt();

    // Submit workout
    const tx = await fitProof
      .connect(signers.alice)
      .submitWorkout(encryptedWorkout.handles[0], encryptedWorkout.inputProof);
    await tx.wait();

    // Get total score
    const [encTotalScore] = await fitProof.getTotalScore(signers.alice.address);
    
    // Decrypt total score
    const clearTotalScore = await fhevm.userDecryptEuint(
      FhevmType.euint32,
      encTotalScore,
      fitProofAddress,
      signers.alice
    );

    expect(clearTotalScore).to.eq(BigInt(workoutValue));
  });

  it("should accumulate multiple workouts", async function () {
    const workout1 = 30;
    const workout2 = 50;
    const workout3 = 20;

    // Submit first workout
    const enc1 = await fhevm
      .createEncryptedInput(fitProofAddress, signers.alice.address)
      .add32(workout1)
      .encrypt();
    await (await fitProof.connect(signers.alice).submitWorkout(enc1.handles[0], enc1.inputProof)).wait();

    // Wait for interval
    await ethers.provider.send("evm_increaseTime", [3600]); // 1 hour
    await ethers.provider.send("evm_mine", []);

    // Submit second workout
    const enc2 = await fhevm
      .createEncryptedInput(fitProofAddress, signers.alice.address)
      .add32(workout2)
      .encrypt();
    await (await fitProof.connect(signers.alice).submitWorkout(enc2.handles[0], enc2.inputProof)).wait();

    // Wait for interval
    await ethers.provider.send("evm_increaseTime", [3600]);
    await ethers.provider.send("evm_mine", []);

    // Submit third workout
    const enc3 = await fhevm
      .createEncryptedInput(fitProofAddress, signers.alice.address)
      .add32(workout3)
      .encrypt();
    await (await fitProof.connect(signers.alice).submitWorkout(enc3.handles[0], enc3.inputProof)).wait();

    // Check total score
    const [encTotalScore] = await fitProof.getTotalScore(signers.alice.address);
    const clearTotalScore = await fhevm.userDecryptEuint(
      FhevmType.euint32,
      encTotalScore,
      fitProofAddress,
      signers.alice
    );

    expect(clearTotalScore).to.eq(BigInt(workout1 + workout2 + workout3));
  });

  it("should prevent too frequent submissions", async function () {
    const workoutValue = 50;
    const enc = await fhevm
      .createEncryptedInput(fitProofAddress, signers.alice.address)
      .add32(workoutValue)
      .encrypt();

    await (await fitProof.connect(signers.alice).submitWorkout(enc.handles[0], enc.inputProof)).wait();

    // Try to submit again immediately (should fail)
    const enc2 = await fhevm
      .createEncryptedInput(fitProofAddress, signers.alice.address)
      .add32(workoutValue)
      .encrypt();

    await expect(
      fitProof.connect(signers.alice).submitWorkout(enc2.handles[0], enc2.inputProof)
    ).to.be.revertedWith("FitProof: Submit too frequent");
  });

  it("should return user stats", async function () {
    const workoutValue = 50;
    const enc = await fhevm
      .createEncryptedInput(fitProofAddress, signers.alice.address)
      .add32(workoutValue)
      .encrypt();

    await (await fitProof.connect(signers.alice).submitWorkout(enc.handles[0], enc.inputProof)).wait();

    const [recordCount, lastUpdateTime, achievementLevel] = await fitProof.getUserStats(signers.alice.address);
    expect(recordCount).to.eq(1);
    expect(achievementLevel).to.eq(0);
  });
});



