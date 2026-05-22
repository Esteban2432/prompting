import { Router } from 'express';

import { createClient, getClientById, listClients } from './clients.controller.js';

export const clientsRouter = Router();

clientsRouter.get('/', listClients);
clientsRouter.get('/:id', getClientById);
clientsRouter.post('/', createClient);