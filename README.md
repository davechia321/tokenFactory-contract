# Sample BRC20


Here is some contract sample about brc20 factory and bridge.

The BRC-20  introduces a standard for Fungible Tokens, in other words, they have a property that makes each Token be exactly the same (in type and value) as another Token. For example, an BRC-20 Token acts just like the ETH, meaning that 1 Token is and will always be equal to all the other Tokens.

sats, ord

Your task in this problem is to create your own BRC-20 token following the BIP-20 standard using BRC20Factory. The price of a token is calculated as total TOKENs in circulation * 0.001 ETH.

Let's say there are currently 100 TOKENs in supply, if Alice wants to mint 2 TOKENs, she'll have to pay (100 * 0.01 + 101 * 0.01) ETH.

(NOTE: The deployer is made the owner)

Your smart contract must include the following public functions / constructor:

1. Task 1
Review code and create brc20 token with name-sats, totalsupply-1e9, decimal-9 and mint 100 sats with factory in sepolia.

#Note
Don't change BRC20 and BRC20 Factory code.
Use deploy.js and arguments.js to mint brc20 token.
Make deploy, mint and verify with hardhat script

Bitcoin - Ethereum Bridge