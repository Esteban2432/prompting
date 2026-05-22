import type { CreateProductInput, Product } from './product.types.js';
import { findAllProducts, findProductById, saveProduct } from './products.repository.js';

export async function listProducts(): Promise<Product[]> {
  return findAllProducts();
}

export async function createProduct(input: CreateProductInput): Promise<Product> {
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

export async function getProductById(id: string): Promise<Product | null> {
  return findProductById(id);
}