export const calculateTotal = (amounts: string): number => {
  const amountArray = amounts
    .split(/[,\n]+/)
    .map(amount => amount.trim())
    .filter(amount => amount !== "")
    .map(amount => parseFloat(amount));

  if (amountArray.some(isNaN)) {
    return 0;
  }
  return amountArray.reduce((acc, curr) => acc + curr, 0);
};