# FitProof - Privacy-First Fitness Tracking DApp

A privacy-first fitness tracking DApp built on FHEVM (Fully Homomorphic Encryption Virtual Machine) technology. Supports both local Mock mode and Sepolia testnet.

## Project Structure

```
contracts/          # Smart contracts
├── contracts/
│   └── FitProofTracker.sol
├── deploy/
│   └── deploy.ts
├── test/
│   └── FitProofTracker.ts
├── hardhat.config.ts
└── package.json
frontend/          # Frontend application
├── src/
│   ├── components/
│   ├── hooks/
│   ├── fhevm/
│   └── App.tsx
└── package.json
```

## Quick Start

### 1. Install Dependencies

#### Contracts
```bash
cd contracts
npm install
```

#### Frontend
```bash
cd frontend
npm install
```

### 2. Local Development (Mock Mode)

#### Start Hardhat node (with FHEVM plugin)
```bash
cd contracts
npx hardhat node
```

#### Deploy contracts
In another terminal:
```bash
cd contracts
npx hardhat deploy --network localhost
```

#### Generate ABI
```bash
cd frontend
npm run genabi
```

#### Start frontend (Mock mode)
```bash
cd frontend
npm run dev:mock
```

Visit http://localhost:3000

### 3. Sepolia Testnet Mode

#### Configure environment variables
Create `.env` file in `contracts` directory:
```
MNEMONIC=your_mnemonic_here
INFURA_API_KEY=your_infura_key
ETHERSCAN_API_KEY=your_etherscan_key
```

#### Deploy to Sepolia
```bash
cd contracts
npx hardhat deploy --network sepolia
```

#### Generate ABI
```bash
cd frontend
npm run genabi
```

#### Start frontend (Sepolia mode)
```bash
cd frontend
npm run dev
```

## Tech Stack

### Contracts
- **Solidity** ^0.8.27
- **FHEVM** @fhevm/solidity@^0.9.1
- **Hardhat** ^2.26.0
- **@fhevm/hardhat-plugin** ^0.3.0-1

### Frontend
- **React** ^18.3.1
- **Vite** ^5.3.1
- **Tailwind CSS** ^3.4.4
- **@zama-fhe/relayer-sdk** 0.3.0-5
- **@fhevm/mock-utils** 0.3.0-1
- **ethers** ^6.15.0

## Features

### Core Features
- ✅ Encrypted workout submission (using FHEVM)
- ✅ On-chain score accumulation (homomorphic addition)
- ✅ Decrypt total score (only user can decrypt)
- ✅ Individual workout values remain completely private
- ✅ Anti-cheat mechanisms (time interval, record count limits)

### Privacy Protection
- 🔐 Individual workout values: Fully encrypted, invisible on-chain
- 🔓 Total score: Can be decrypted and viewed, but cannot reverse-engineer individual data
- 🔒 ACL authorization mechanism: Only authorize total score, not individual records

## Development Notes

### Mock Mode vs Sepolia Mode

**Mock Mode (Local Development)**:
- Use `@fhevm/mock-utils` for local encryption/decryption
- Requires running Hardhat node (with FHEVM plugin)
- ChainId: 31337

**Sepolia Mode (Testnet)**:
- Use `@zama-fhe/relayer-sdk` for encryption/decryption
- Requires deploying contracts to Sepolia testnet
- ChainId: 11155111

### FHEVM Instance Creation

Frontend automatically detects environment:
- If chainId === 31337, use Mock
- Otherwise use Relayer SDK

### ACL Authorization

Contract must call after each encrypted value modification:
```solidity
FHE.allowThis(encTotalScore);        // Authorize contract
FHE.allow(encTotalScore, msg.sender); // Authorize user
```

## Testing

```bash
cd contracts
npx hardhat test
```

## Build

### Frontend
```bash
cd frontend
npm run build
```

## Notes

1. **First submission**: After contract deployment, when submitting for the first time, `encTotalScore` changes from `bytes32(0)` to actual value, must authorize immediately
2. **Decryption signature**: Decryption signature valid for 365 days, automatically cached
3. **Gas costs**: FHE operations consume significant Gas, recommend thorough testing on testnet
4. **Input validation**: Frontend limits individual workout values between 1-10000

## License

MIT
