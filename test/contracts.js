const { ethers } = require("hardhat");

let brc20Factory, brc20Token
let owner, otherAccount

const getMintSignature = async (domain, types, mintParams, signer) => {

    const signature = await signer._signTypedData(domain, types, mintParams);
    const sig = ethers.utils.splitSignature(signature);
    return sig
}

describe("BRC20Factory test", function () {
    // We define a fixture to reuse the same setup in every test.
    // We use loadFixture to run this setup once, snapshot that state,
    // and reset Hardhat Network to that snapshot in every test.
    it("BRC20 Factory deployment should be success", async function () {
        [owner, otherAccount] = await ethers.getSigners();
        console.log(owner.address, otherAccount.address)
        const Factory = await ethers.getContractFactory("BRC20Factory");
        brc20Factory = await Factory.deploy([owner.address]);
        console.log("brc20Factory", brc20Factory.address)

    })

    it("BRC20 token deployment should be success", async function () {
        const tokenParams = {
            name: "sats",
            symbol: "sats",
            decimals: 9
        }
        var tokenDeploymentTx = await brc20Factory.createBRC20(
            tokenParams.name, tokenParams.symbol, tokenParams.decimals
        )
        var tokenDeploymentRes = await tokenDeploymentTx.wait()
        for (const event of tokenDeploymentRes.events) {
            var TokenFactory = await ethers.getContractFactory("BRC20");
            brc20Token = TokenFactory.attach(event.args[1]);
        }
        console.log("brc20Token", brc20Token.address)
    });

    it("BRC20 token mint should be success", async function () {

        const domain = {
            name: "MultiBit",
            version: "1",
            chainId: 31337,
            verifyingContract: brc20Factory.address
        };
        const types = {
            Mint: [{
                name: "token",
                type: "address"
            },
            {
                name: "to",
                type: "address"
            },
            {
                name: "amount",
                type: "uint256"
            },
            {
                name: "txid",
                type: "string"
            }
            ],
        };
        const mintParams = {
            token: brc20Token.address,
            to: owner.address,
            amount: ethers.utils.parseUnits(String(100), 9),
            txid: "txid2"
        };

        const signature = await getMintSignature(domain, types, mintParams, owner);
        var tx = await brc20Factory.mint(
            mintParams.token,
            mintParams.to,
            mintParams.amount,
            mintParams.txid,
            [signature.v],
            [signature.r],
            [signature.s]
        )
        await tx.wait();
    })

});