import {
  canChangeSku,
  canPublish,
  canPurchase,
  isVisibleInStorefront,
  ProductAttributes,
} from './product.rules.js';

import { ProductStatus } from './product-status.js';

export class Product {
  private constructor(
    public readonly id: string,
    private name: string,
    private price: string,
    private sku: string | null,
    private status: ProductStatus,
    private readonly hasBeenOrdered: boolean,
  ) {}

  static create(props: {
    id: string;
    name: string;
    price: string;
    sku: string | null;
  }): Product {
    return new Product(
      props.id,
      props.name,
      props.price,
      props.sku,
      ProductStatus.DRAFT,
      false,
    );
  }

  static reconstitute(props: {
    id: string;
    name: string;
    price: string;
    sku: string | null;
    status: ProductStatus;
    hasBeenOrdered: boolean;
  }): Product {
    return new Product(
      props.id,
      props.name,
      props.price,
      props.sku,
      props.status,
      props.hasBeenOrdered,
    );
  }

  publish(): void {
    if (!canPublish(this.toAttributes())) {
      throw new Error(
        'Product requires a name, positive price, and SKU before publishing',
      );
    }

    if (this.status === ProductStatus.ARCHIVED) {
      throw new Error('Archived products cannot be published');
    }

    this.status = ProductStatus.PUBLISHED;
  }

  archive(): void {
    this.status = ProductStatus.ARCHIVED;
  }

  changeSku(newSku: string): void {
    if (!canChangeSku(this.toAttributes())) {
      throw new Error('SKU cannot be changed after the product has been ordered');
    }

    this.sku = newSku;
  }

  canBePurchased(): boolean {
    return canPurchase(this.toAttributes());
  }

  isVisibleInStorefront(): boolean {
    return isVisibleInStorefront(this.toAttributes());
  }

  private toAttributes(): ProductAttributes {
    return {
      name: this.name,
      price: this.price,
      sku: this.sku,
      status: this.status,
      hasBeenOrdered: this.hasBeenOrdered,
    };
  }

  get currentStatus(): ProductStatus {
    return this.status;
  }

  get currentSku(): string | null {
    return this.sku;
  }
}