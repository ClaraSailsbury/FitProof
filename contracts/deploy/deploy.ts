import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  const deployedFitProof = await deploy("FitProofTracker", {
    from: deployer,
    log: true,
  });

  console.log(`FitProofTracker contract: `, deployedFitProof.address);
};

export default func;
func.id = "deploy_fitProof"; // id required to prevent reexecution
func.tags = ["FitProofTracker"];



