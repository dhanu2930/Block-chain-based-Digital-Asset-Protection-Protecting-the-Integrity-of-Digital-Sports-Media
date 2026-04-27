import hre from "hardhat";

async function main() {
  const MediaRegistry = await hre.ethers.getContractFactory("MediaRegistry");
  const mediaRegistry = await MediaRegistry.deploy();
  await mediaRegistry.waitForDeployment();

  console.log(`MediaRegistry deployed to: ${await mediaRegistry.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
