import {  Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { dummyProducts } from '../static/products.json';
import { queryInterface } from './interfaces/query.interface';

@Injectable()
export class ProductsService {
//   create(products: any) {
//   const newProduct = { id: Date.now(), ...products };
//   dummyProducts.products.push(newProduct);
//   return newProduct;
// }


  findOne(id: number) {
    const filteredProduct = dummyProducts.products.filter((product)=>product.id==id)
    return filteredProduct;
  }
 searchProducts(query: queryInterface) {
  const title = query.title ? query.title.toLowerCase() : ''
  const category = query.category ? query.category.toLowerCase() : ''
  const skip = Number(query.skip) || 0
  const limit = Number(query.limit) || 10

  let filteredData = dummyProducts.products

  if (title) {
    filteredData = filteredData.filter(p =>
      p.title?.toLowerCase().includes(title)
    )
  }

  if (category) {
    filteredData = filteredData.filter(p =>
      p.category?.toLowerCase().includes(category)
    )
  }

  const sliced = filteredData.slice(skip, skip + limit)
  return sliced
}



  // update(id: number, updateProductDto: UpdateProductDto) {
  //   return `This action updates a #${id} product`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} product`;
  // }
}
