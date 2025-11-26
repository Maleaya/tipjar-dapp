# Deployment Guide

## Prerequisites

- Node.js & npm
- MetaMask wallet with testnet ETH (Sepolia)
- Etherscan API Key (for verification)
- Alchemy/Infura RPC URL (for Sepolia)

## Environment Variables

Create a `.env` file in the root directory:

```bash
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR-API-KEY
PRIVATE_KEY=0xYOUR_PRIVATE_KEY
ETHERSCAN_API_KEY=YOUR_ETHERSCAN_API_KEY
NEXT_PUBLIC_CONTRACT_ADDRESS= # Filled after deployment
```

## Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Compile Contracts**
   ```bash
   npx hardhat compile
   ```

3. **Deploy to Sepolia**
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```
   Copy the deployed address from the output.

4. **Verify Contract**
   ```bash
   npx hardhat verify --network sepolia <DEPLOYED_ADDRESS>
   ```

5. **Update Frontend**
   Update `NEXT_PUBLIC_CONTRACT_ADDRESS` in `.env` or `frontend/.env.local` with the new address.

6. **Build Frontend**
   ```bash
   cd frontend
   npm install
   npm run build
   ```

7. **Deploy Frontend**
   Deploy the `frontend` directory to Vercel, Netlify, or using Docker.
