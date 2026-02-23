// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IGoodClaw {
    struct Claw {
        address owner;
        uint256 price;
        bool active;
        string metadataURI;
    }

    event AgentTaskRequested(
        bytes32 indexed clawId,
        address indexed requester,
        uint256 amount,
        bytes payload
    );

    event ClawRegistered(
        bytes32 indexed clawId,
        address indexed owner,
        uint256 price
    );

    event ClawUpdated(
        bytes32 indexed clawId,
        uint256 newPrice,
        bool active
    );

    function registerClaw(
        bytes32 clawId,
        uint256 price,
        string calldata metadataURI
    ) external;

    function updateClaw(
        bytes32 clawId,
        uint256 newPrice,
        bool active
    ) external;

    function getClaw(bytes32 clawId) external view returns (Claw memory);
}
