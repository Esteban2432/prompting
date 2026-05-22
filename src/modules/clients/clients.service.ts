import type { Client, CreateClientInput } from './client.types.js';
import { findAllClients, findClientById, saveClient } from './clients.repository.js';

export async function listClients(): Promise<Client[]> {
  return findAllClients();
}

export async function createClient(input: CreateClientInput): Promise<Client> {
  const client: Client = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    phone: input.phone ?? null
  };

  return saveClient(client);
}

export async function getClientById(id: string): Promise<Client | null> {
  return findClientById(id);
}