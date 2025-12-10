import { SDK_CDN_URL, SDK_LOCAL_URL } from "./constants";

export type FhevmWindowType = {
  relayerSDK: {
    __initialized__: boolean;
    initSDK: (options?: unknown) => Promise<boolean>;
    SepoliaConfig: {
      aclContractAddress: string;
    };
    createInstance: (config: unknown) => Promise<unknown>;
  };
};

export function isFhevmWindowType(
  window: Window & typeof globalThis,
  log: (message: string) => void
): window is Window & typeof globalThis & FhevmWindowType {
  if (!("relayerSDK" in window)) {
    log("window.relayerSDK is not available");
    return false;
  }
  const relayerSDK = (window as unknown as FhevmWindowType).relayerSDK;
  if (typeof relayerSDK !== "object" || relayerSDK === null) {
    log("window.relayerSDK is not an object");
    return false;
  }
  if (typeof relayerSDK.initSDK !== "function") {
    log("window.relayerSDK.initSDK is not a function");
    return false;
  }
  return true;
}

export class RelayerSDKLoader {
  private trace: (message: string) => void;

  constructor(options?: { trace?: (message: string) => void }) {
    this.trace = options?.trace ?? console.log;
  }

  async load(): Promise<void> {
    if (isFhevmWindowType(window, this.trace)) {
      this.trace("[RelayerSDKLoader] SDK already loaded");
      return;
    }

    this.trace("[RelayerSDKLoader] Loading SDK from CDN...");

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SDK_CDN_URL;
      script.async = true;
      script.onload = () => {
        this.trace("[RelayerSDKLoader] SDK loaded successfully");
        resolve();
      };
      script.onerror = () => {
        this.trace("[RelayerSDKLoader] Failed to load SDK from CDN, trying local...");
        script.src = SDK_LOCAL_URL;
        script.onerror = () => {
          reject(new Error("Failed to load Relayer SDK"));
        };
      };
      document.head.appendChild(script);
    });
  }
}



