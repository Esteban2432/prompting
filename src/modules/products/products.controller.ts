import type { Request, Response } from 'express';

import type { CreateProductInput } from './product.types.js';
import { createProduct as createProductService, getProductById as getProductByIdService, listProducts as listProductsService } from './products.service.js';
import { validateCreateProductInput } from './products.validators.js';

export async function listProducts(_req: Request, res: Response): Promise<void> {
  res.status(200).json(await listProductsService());
}

export async function createProduct(req: Request<unknown, unknown, CreateProductInput>, res: Response): Promise<void> {
  const validationError = validateCreateProductInput(req.body);

  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  const product = await createProductService(req.body);

  res.status(201).json(product);
}

export async function getProductById(req: Request<{ id: string }>, res: Response): Promise<void> {
  const product = await getProductByIdService(req.params.id);

  if (!product) {
    res.status(404).json({ message: 'Producto no encontrado.' });
    return;
  }

  res.status(200).json(product);
}