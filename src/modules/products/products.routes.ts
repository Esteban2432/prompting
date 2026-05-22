import { Router } from 'express';

import { createProduct, listProducts } from './products.controller.js';

export const productsRouter = Router();

productsRouter.get('/', listProducts);
productsRouter.post('/', createProduct);