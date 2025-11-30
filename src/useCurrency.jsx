const int1 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const priceConverter = (price) => int1.format(price);
export default function useCurrency(price) {
  return priceConverter(price);
}
