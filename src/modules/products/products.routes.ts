import { Router } from 'express';

import { createProduct, getProductById, listProducts } from './products.controller.js';

export const productsRouter = Router();

productsRouter.get('/', listProducts);
productsRouter.get('/:id', getProductById);
productsRouter.post('/', createProduct);