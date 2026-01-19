import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { queryInterface } from './interfaces/query.interface';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // @Post()
  // create(@Body() createProductDto: CreateProductDto) {
  //   return this.productsService.create(createProductDto);
  // }

  
  @Get()
  getProducts(@Query() query: queryInterface) {
    return this.productsService.searchProducts(query)
  }
  
  @Get('product/:id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }
  
    // @Get('/search')
    // findProducts(@Query() query: queryInterface){
    //   return this.productsService.searchQuery(query)
    // }

  // @Get('search/:searchTerm')
  // searchQuery(@Param('searchTerm') searchTerm: string) {
  //   return this.productsService.searchQuery(searchTerm);
  // }

  // @Get('category/:searchTerm')
  // categoryQuery(@Param('searchTerm') searchTerm: string) {
  //   return this.productsService.categoryQuery(searchTerm);
  // }
  

  

//   @Patch(':id')
//   update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
//     return this.productsService.update(+id, updateProductDto);
//   }

//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return this.productsService.remove(+id);
//   }
}
