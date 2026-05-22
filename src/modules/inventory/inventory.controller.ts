import type { Request, Response } from 'express';

import type { CreateInventoryMovementInput } from './inventory.types.js';
import { createInventoryMovement as createInventoryMovementService, listInventoryMovements as listInventoryMovementsService } from './inventory.service.js';
import { validateCreateInventoryMovementInput } from './inventory.validators.js';

export async function listInventoryMovements(_req: Request, res: Response): Promise<void> {
  res.status(200).json(await listInventoryMovementsService());
}

export async function createInventoryMovement(req: Request<unknown, unknown, CreateInventoryMovementInput>, res: Response): Promise<void> {
  const validationError = validateCreateInventoryMovementInput(req.body);

  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  try {
    const movement = await createInventoryMovementService(req.body);
    res.status(201).json(movement);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error inesperado';

    if (message === 'PRODUCTO_NO_ENCONTRADO') {
      res.status(404).json({ message: 'Producto no encontrado.' });
      return;
    }

    if (message === 'STOCK_INSUFICIENTE') {
      res.status(409).json({ message: 'No hay stock suficiente para registrar el movimiento.' });
      return;
    }

    res.status(500).json({ message: 'No fue posible registrar el movimiento.' });
  }
}