require('dotenv').config();
require("@nomiclabs/hardhat-waffle");
require("@nomicfoundation/hardhat-verify");
require('hardhat-deploy');
// This is a sample Hardhat task. To learn how to create your own go to
// https://hardhat.org/guides/create-task.html
task("accounts", "Prints the list of accounts", async (taskArgs, hre) => {
	const accounts = await hre.ethers.getSigners();

	for (const account of accounts) {
		console.log("accounts", account.address);
	}
});

// You need to export an object to set up your config
// Go to https://hardhat.org/config/ to learn more

/**
 * @type import('hardhat/config').HardhatUserConfig
 */
module.exports = {
	networks: {
		localhost: {
			url: "http://127.0.0.1:8545"
		},
		arbitrum_test: {
			url: "https://arbitrum-sepolia.blockpi.network/v1/rpc/public",
			accounts: [process.env.PRIVATEKEY]
		},
		ethereum: {
			url: "https://main-light.eth.linkpool.io/",
			accounts: [process.env.PRIVATEKEY]
		},
		sepolia: {
			url: "https://eth-sepolia.public.blastapi.io",
			accounts: [process.env.PRIVATEKEY]
		}
	},
	etherscan: {
		apiKey: {
			sepolia: "M8BVKGXFUCJMCTDDZSAVDMV3YP7ERIUYCF"
		},
		customChains: [
			{
				network: "sepolia",
				chainId: 11155111,
				urls: {
					apiURL: "https://api-sepolia.etherscan.io/api",
					browserURL: "https://sepolia.etherscan.io"
				}
			}
		]
	},
	sourcify: {
		enabled: true
	},
	solidity: {
		compilers: [
			{
				version: "0.6.12",
				settings: {
					optimizer: {
						enabled: true,
						runs: 200,
					},
				}
			},
			{
				version: "0.4.17",
				settings: {
					optimizer: {
						enabled: true,
						runs: 200,
					},
				}
			},
			{
				version: "0.5.16",
				settings: {
					optimizer: {
						enabled: true,
						runs: 200,
					},
				}
			},
			{
				version: "0.8.4",
				settings: {
					optimizer: {
						enabled: true,
						runs: 200,
					},
				}
			},
			{
				version: "0.7.6",
				settings: {
					optimizer: {
						enabled: true,
						runs: 200,
					},
				}
			},
		]
	},
	mocha: {
		timeout: 200000
	}
};
