import { ProductStatus } from './product-status.js';

export interface ProductAttributes {
  name: string;
  price: string;
  sku: string | null;
  status: ProductStatus;
  hasBeenOrdered: boolean;
}

export function canPublish(product: ProductAttributes): boolean {
  return (
    product.name.trim().length > 0 &&
    Number(product.price) > 0 &&
    product.sku !== null &&
    product.sku.trim().length > 0
  );
}

export function canPurchase(product: ProductAttributes): boolean {
  return product.status === ProductStatus.PUBLISHED;
}

export function canChangeSku(product: ProductAttributes): boolean {
  return !product.hasBeenOrdered;
}

export function isVisibleInStorefront(
  product: ProductAttributes,
): boolean {
  return product.status === ProductStatus.PUBLISHED;
}