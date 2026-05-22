import type { Product } from './product.types.js';
import { prisma } from '../../lib/prisma.js';

export async function findAllProducts(): Promise<Product[]> {
  return prisma.product.findMany({
    select: {
      id: true,
      name: true,
      description: true,
      price: true,
      stock: true,
      isActive: true
    }
  });
}

export async function findProductById(id: string): Promise<Product | null> {
  return prisma.product.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      description: true,
      price: true,
      stock: true,
      isActive: true
    }
  });
}

export async function saveProduct(product: Product): Promise<Product> {
  return prisma.product.create({
    data: {
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      isActive: product.isActive
    },
    select: {
      id: true,
      name: true,
      description: true,
      price: true,
      stock: true,
      isActive: true
    }
  });
}