export function PriceShown({
  priceQar,
  format,
  optionsLabel,
}: {
  priceQar: number | null;
  format: (n: number) => string;
  optionsLabel: string;
}) {
  if (priceQar == null) return <span className="price-options">{optionsLabel}</span>;
  return <>{format(priceQar)}</>;
}

export function priceSpoken(
  priceQar: number | null,
  format: (n: number) => string,
  optionsLabel: string,
) {
  return priceQar == null ? optionsLabel : format(priceQar);
}
