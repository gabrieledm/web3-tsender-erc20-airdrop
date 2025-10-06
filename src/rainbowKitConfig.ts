"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { anvil, zksync, sepolia } from "viem/chains";

const config = getDefaultConfig({
  appName: "ERC20 Airdrop",
  projectId: `${process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID}`,
  chains: [anvil, zksync, sepolia],
  ssr: false // If your dApp uses server side rendering (SSR)
});

export default config;