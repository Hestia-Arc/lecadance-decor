import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ProductResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: 'Luxury Velvet Sofa' })
  name: string;

  @ApiProperty({ example: 'luxury-velvet-sofa' })
  slug: string;

  @ApiPropertyOptional({
    example: 'A comfortable three-seater velvet sofa.',
    nullable: true,
  })
  description: string | null;

  @ApiPropertyOptional({ example: 'SOFA-001', nullable: true })
  sku: string | null;

  @ApiProperty({
    example: '450000.00',
    description: 'Product price represented as a decimal string.',
  })
  price: string;

  @ApiProperty({ example: 'NGN' })
  currency: string;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty({ example: '2026-12-19T10:30:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-12-19T10:30:00.000Z' })
  updatedAt: Date;
}