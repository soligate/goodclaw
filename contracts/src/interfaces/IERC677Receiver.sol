// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC677Receiver {
    function onTokenTransfer(
        address from,
        uint256 amount,
        bytes calldata data
    ) external returns (bool);
}

interface IERC677 {
    function transferAndCall(
        address to,
        uint256 amount,
        bytes calldata data
    ) external returns (bool);
    
    function balanceOf(address account) external view returns (uint256);
}
