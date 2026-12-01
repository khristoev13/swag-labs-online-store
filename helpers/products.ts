import type { Product } from '../test-data/products';

type SortOrder = 'asc' | 'desc';

export const formatPrice = (price: number): string => `$${price.toFixed(2)}`;

/** Product names, in the order given. */
export const productNames = (products: readonly Product[]): string[] =>
  products.map(({ name }) => name);

/** Expected product names, in the order the store should display them. */
export function sortedNames(products: readonly Product[], order: SortOrder): string[] {
  const ascending = products.map(({ name }) => name).sort((a, b) => a.localeCompare(b));
  return order === 'asc' ? ascending : ascending.reverse();
}

/** Expected price labels, in the order the store should display them. */
export function sortedPrices(products: readonly Product[], order: SortOrder): string[] {
  const ascending = products.map(({ price }) => price).sort((a, b) => a - b);
  return (order === 'asc' ? ascending : ascending.reverse()).map(formatPrice);
}

/** Expected price labels when the products are listed by name, A to Z. */
export function pricesInNameOrder(products: readonly Product[]): string[] {
  return [...products]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(({ price }) => formatPrice(price));
}
