// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {IERC677Receiver} from "./interfaces/IERC677Receiver.sol";
import {IGoodClaw} from "./interfaces/IGoodClaw.sol";

contract GoodClaw is IERC677Receiver, IGoodClaw {
    address public owner;
    bool public paused;

    mapping(bytes32 => Claw) public claws;
    mapping(bytes32 => address) public clawOwners;
    mapping(address => uint256) public nonces;

    bytes32[] public clawList;

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier whenNotPaused() {
        require(!paused, "Contract paused");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function onTokenTransfer(
        address from,
        uint256 amount,
        bytes calldata data
    ) external override whenNotPaused returns (bool) {
        require(data.length >= 32, "Invalid data: missing clawId");

        bytes32 clawId = bytes32(data[:32]);
        bytes memory payload = data[32:];

        Claw memory claw = claws[clawId];
        require(claw.active, "Claw not active");
        require(amount >= claw.price, "Insufficient G$ amount");

        emit AgentTaskRequested(clawId, from, amount, payload);

        return true;
    }

    function registerClaw(
        bytes32 clawId,
        uint256 price,
        string calldata metadataURI
    ) external override onlyOwner {
        require(claws[clawId].owner == address(0), "Claw already exists");

        claws[clawId] = Claw({
            owner: msg.sender,
            price: price,
            active: true,
            metadataURI: metadataURI
        });
        clawOwners[clawId] = msg.sender;
        clawList.push(clawId);

        emit ClawRegistered(clawId, msg.sender, price);
    }

    function updateClaw(
        bytes32 clawId,
        uint256 newPrice,
        bool active
    ) external override {
        require(clawOwners[clawId] == msg.sender || msg.sender == owner, "Not authorized");

        claws[clawId].price = newPrice;
        claws[clawId].active = active;

        emit ClawUpdated(clawId, newPrice, active);
    }

    function getClaw(bytes32 clawId) external view override returns (Claw memory) {
        return claws[clawId];
    }

    function getAllClaws() external view returns (bytes32[] memory) {
        return clawList;
    }

    function pause() external onlyOwner {
        paused = true;
    }

    function unpause() external onlyOwner {
        paused = false;
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "Invalid address");
        owner = newOwner;
    }
}
