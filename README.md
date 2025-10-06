# ERC20 Airdrop

1. Create a basic React/Nextjs application
2. Connect a wallet
3. Implement the airdrop function
   ```solidity
   function airdropERC20(
        address tokenAddress,
        address[] calldata recipients,
        uint256[] calldata amounts,
        uint256 totalAmount
   ){}
   ```
4. E2E testing
   - [synpress](https://github.com/synpress-io/synpress)
     - [Getting Started](https://docs.synpress.io/docs/getting-started#pnpm)
     - [Setup with Playwright](https://docs.synpress.io/docs/setup-playwright)
5. Deploy the application
   - [Fleek](https://hosting.fleek.xyz/dashboard/)
   - IPFS
     - The site is currently deployed, using Pinata, at [this address](https://ipfs.io/ipfs/Qmep9abjYp8ZHQVRSUo1R3YYzMSY45seToXN7UVdhP24Rx/)

## [RainbowKit Configuration](https://rainbowkit.com/docs/installation#configure)

Every `dApp` that relies on `WalletConnect` now needs to obtain a `projectId` from [WalletConnect Cloud](https://cloud.walletconnect.com/).

This is absolutely free and only takes a few minutes.

## Anvil

- There are several contracts already deployed on [tsender-deployed.json](tsender-deployed.json) file for `anvil`
  - **ERC20**: `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`
  - **TSender**: `0x5FbDB2315678afecb367f032d93F642f64180aa3`

## Ethereum - Sepolia

- **USDC**: [0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512](https://sepolia.etherscan.io/address/0x7Fc21ceb0C5003576ab5E101eB240c2b822c95d2#code)
- **TSender**: [0xa27c5C77DA713f410F9b15d4B0c52CAe597a973a](https://sepolia.etherscan.io/address/0xa27c5C77DA713f410F9b15d4B0c52CAe597a973a#code)