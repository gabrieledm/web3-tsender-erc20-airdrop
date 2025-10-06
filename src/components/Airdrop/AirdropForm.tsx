"use client";

import { FC, useMemo, useState } from "react";
import InputField from "@/components/UI/InputField";
import { chainsToTSender, erc20Abi, tsenderAbi } from "@/constants";
import { useAccount, useChainId, useConfig, useReadContract, useWriteContract } from "wagmi";
import { calculateTotal } from "@/utils";
import { waitForTransactionReceipt } from "@wagmi/core";
import Spinner from "@/components/UI/Spinner";
import toast from "react-hot-toast";
import { AirdropDetails } from "@/components/Airdrop/index";
import { useAirdropFormData } from "@/hooks/useAirdropFormData";

const AirdropForm: FC = () => {
  // const [tokenAddress, setTokenAddress] = useState<`0x${string}`>("0x");
  // const [recipients, setRecipients] = useState("");
  // const [amounts, setAmounts] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [tSenderAllowanceRefetchInterval, setTSenderAllowanceRefetchInterval] = useState<number | false>(false);

  const { tokenAddress, setTokenAddress, recipients, setRecipients, amounts, setAmounts } = useAirdropFormData();

  const config = useConfig();
  const chainId = useChainId();
  const account = useAccount();

  const total = useMemo(() => calculateTotal(amounts), [amounts]);

  const tSenderAddress = chainsToTSender[chainId].tsender;

  const tSenderAllowance = useReadContract({
    abi: erc20Abi,
    address: tokenAddress,
    functionName: "allowance",
    args: [account.address, tSenderAddress],
    query: {
      refetchInterval: tSenderAllowanceRefetchInterval
    }
  });
  const { isPending, writeContractAsync } = useWriteContract();

  const isPendingOrProcessing = isPending || isProcessing;

  const getApprovedAmount = async (): Promise<number> => {
    if (!tSenderAddress) {
      toast.error("No contract address found for this chain");
      return 0;
    }
    return Number(tSenderAllowance.data);
  };

  const handleSubmit = async () => {
    setIsProcessing(true);
    console.log("Sending tokens...");

    try {
      setTSenderAllowanceRefetchInterval(100);
      // 1a. If already approved move to step 2
      // 1b. Approve our TSender contract to send out tokens on user's behalf
      // 2. Call the airdrop function on the TSender contract
      // 3. Wait for the transaction to be mined
      // Read allowance from the contract to see if we have approved enough token
      const approvedAmount = await getApprovedAmount();
      if (approvedAmount < total) {
        const approvalHash = await writeContractAsync({
          abi: erc20Abi,
          address: tokenAddress,
          functionName: "approve",
          args: [tSenderAddress, BigInt(total)]
        });
        const approvalReceipt = await waitForTransactionReceipt(config, {
          hash: approvalHash
        });
        console.log("Approval confirmed", approvalReceipt);
        toast.success("Token approval confirmed");
      } else {
        const actualRecipients = recipients.split(/[,\n]+/).map(addr => addr.trim()).filter(addr => addr !== "");
        const actualAmounts = amounts.split(/[,\n]+/).map(amount => amount.trim()).filter(amount => amount !== "");

        const airdropHash = await writeContractAsync({
          abi: tsenderAbi,
          address: tSenderAddress,
          functionName: "airdropERC20",
          args: [tokenAddress, actualRecipients, actualAmounts, total]
        });
        const airdropReceipt = await waitForTransactionReceipt(config, {
          hash: airdropHash
        });
        console.log("Airdrop completed", airdropReceipt);
        toast.success("Airdrop completed");
        setTokenAddress("0x");
        setRecipients("");
        setAmounts("");
      }
    } catch (error) {
      console.error("Transaction failed", error);
      toast.error("Transaction failed");
    } finally {
      setIsProcessing(false);
      setTSenderAllowanceRefetchInterval(false);
    }
  };

  let buttonDisabledState = false;
  if (isPendingOrProcessing || tokenAddress.length === 2 || recipients.length === 0 || amounts.length === 0) {
    buttonDisabledState = true;
  }

  let buttonClassName = "px-6 py-2 mt-4 flex items-center justify-center gap-2 font-medium rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition";
  if (buttonDisabledState) {
    buttonClassName = `${buttonClassName} bg-blue-400 cursor-not-allowed`;
  } else {
    buttonClassName = `${buttonClassName} bg-blue-600 hover:bg-blue-700 text-white`;
  }

  let buttonText = "Send tokens";
  if (isPending) {
    buttonText = "Confirm in wallet...";
  }
  if (isProcessing) {
    buttonText = "Sending...";
  }

  return (
    <div>
      <InputField label="Token Address" placeholder="0x" value={tokenAddress}
                  onChange={inputValue => setTokenAddress(inputValue as `0x${string}`)} />
      <InputField label="Recipients" placeholder="0x1234,0x5678,..." value={recipients}
                  onChange={inputValue => setRecipients(inputValue)} large={true} />
      <InputField label="Amounts" placeholder="100,200,..." value={amounts}
                  onChange={inputValue => setAmounts(inputValue)} large={true} />
      <button
        onClick={handleSubmit}
        disabled={buttonDisabledState}
        className={buttonClassName}
        style={{ cursor: "pointer" }}
      >
        {isPendingOrProcessing ? <Spinner /> : null}
        {buttonText}
      </button>
      <AirdropDetails tokenAddress={tokenAddress} />
    </div>
  );
};

export default AirdropForm;