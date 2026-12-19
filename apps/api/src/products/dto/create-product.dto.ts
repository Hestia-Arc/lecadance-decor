
import {
  IsOptional,
  IsString,
  IsNotEmpty,
  IsIn,
  Matches,
  MaxLength,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    description: 'Product display name.',
    example: 'Luxury Velvet Sofa',
    maxLength: 160,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  name: string;

  @ApiProperty({
    description: 'URL-friendly, lowercase product identifier.',
    example: 'luxury-velvet-sofa',
    maxLength: 180,
    pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(180)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  slug: string;

  @ApiPropertyOptional({
    description: 'Detailed product description.',
    example: 'A three-seater velvet sofa with a solid hardwood frame.',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    description: 'Unique stock keeping unit assigned to the product.',
    example: 'SOFA-VEL-001',
    maxLength: 80,
  })
  @IsOptional()
  @IsString()
  @MaxLength(80)
  sku?: string;

  @ApiProperty({
    description: 'Product price as a decimal string, with up to two decimal places. Must be greater than zero.',
    example: '450000.00',
    pattern: '^(?!0+(?:\\.0{1,2})?$)\\d+(?:\\.\\d{1,2})?$',
  })
  @IsString()
  @Matches(/^(?!0+(?:\.0{1,2})?$)\d+(?:\.\d{1,2})?$/)
  price: string;

  @ApiPropertyOptional({
    description: 'Three-letter supported currency code.',
    example: 'NGN',
    enum: ['NGN', 'USD', 'GBP', 'EUR'],
    default: 'NGN',
  })
  @IsOptional()
  @IsString()
  @IsIn(['NGN', 'USD', 'GBP', 'EUR'])
  currency?: string;
}
