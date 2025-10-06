import { FC } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub, FaEthereum } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { useChainId } from "wagmi";
import { chainsToTSender } from "@/constants";

interface HeaderProps {
  title?: string;
  githubUrl?: string;
}

const Header: FC<HeaderProps> = ({
                                   title = "TSender ERC20 Airdrop",
                                   githubUrl = "https://github.com/gabrieledm/tsender-erc20-airdrop"
                                 }) => {
  const chainId = useChainId();

  return (
    <header className="w-full flex items-center justify-between px-6 py-4 shadow-md">
      {/* Left side: Logo + Title */}
      <div className="flex items-center gap-5">
        <Image
          src={"./T-Sender.svg"}
          alt="Logo"
          width={32}
          height={32}
          priority
        />
        <Link
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-gray-500"
        >
          <FaGithub size={24} />
          <span className="hidden sm:inline">GitHub</span>
        </Link>
        {chainId === 11155111 ? <Link
          href={`https://sepolia.etherscan.io/address/${chainsToTSender[chainId].tsender}#code`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-gray-500"
        >
          <FaEthereum size={24} />
          <span className="hidden sm:inline">Etherscan</span>
        </Link> : null}
        <h1 className="text-xl font-bold">{title}</h1>
      </div>
      {/* Right side: Wallet connect button */}
      <div>
        <ConnectButton />
      </div>
    </header>
  );
};

export default Header;
