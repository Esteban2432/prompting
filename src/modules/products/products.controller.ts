import type { Request, Response } from 'express';

import type { CreateProductInput } from './product.types.js';
import { createProduct as createProductService, getProductById as getProductByIdService, listProducts as listProductsService } from './products.service.js';
import { validateCreateProductInput } from './products.validators.js';

export function listProducts(_req: Request, res: Response): void {
  res.status(200).json(listProductsService());
}

export function createProduct(req: Request<unknown, unknown, CreateProductInput>, res: Response): void {
  const validationError = validateCreateProductInput(req.body);

  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  const product = createProductService(req.body);

  res.status(201).json(product);
}

export function getProductById(req: Request<{ id: string }>, res: Response): void {
  const product = getProductByIdService(req.params.id);

  if (!product) {
    res.status(404).json({ message: 'Producto no encontrado.' });
    return;
  }

  res.status(200).json(product);
}