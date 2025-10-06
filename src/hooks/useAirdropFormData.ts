import { useEffect, useState } from "react";

export const useAirdropFormData = () => {
  const [tokenAddress, setTokenAddress] = useState<`0x${string}`>("0x");
  const [recipients, setRecipients] = useState("");
  const [amounts, setAmounts] = useState("");

  useEffect(() => {
    const savedToken = localStorage.getItem("airdrop_token");
    const savedRecipients = localStorage.getItem("airdrop_recipients");
    const savedAmounts = localStorage.getItem("airdrop_amounts");

    if (savedToken) setTokenAddress(savedToken as `0x${string}`);
    if (savedRecipients) setRecipients(savedRecipients);
    if (savedAmounts) setAmounts(savedAmounts);
  }, []);

  useEffect(() => {
    localStorage.setItem("airdrop_token", tokenAddress);
  }, [tokenAddress]);

  useEffect(() => {
    localStorage.setItem("airdrop_recipients", recipients);
  }, [recipients]);

  useEffect(() => {
    localStorage.setItem("airdrop_amounts", amounts);
  }, [amounts]);

  return {
    tokenAddress,
    setTokenAddress,
    recipients,
    setRecipients,
    amounts,
    setAmounts
  };
};