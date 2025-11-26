# TipJar dApp

A decentralized application that allows users to send ETH tips with a message to the contract owner.

![TipJar UI](frontend/public/images/ui-screenshot.png)

## Features

- **Send Tips**: Users can send ETH with a personal message.
- **View Memos**: All tips and messages are stored on-chain and displayed in the UI.
- **Withdraw**: The owner can withdraw accumulated tips.
- **Wallet Connection**: Supports MetaMask.

## Quickstart

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/tipjar-dapp.git
   cd tipjar-dapp
   ```

2. **Install Dependencies**
   ```bash
   npm install
   cd frontend && npm install && cd ..
   ```

3. **Start Local Node**
   ```bash
   npx hardhat node
   ```

4. **Deploy to Localhost**
   Open a new terminal:
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```
   Note the deployed address.

5. **Configure Frontend**
   Create `frontend/.env.local`:
   ```bash
   NEXT_PUBLIC_CONTRACT_ADDRESS=<DEPLOYED_ADDRESS>
   ```

6. **Start Frontend**
   ```bash
   cd frontend
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Documentation

- [Architecture](docs/architecture.md)
- [Security](docs/security.md)
- [Deployment](docs/deploy.md)

## Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.
