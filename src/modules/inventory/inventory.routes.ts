import { Router } from 'express';

import { createInventoryMovement, listInventoryMovements } from './inventory.controller.js';

export const inventoryRouter = Router();

inventoryRouter.get('/movements', listInventoryMovements);
inventoryRouter.post('/movements', createInventoryMovement);