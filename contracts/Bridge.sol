/**
 *Submitted for verification at Etherscan.io on 2023-11-22
 */

// SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;

import "./interfaces/IBRC20.sol";

contract BRC20Bridge {
    address public owner;

    event BridgeTransfer(
        address indexed brc20Address,
        address indexed from,
        address indexed to,
        uint256 value,
        string txId
    );

    modifier onlyOwner() {
        require(msg.sender == owner, "UNAUTHORIZED");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function transfer(
        address brc20Address,
        address from,
        address to,
        uint256 value,
        string memory txId
    ) external {
        IBRC20(brc20Address).transferFrom(from, to, value);
        emit BridgeTransfer(brc20Address, from, to, value, txId);
    }
}
