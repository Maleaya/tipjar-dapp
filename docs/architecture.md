# Architecture

## Overview

The TipJar dApp consists of a smart contract on Ethereum (or EVM-compatible chains) and a Next.js frontend.

## Components

### Smart Contract (`TipJar.sol`)
- **State Variables**:
  - `owner`: Address of the contract owner.
  - `memos`: Array of `Memo` structs (sender, timestamp, amount, message).
- **Functions**:
  - `tip(string)`: Payable function to send ETH and a message.
  - `withdraw()`: Owner-only function to withdraw funds.
  - `getMemos()`: View function to retrieve all memos.

### Frontend
- **Framework**: Next.js (React).
- **Web3 Library**: Ethers.js.
- **Wallet Connection**: MetaMask (via window.ethereum).
- **Styling**: Tailwind CSS.

## Data Flow

1. **User Connects Wallet**: Frontend requests access to MetaMask accounts.
2. **User Sends Tip**:
   - User enters message and amount.
   - Frontend calls `tip()` on the smart contract.
   - User confirms transaction in MetaMask.
   - Transaction is mined, `NewTip` event is emitted.
3. **Frontend Updates**:
   - Frontend listens for events or re-fetches `getMemos()` to update the UI.

## Diagram

```mermaid
graph TD
    User[User] -->|Connects Wallet| Frontend[Next.js Frontend]
    User -->|Sends Tip| Frontend
    Frontend -->|Calls tip()| Contract[TipJar Contract]
    Contract -->|Emits NewTip| Frontend
    Owner[Owner] -->|Calls withdraw()| Contract
    Contract -->|Transfers ETH| Owner
```
