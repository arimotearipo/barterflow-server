import { IsNotEmpty, IsString, IsNumber } from 'class-validator'

export class CreateProductDto {
  @IsNumber()
  previousProductId: number

  @IsNumber()
  @IsNotEmpty()
  userId: number

  @IsString()
  @IsNotEmpty()
  name: string
}
