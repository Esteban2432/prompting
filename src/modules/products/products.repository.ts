import type { Product } from './product.types.js';

const products: Product[] = [];

export function findAllProducts(): Product[] {
  return products;
}

export function saveProduct(product: Product): Product {
  products.push(product);
  return product;
}