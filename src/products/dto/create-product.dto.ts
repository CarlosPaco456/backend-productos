import { IsString, IsNumber, IsOptional, Min, MaxLength } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateProductDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @Transform(({ value }) => value ? parseFloat(value) : value)
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  price: number;

  @Transform(({ value }) => value ? parseFloat(value) : value)
  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  stock?: number;
}

export class UpdateProductDto {
  @IsString()
  @MaxLength(255)
  @IsOptional()
  name?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @Transform(({ value }) => value ? parseFloat(value) : value)
  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  price?: number;

  @Transform(({ value }) => value ? parseFloat(value) : value)
  @IsNumber()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  stock?: number;
}