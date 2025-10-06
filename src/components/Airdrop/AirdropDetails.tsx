import { erc20Abi } from "@/constants";
import { useAccount, useReadContract } from "wagmi";
import { FC } from "react";

type AirdropDetailsProps = {
  tokenAddress: `0x${string}`;
}

const AirdropDetails: FC<AirdropDetailsProps> = ({ tokenAddress }) => {
  const account = useAccount();

  const { data: tokenName } = useReadContract({
    abi: erc20Abi,
    address: tokenAddress,
    functionName: "name",
    query: { enabled: tokenAddress !== "0x" }
  });

  const { data: tokenSymbol } = useReadContract({
    abi: erc20Abi,
    address: tokenAddress,
    functionName: "symbol",
    query: { enabled: tokenAddress !== "0x" }
  });

  const { data: tokenDecimals } = useReadContract({
    abi: erc20Abi,
    address: tokenAddress,
    functionName: "decimals",
    query: { enabled: tokenAddress !== "0x" }
  });

  const { data: userBalance } = useReadContract({
    abi: erc20Abi,
    address: tokenAddress,
    functionName: "balanceOf",
    args: [account.address],
    query: { enabled: !!account.address && tokenAddress !== "0x" }
  });

  let airdropDetails = null;
  if (tokenAddress.length > 2) {
    airdropDetails =
      <div className="mt-6 p-4 border rounded-lg  text-sm">
        <h2 className="font-semibold mb-2">Token Details</h2>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="font-medium">Name:</span> {tokenName ? `${tokenName}` : "-"}
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Symbol:</span> {tokenSymbol ? `${tokenSymbol}` : "-"}
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Decimals:</span> {tokenDecimals?.toString() ?? "-"}
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Your Balance:</span>{" "}
            {userBalance ? Number(userBalance) / 10 ** Number(tokenDecimals ?? 18) : "-"}{" "}
            {tokenSymbol ? `${tokenSymbol}` : ""}
          </div>
        </div>
      </div>;
  }

  return airdropDetails;
};

export default AirdropDetails;