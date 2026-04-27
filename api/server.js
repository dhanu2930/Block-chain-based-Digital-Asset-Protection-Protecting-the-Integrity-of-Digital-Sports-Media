const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { ethers } = require('ethers');
const crypto = require('crypto');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// Contract details (we will need to update the address after deploying)
const contractAddress = process.env.CONTRACT_ADDRESS || "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const contractABI = [
  "function registerAsset(string _mediaHash, string _gpsLocation, string _deviceId) public",
  "function verifyAsset(string _mediaHash) public view returns (tuple(string mediaHash, address creator, uint256 timestamp, string gpsLocation, string deviceId, bool exists))"
];

// Local Hardhat provider
const provider = new ethers.JsonRpcProvider('http://127.0.0.1:8545');
// Account 0 from Hardhat local node
const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
const wallet = new ethers.Wallet(privateKey, provider);
const contract = new ethers.Contract(contractAddress, contractABI, wallet);

app.post('/upload', upload.single('media'), async (req, res) => {
    try {
        const { gpsLocation, deviceId } = req.body;
        const file = req.file;

        if (!file || !gpsLocation || !deviceId) {
            return res.status(400).json({ error: 'Missing file, gpsLocation, or deviceId' });
        }

        // Generate SHA-256 hash of the file
        const fileBuffer = fs.readFileSync(file.path);
        const hashSum = crypto.createHash('sha256');
        hashSum.update(fileBuffer);
        const hexHash = hashSum.digest('hex');

        // Delete the file after hashing
        fs.unlinkSync(file.path);

        // Register to Blockchain
        const tx = await contract.registerAsset(hexHash, gpsLocation, deviceId);
        await tx.wait();

        res.json({
            message: 'Asset registered successfully',
            txHash: tx.hash,
            mediaHash: hexHash,
            gpsLocation,
            deviceId
        });
    } catch (error) {
        console.error(error);
        if (error.message.includes("Asset already registered")) {
            return res.status(400).json({ error: "Asset already registered" });
        }
        res.status(500).json({ error: error.message });
    }
});

app.post('/verify', upload.single('media'), async (req, res) => {
    try {
        const file = req.file;
        if (!file) return res.status(400).json({ error: 'Missing file' });

        const fileBuffer = fs.readFileSync(file.path);
        const hashSum = crypto.createHash('sha256');
        hashSum.update(fileBuffer);
        const hexHash = hashSum.digest('hex');

        fs.unlinkSync(file.path);

        // Fetch from blockchain
        try {
            const asset = await contract.verifyAsset(hexHash);
            res.json({
                verified: true,
                mediaHash: asset.mediaHash,
                creator: asset.creator,
                timestamp: asset.timestamp.toString(),
                gpsLocation: asset.gpsLocation,
                deviceId: asset.deviceId
            });
        } catch (e) {
            res.status(404).json({ verified: false, error: 'Asset not found on blockchain' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));
