# Sports Media Provenance

A Blockchain-Based Provenance prototype for Digital Sports Media, designed to protect the integrity of digital sports photos and videos.

## Architecture

This project implements a 4-layer architecture:
1. **Application Layer (`/frontend`)**: A React (Vite) web application where users can register new media and verify the integrity of existing media.
2. **API Gateway (`/api`)**: An Express.js REST API that handles incoming media, calculates SHA-256 hashes locally, and communicates with the blockchain.
3. **Blockchain Network (`/blockchain`)**: A local Ethereum network (Hardhat) running a Solidity Smart Contract (`MediaRegistry.sol`) to store immutable provenance data (hashes, creator, timestamp, GPS, device ID).
4. **Data Layer**: Simulated within the Application Layer to mimic IoT sensors (GPS coordinates and Camera Device IDs) attached to the media upon capture.

## Prerequisites
- Node.js (v18+)

## Setup and Installation

### 1. Blockchain Network
Open a terminal and start the local blockchain node:
```bash
cd blockchain
npm install
npx hardhat node
```

In a new terminal, deploy the smart contract to the local node:
```bash
cd blockchain
npx hardhat run scripts/deploy.js --network localhost
```
*Note the deployed contract address.*

### 2. API Gateway
Open a new terminal and start the API server:
```bash
cd api
npm install
```
Create a `.env` file in the `api/` directory (if not present) and add your deployed contract address:
```
PORT=3001
CONTRACT_ADDRESS=<your_contract_address_here>
```
Start the server:
```bash
node server.js
```

### 3. Application Layer
Open a new terminal and start the React app:
```bash
cd frontend
npm install
npm run dev
```
Navigate to `http://localhost:5173` in your browser.
