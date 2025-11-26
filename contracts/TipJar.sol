// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title TipJar
 * @author TipJar Team
 * @notice A contract to receive ETH tips with messages
 */
contract TipJar {
    address payable public owner;

    struct Memo {
        address from;
        uint256 timestamp;
        uint256 amount;
        string message;
    }

    Memo[] public memos;

    event NewTip(address indexed from, uint256 timestamp, uint256 amount, string message);
    event Withdrawal(address indexed to, uint256 amount);
    event OwnerUpdated(address indexed oldOwner, address indexed newOwner);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    constructor() {
        owner = payable(msg.sender);
    }

    /**
     * @notice Send a tip with a message
     * @param _message The message to send along with the tip
     */
    function tip(string calldata _message) external payable {
        require(msg.value > 0, "Send ETH to tip");
        
        // Optional: Add check for message length to prevent spam/gas issues
        require(bytes(_message).length < 1024, "Message too long");

        memos.push(Memo({
            from: msg.sender,
            timestamp: block.timestamp,
            amount: msg.value,
            message: _message
        }));

        emit NewTip(msg.sender, block.timestamp, msg.value, _message);
    }

    /**
     * @notice Retrieve all memos
     * @return Memo[] Array of all memos
     */
    function getMemos() external view returns (Memo[] memory) {
        return memos;
    }

    /**
     * @notice Withdraw all funds to the owner
     */
    function withdraw() external onlyOwner {
        uint256 bal = address(this).balance;
        require(bal > 0, "No funds");

        // checks-effects-interactions pattern
        // Although we are transferring to owner (trusted), it's good practice.
        (bool ok,) = owner.call{value: bal}("");
        require(ok, "Transfer failed");

        emit Withdrawal(owner, bal);
    }

    /**
     * @notice Transfer ownership to a new address
     * @param _newOwner The address of the new owner
     */
    function setOwner(address payable _newOwner) external onlyOwner {
        require(_newOwner != address(0), "Invalid address");
        emit OwnerUpdated(owner, _newOwner);
        owner = _newOwner;
    }
}
