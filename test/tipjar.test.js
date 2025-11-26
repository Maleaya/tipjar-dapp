const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TipJar", function () {
    let tipJar;
    let owner;
    let otherAccount;

    beforeEach(async function () {
        [owner, otherAccount] = await ethers.getSigners();
        const TipJar = await ethers.getContractFactory("TipJar");
        tipJar = await TipJar.deploy();
        await tipJar.deployed();
    });

    it("Should set the right owner", async function () {
        expect(await tipJar.owner()).to.equal(owner.address);
    });

    it("Should accept a tip and emit an event", async function () {
        const amount = ethers.utils.parseEther("1.0");
        const message = "Great job!";

        await expect(tipJar.connect(otherAccount).tip(message, { value: amount }))
            .to.emit(tipJar, "NewTip")
            .withArgs(otherAccount.address, (await ethers.provider.getBlock("latest")).timestamp + 1, amount, message);

        const memos = await tipJar.getMemos();
        expect(memos.length).to.equal(1);
        expect(memos[0].message).to.equal(message);
        expect(memos[0].from).to.equal(otherAccount.address);
        expect(memos[0].amount).to.equal(amount);
    });

    it("Should fail if 0 ETH is sent", async function () {
        await expect(tipJar.connect(otherAccount).tip("Cheapskate", { value: 0 }))
            .to.be.revertedWith("Send ETH to tip");
    });

    it("Should allow owner to withdraw", async function () {
        // Send a tip first
        const amount = ethers.utils.parseEther("1.0");
        await tipJar.connect(otherAccount).tip("For withdrawal", { value: amount });

        const initialOwnerBalance = await owner.getBalance();

        // Withdraw
        const tx = await tipJar.withdraw();
        const receipt = await tx.wait();
        const gasUsed = receipt.gasUsed.mul(receipt.effectiveGasPrice);

        const finalOwnerBalance = await owner.getBalance();

        // Check balance increased by amount - gas
        expect(finalOwnerBalance).to.equal(initialOwnerBalance.add(amount).sub(gasUsed));
    });

    it("Should not allow non-owner to withdraw", async function () {
        await expect(tipJar.connect(otherAccount).withdraw())
            .to.be.revertedWith("Only owner");
    });

    it("Should allow owner to transfer ownership", async function () {
        await tipJar.setOwner(otherAccount.address);
        expect(await tipJar.owner()).to.equal(otherAccount.address);
    });
});
