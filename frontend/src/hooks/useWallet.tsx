import { useEffect, useState } from "react";
import { ethers } from "ethers";

export function useWallet() {
  const [provider, setProvider] = useState<ethers.Eip1193Provider | undefined>();
  const [accounts, setAccounts] = useState<string[]>([]);
  const [chainId, setChainId] = useState<number | undefined>();
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | undefined>();
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) {
      return;
    }

    const ethereum = window.ethereum;
    setProvider(ethereum);

    // Check connection status
    ethereum.request({ method: "eth_accounts" }).then((accs) => {
      if (Array.isArray(accs) && accs.length > 0) {
        setAccounts(accs as string[]);
        setIsConnected(true);
        const web3Provider = new ethers.BrowserProvider(ethereum);
        web3Provider.getSigner().then(setSigner);
      }
    });

    ethereum.request({ method: "eth_chainId" }).then((id) => {
      setChainId(Number.parseInt(id as string, 16));
    });

    // Listen for account changes
    const handleAccountsChanged = (...args: unknown[]) => {
      const accs = args[0] as unknown[];
      if (Array.isArray(accs) && accs.length > 0) {
        setAccounts(accs as string[]);
        setIsConnected(true);
        const web3Provider = new ethers.BrowserProvider(ethereum);
        web3Provider.getSigner().then(setSigner);
      } else {
        setAccounts([]);
        setIsConnected(false);
        setSigner(undefined);
      }
    };

    // Listen for chain changes
    const handleChainChanged = (...args: unknown[]) => {
      const id = args[0] as string;
      setChainId(Number.parseInt(id, 16));
      window.location.reload();
    };

    if (ethereum && 'on' in ethereum) {
      ethereum.on("accountsChanged", handleAccountsChanged);
      ethereum.on("chainChanged", handleChainChanged);

      return () => {
        if (ethereum && 'removeListener' in ethereum) {
          ethereum.removeListener("accountsChanged", handleAccountsChanged);
          ethereum.removeListener("chainChanged", handleChainChanged);
        }
      };
    }
  }, []);

  const connect = async () => {
    if (!provider) {
      alert("Please install MetaMask");
      return;
    }

    try {
      await provider.request({ method: "eth_requestAccounts" });
      const web3Provider = new ethers.BrowserProvider(provider);
      const signer = await web3Provider.getSigner();
      setSigner(signer);
      const accounts = await provider.request({ method: "eth_accounts" });
      if (Array.isArray(accounts)) {
        setAccounts(accounts as string[]);
        setIsConnected(true);
      }
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  };

  return {
    provider,
    accounts,
    chainId,
    signer,
    isConnected,
    connect,
  };
}



