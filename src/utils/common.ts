export const convertToMillion = (amount: number) => {
  const value = Math.abs(Number(amount)) / 1.0e6;
  const roundedValue = Math.round((value + Number.EPSILON) * 100) / 100;
  const finalValue = amount < 0 ? `(${roundedValue})` : roundedValue;
  return finalValue;
};

export const a11yProps = (index: number) => {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
};
