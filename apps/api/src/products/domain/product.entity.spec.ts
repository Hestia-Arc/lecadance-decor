import { Product } from './product.entity.js';
import { ProductStatus } from './product-status.js';

describe('Product', () => {
  const createProduct = (
    overrides: Partial<{
      name: string;
      price: string;
      sku: string | null;
    }> = {},
  ) =>
    Product.create({
      id: 'product-1',
      name: 'Outdoor Lounge Chair',
      price: '85000.00',
      sku: 'LEC-001',
      ...overrides,
    });

  it('should publish a product with valid required attributes', () => {
    const product = createProduct();

    product.publish();

    expect(product.currentStatus).toBe(ProductStatus.PUBLISHED);
    expect(product.isVisibleInStorefront()).toBe(true);
    expect(product.canBePurchased()).toBe(true);
  });

  it('should reject publishing without a SKU', () => {
    const product = createProduct({ sku: null });

    expect(() => product.publish()).toThrow();
  });

  it('should reject purchasing an archived product', () => {
    const product = createProduct();

    product.publish();
    product.archive();

    expect(product.canBePurchased()).toBe(false);
    expect(product.isVisibleInStorefront()).toBe(false);
  });

  it('should allow SKU changes before the first order', () => {
    const product = createProduct();

    product.changeSku('LEC-002');

    expect(product.currentSku).toBe('LEC-002');
  });

  it('should reject SKU changes after an order', () => {
    const product = Product.reconstitute({
      id: 'product-1',
      name: 'Outdoor Lounge Chair',
      price: '85000.00',
      sku: 'LEC-001',
      status: ProductStatus.PUBLISHED,
      hasBeenOrdered: true,
    });

    expect(() => product.changeSku('LEC-002')).toThrow();
  });

  it('should not expose draft products in the storefront', () => {
    const product = createProduct();

    expect(product.isVisibleInStorefront()).toBe(false);
  });
});