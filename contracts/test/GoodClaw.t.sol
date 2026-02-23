// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {GoodClaw} from "../src/GoodClaw.sol";

contract GoodClawTest is Test {
    GoodClaw public goodClaw;
    address public owner = address(0x1);
    address public user = address(0x2);
    address public token = address(0x3);

    bytes32 constant CLAW_ID = bytes32("dev-claw-001");
    uint256 constant CLAW_PRICE = 100 * 1e18;

    function setUp() public {
        vm.prank(owner);
        goodClaw = new GoodClaw();
    }

    function test_OwnerIsSet() public view {
        assertEq(goodClaw.owner(), owner);
    }

    function test_RegisterClaw() public {
        vm.prank(owner);
        goodClaw.registerClaw(CLAW_ID, CLAW_PRICE, "ipfs://metadata");

        (
            address clawOwner,
            uint256 price,
            bool active,
            string memory metadataURI
        ) = goodClaw.getClaw(CLAW_ID);

        assertEq(clawOwner, owner);
        assertEq(price, CLAW_PRICE);
        assertTrue(active);
        assertEq(metadataURI, "ipfs://metadata");
    }

    function test_UpdateClaw() public {
        vm.startPrank(owner);
        goodClaw.registerClaw(CLAW_ID, CLAW_PRICE, "ipfs://metadata");
        goodClaw.updateClaw(CLAW_ID, 200 * 1e18, false);
        vm.stopPrank();

        (, uint256 price, bool active, ) = goodClaw.getClaw(CLAW_ID);

        assertEq(price, 200 * 1e18);
        assertFalse(active);
    }

    function test_OnTokenTransfer() public {
        vm.prank(owner);
        goodClaw.registerClaw(CLAW_ID, CLAW_PRICE, "ipfs://metadata");

        bytes memory data = abi.encodePacked(CLAW_ID, '{"task":"create_issue"}');

        vm.expectEmit(true, true, false, true);
        emit GoodClaw.AgentTaskRequested(CLAW_ID, user, CLAW_PRICE, bytes('{"task":"create_issue"}'));

        vm.prank(token);
        bool result = goodClaw.onTokenTransfer(user, CLAW_PRICE, data);

        assertTrue(result);
    }

    function test_RevertWhen_InsufficientAmount() public {
        vm.prank(owner);
        goodClaw.registerClaw(CLAW_ID, CLAW_PRICE, "ipfs://metadata");

        bytes memory data = abi.encodePacked(CLAW_ID, '{"task":"create_issue"}');

        vm.prank(token);
        vm.expectRevert("Insufficient G$ amount");
        goodClaw.onTokenTransfer(user, CLAW_PRICE - 1, data);
    }

    function test_RevertWhen_ClawNotActive() public {
        vm.startPrank(owner);
        goodClaw.registerClaw(CLAW_ID, CLAW_PRICE, "ipfs://metadata");
        goodClaw.updateClaw(CLAW_ID, CLAW_PRICE, false);
        vm.stopPrank();

        bytes memory data = abi.encodePacked(CLAW_ID, '{"task":"create_issue"}');

        vm.prank(token);
        vm.expectRevert("Claw not active");
        goodClaw.onTokenTransfer(user, CLAW_PRICE, data);
    }

    function test_Pause() public {
        vm.prank(owner);
        goodClaw.pause();

        assertTrue(goodClaw.paused());

        vm.prank(owner);
        goodClaw.registerClaw(CLAW_ID, CLAW_PRICE, "ipfs://metadata");

        bytes memory data = abi.encodePacked(CLAW_ID, '{"task":"create_issue"}');

        vm.prank(token);
        vm.expectRevert("Contract paused");
        goodClaw.onTokenTransfer(user, CLAW_PRICE, data);
    }
}
