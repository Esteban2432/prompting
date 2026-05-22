import type { Request, Response } from 'express';

import type { CreateProductInput, Product } from './product.types.js';

const products: Product[] = [];

export function listProducts(_req: Request, res: Response): void {
  res.status(200).json(products);
}

export function createProduct(req: Request<unknown, unknown, CreateProductInput>, res: Response): void {
  const product: Product = {
    id: crypto.randomUUID(),
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    stock: req.body.stock,
    isActive: true
  };

  products.push(product);

  res.status(201).json(product);
}