import type { CreateProductInput, Product } from './product.types.js';
import { findAllProducts, findProductById, saveProduct } from './products.repository.js';

export function listProducts(): Product[] {
  return findAllProducts();
}

export function createProduct(input: CreateProductInput): Product {
  const product: Product = {
    id: crypto.randomUUID(),
    name: input.name,
    description: input.description,
    price: input.price,
    stock: input.stock,
    isActive: true
  };

  return saveProduct(product);
}

export function getProductById(id: string): Product | null {
  return findProductById(id) ?? null;
}