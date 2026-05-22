import type { Request, Response } from 'express';

import type { CreateProductInput } from './product.types.js';
import { createProduct as createProductService, listProducts as listProductsService } from './products.service.js';

export function listProducts(_req: Request, res: Response): void {
  res.status(200).json(listProductsService());
}

export function createProduct(req: Request<unknown, unknown, CreateProductInput>, res: Response): void {
  const product = createProductService(req.body);

  res.status(201).json(product);
}