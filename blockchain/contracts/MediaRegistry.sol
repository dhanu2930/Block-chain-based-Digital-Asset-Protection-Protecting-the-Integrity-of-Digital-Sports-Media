// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract MediaRegistry {
    struct MediaAsset {
        string mediaHash;
        address creator;
        uint256 timestamp;
        string gpsLocation;
        string deviceId;
        bool exists;
    }

    // Mapping from media hash to MediaAsset struct
    mapping(string => MediaAsset) public assets;

    event AssetRegistered(
        string indexed mediaHash,
        address indexed creator,
        uint256 timestamp
    );

    // Register a new digital media asset
    function registerAsset(
        string memory _mediaHash,
        string memory _gpsLocation,
        string memory _deviceId
    ) public {
        require(!assets[_mediaHash].exists, "Asset already registered");

        assets[_mediaHash] = MediaAsset({
            mediaHash: _mediaHash,
            creator: msg.sender,
            timestamp: block.timestamp,
            gpsLocation: _gpsLocation,
            deviceId: _deviceId,
            exists: true
        });

        emit AssetRegistered(_mediaHash, msg.sender, block.timestamp);
    }

    // Verify and retrieve an asset's provenance
    function verifyAsset(string memory _mediaHash) public view returns (MediaAsset memory) {
        require(assets[_mediaHash].exists, "Asset not found");
        return assets[_mediaHash];
    }
}
