import { jest } from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('ProductsService', () => {
  let service: ProductsService;

  const prismaMock = {
    product: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    service = new ProductsService(prismaMock as unknown as PrismaService);
  });

  it('should create a product', async () => {
    const dto = {
      name: 'Outdoor Lounge Chair',
      slug: 'outdoor-lounge-chair',
      sku: 'LEC-001',
      price: '85000.00',
      currency: 'NGN',
    };

    prismaMock.product.create.mockResolvedValue({
      id: 'product-1',
      ...dto,
    });

    const result = await service.create(dto);

    expect(result.name).toBe(dto.name);
    expect(prismaMock.product.create).toHaveBeenCalledWith({
      data: {
        ...dto,
        currency: 'NGN',
      },
    });
  });

  it('should retrieve a product by ID', async () => {
    const product = {
      id: 'product-1',
      name: 'Outdoor Lounge Chair',
      slug: 'outdoor-lounge-chair',
    };

    prismaMock.product.findUnique.mockResolvedValue(product);

    const result = await service.findOne('product-1');

    expect(result).toEqual(product);
    expect(prismaMock.product.findUnique).toHaveBeenCalledWith({
      where: { id: 'product-1' },
    });
  });

  it('should throw NotFoundException when product does not exist', async () => {
    prismaMock.product.findUnique.mockResolvedValue(null);

    await expect(service.findOne('missing-id')).rejects.toThrow(
      NotFoundException,
    );
  });
});