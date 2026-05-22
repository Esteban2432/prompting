import type { Request, Response } from 'express';

import type { CreateClientInput } from './client.types.js';
import { createClient as createClientService, getClientById as getClientByIdService, listClients as listClientsService } from './clients.service.js';
import { validateCreateClientInput } from './clients.validators.js';

export async function listClients(_req: Request, res: Response): Promise<void> {
  res.status(200).json(await listClientsService());
}

export async function createClient(req: Request<unknown, unknown, CreateClientInput>, res: Response): Promise<void> {
  const validationError = validateCreateClientInput(req.body);

  if (validationError) {
    res.status(400).json({ message: validationError });
    return;
  }

  const client = await createClientService(req.body);

  res.status(201).json(client);
}

export async function getClientById(req: Request<{ id: string }>, res: Response): Promise<void> {
  const client = await getClientByIdService(req.params.id);

  if (!client) {
    res.status(404).json({ message: 'Cliente no encontrado.' });
    return;
  }

  res.status(200).json(client);
}