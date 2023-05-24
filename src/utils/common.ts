export const convertToMillion = (amount: number) => {
  const value = Math.abs(Number(amount)) / 1.0e6;
  const sign = amount < 0 ? "-" : "";
  return "USD " + sign + Math.round((value + Number.EPSILON) * 100) / 100 + "M";
};
