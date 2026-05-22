import { Router } from 'express';

import { createOrder, getOrderById, listOrders } from './orders.controller.js';

export const ordersRouter = Router();

ordersRouter.get('/', listOrders);
ordersRouter.get('/:id', getOrderById);
ordersRouter.post('/', createOrder);