// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract LandRegistry {
    struct Land {
        string landId;
        address owner;
        string metadataHash;
    }

    mapping(string => Land) public lands;

    event LandRegistered(string landId, address owner, string metadataHash);

    function registerLand(string memory _landId, string memory _metadataHash) public {
        require(lands[_landId].owner == address(0), "Land already registered");
        lands[_landId] = Land(_landId, msg.sender, _metadataHash);
        emit LandRegistered(_landId, msg.sender, _metadataHash);
    }

    function getLand(string memory _landId) public view returns (address, string memory) {
        require(lands[_landId].owner != address(0), "Land not found");
        return (lands[_landId].owner, lands[_landId].metadataHash);
    }
}
