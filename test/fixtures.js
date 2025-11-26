const { ethers } = require("hardhat");

async function deployTipJarFixture() {
    const [owner, otherAccount] = await ethers.getSigners();
    const TipJar = await ethers.getContractFactory("TipJar");
    const tipJar = await TipJar.deploy();
    await tipJar.deployed();

    return { tipJar, owner, otherAccount };
}

module.exports = { deployTipJarFixture };
