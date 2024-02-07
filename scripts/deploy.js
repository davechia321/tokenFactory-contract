const hre = require("hardhat");
const { BRC20FactoryArgs, BRC20TokenParams } = require("./argument");

const getMintSignature = async (domain, types, mintParams, signer) => {
    const signature = await signer._signTypedData(domain, types, mintParams);
    const sig = ethers.utils.splitSignature(signature);
    return sig
}

const getSigners = async () => {
    const [owner] = await ethers.getSigners();
    console.log("owner", owner.address)
    return [owner]
}

const deployBRC20Factory = async (owner) => {
    const Factory = await ethers.getContractFactory("BRC20Factory");
    var brc20Factory = await Factory.deploy([owner.address]);
    await brc20Factory.deployed();
    console.log("brc20Factory", brc20Factory.address)
    return brc20Factory;
}

const deployBRC20Token = async (brc20Factory) => {
    var tokenDeploymentTx = await brc20Factory.createBRC20(
        BRC20TokenParams.name, BRC20TokenParams.symbol, BRC20TokenParams.decimals
    )
    var tokenDeploymentRes = await tokenDeploymentTx.wait()
    for (const event of tokenDeploymentRes.events) {
        var TokenFactory = await ethers.getContractFactory("BRC20");
        brc20Token = TokenFactory.attach(event.args[1]);
    }
    console.log("brc20Token", brc20Token.address)
    return brc20Token;
}

const mintBRC20Token = async (brc20Factory, brc20Token, owner) => {
    const { getChainId } = hre
    const chainId = await getChainId()
    const domain = {
        name: "MultiBit",
        version: "1",
        chainId: Number(chainId),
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
}

const verifyContract = async (contractAddress, constructorArguments) => {
    await run(`verify:verify`, {
        address: contractAddress,
        constructorArguments: constructorArguments,
    });
}

async function main() {
    let [owner] = await getSigners();
    // let brc20Factory = await deployBRC20Factory(owner);
    // let brc20Token = await deployBRC20Token(brc20Factory);
    // await mintBRC20Token(brc20Factory, brc20Token, owner);
    // await verifyContract(brc20Factory.address, [owner.address])
    await verifyContract("0xd392f5ac8D90ae3BFb6D77E0f1050a3575993543", [owner.address])
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});