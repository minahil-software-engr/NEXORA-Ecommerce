export const formatPrice = (amount) => {
  const value = Number(amount);
  const safe = Number.isFinite(value) ? value : 0;
  return `Rs. ${safe.toLocaleString('en-PK')}`;
};
