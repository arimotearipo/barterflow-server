import { IsNotEmpty, IsString, IsNumber } from 'class-validator'

export class UpdateProductDto {
  @IsNumber()
  previousProductId: number

  @IsNumber()
  @IsNotEmpty()
  userId: number

  @IsString()
  @IsNotEmpty()
  name: string
}
