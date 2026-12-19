import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseUUIDPipe,
  ParseBoolPipe,
} from '@nestjs/common';

import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

import { ProductsService } from './products.service.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { ProductResponseDto } from './dto/product-response.dto.js';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a product' })
  @ApiCreatedResponse({
    description: 'Product successfully created.',
    type: ProductResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Request validation failed.',
  })
  @ApiConflictResponse({
    description: 'A product with this slug or SKU already exists.',
  })
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all products' })
  @ApiQuery({
    name: 'search',
    required: false,
    type: String,
    description: 'Search product names and descriptions.',
    example: 'velvet sofa',
  })
  @ApiQuery({
    name: 'isActive',
    required: false,
    type: Boolean,
    description: 'Filter products by active status.',
    example: true,
  })
  @ApiOkResponse({
    description: 'List of products successfully retrieved.',
    type: ProductResponseDto,
    isArray: true,
  })
  findAll(
    @Query('search') search?: string,
    @Query('isActive', new ParseBoolPipe({ optional: true }))
    isActive?: boolean,
  ) {
    return this.productsService.findAll(search, isActive);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a product by ID' })
  @ApiParam({
    name: 'id',
    description: 'Product UUID.',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOkResponse({
    description: 'Product successfully retrieved.',
    type: ProductResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid product UUID.',
  })
  @ApiNotFoundResponse({
    description: 'Product not found.',
  })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a product' })
  @ApiParam({
    name: 'id',
    description: 'Product UUID.',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOkResponse({
    description: 'Product successfully updated.',
    type: ProductResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid product UUID or request validation failed.',
  })
  @ApiNotFoundResponse({
    description: 'Product not found.',
  })
  @ApiConflictResponse({
    description: 'A product with this slug or SKU already exists.',
  })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Archive a product',
    description:
      'Soft-archives a product by setting isActive to false. The record is not permanently deleted.',
  })
  @ApiParam({
    name: 'id',
    description: 'Product UUID.',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOkResponse({
    description: 'Product successfully archived.',
    type: ProductResponseDto,
  })
  @ApiBadRequestResponse({
    description: 'Invalid product UUID.',
  })
  @ApiNotFoundResponse({
    description: 'Product not found.',
  })
  archive(@Param('id', ParseUUIDPipe) id: string) {
    return this.productsService.archive(id);
  }
}