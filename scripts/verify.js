const hre = require("hardhat");

async function main() {
    const contractAddress = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;
    if (!contractAddress) {
        console.error("Please set NEXT_PUBLIC_CONTRACT_ADDRESS in .env");
        process.exit(1);
    }

    console.log("Verifying contract at:", contractAddress);

    await hre.run("verify:verify", {
        address: contractAddress,
        constructorArguments: [],
    });
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
