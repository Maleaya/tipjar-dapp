const hre = require("hardhat");

async function main() {
    const [sender] = await hre.ethers.getSigners();
    const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;

    if (!contractAddress) {
        console.error("Please set NEXT_PUBLIC_CONTRACT_ADDRESS in .env");
        process.exit(1);
    }

    const TipJar = await hre.ethers.getContractAt("TipJar", contractAddress);

    console.log("Tipping 0.1 ETH to TipJar at", contractAddress);

    const tx = await TipJar.tip("Funding script tip", {
        value: hre.ethers.utils.parseEther("0.1"),
    });

    await tx.wait();

    console.log("Tip sent! Tx hash:", tx.hash);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
