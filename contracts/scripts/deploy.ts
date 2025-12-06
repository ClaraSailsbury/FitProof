import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  const FitProofTracker = await ethers.getContractFactory("FitProofTracker");
  const fitProof = await FitProofTracker.deploy();

  await fitProof.waitForDeployment();

  const address = await fitProof.getAddress();
  console.log("FitProofTracker deployed to:", address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });



