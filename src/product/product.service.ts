import { Injectable, NotFoundException } from '@nestjs/common'
import { Product } from './entities/product.entity'
import { CreateProductDto } from './dto/create-product-dto'
import { UpdateProductDto } from './dto/update-product-dto'

@Injectable()
export class ProductService {
  private readonly products: Product[] = []
  private currentId: number = 0

  findOne(id: number): Product {
    const foundProduct = this.products.find((p) => p.id === id)

    if (!foundProduct) {
      throw new NotFoundException(`No product with ID ${id}`)
    }

    return foundProduct
  }

  findAll(): Product[] {
    return this.products
  }

  create(createProductDto: CreateProductDto): Product {
    const createdProduct: Product = {
      id: ++this.currentId,
      ...createProductDto,
    }

    this.products.push(createdProduct)

    return createdProduct
  }

  update(id: number, updateProductDto: UpdateProductDto): Product {
    const index = this.products.findIndex((p) => p.id === id)

    if (index > -1) {
      this.products[index] = { id, ...updateProductDto }
      return this.products[index]
    } else {
      throw new NotFoundException(`No product with ID ${id}`)
    }
  }

  delete(id: number): Product {
    const index = this.products.findIndex((p) => p.id === id)

    if (index > -1) {
      const deletedProduct = this.products[index]
      this.products.splice(index, 1)
      return deletedProduct
    } else {
      throw new NotFoundException(`No product with ID ${id}`)
    }
  }
}
