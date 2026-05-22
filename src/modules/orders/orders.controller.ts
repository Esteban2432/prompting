import type { Request, Response } from 'express';

import type { CreateOrderInput } from './order.types.js';
import { createOrder as createOrderService, getOrderById as getOrderByIdService, listOrders as listOrdersService } from './orders.service.js';
import { validateCreateOrderInput } from './orders.validators.js';

export async function listOrders(_req: Request, res: Response): Promise<void> {
  res.status(200).json(await listOrdersService());
}

export async function createOrder(req: Request<unknown, unknown, CreateOrderInput>, res: Response): Promise<void> {
  const validationError = validateCreateOrderInput(req.body);

  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  try {
    const order = await createOrderService(req.body);
    res.status(201).json(order);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error inesperado';

    if (message === 'CLIENTE_NO_ENCONTRADO') {
      res.status(404).json({ message: 'Cliente no encontrado.' });
      return;
    }

    if (message === 'PRODUCTO_NO_ENCONTRADO') {
      res.status(404).json({ message: 'Uno o más productos no fueron encontrados.' });
      return;
    }

    res.status(500).json({ message: 'No fue posible crear el pedido.' });
  }
}

export async function getOrderById(req: Request<{ id: string }>, res: Response): Promise<void> {
  const order = await getOrderByIdService(req.params.id);

  if (!order) {
    res.status(404).json({ message: 'Pedido no encontrado.' });
    return;
  }

  res.status(200).json(order);
}