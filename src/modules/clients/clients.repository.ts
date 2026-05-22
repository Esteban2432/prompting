import type { Client } from './client.types.js';
import { prisma } from '../../lib/prisma.js';

export async function findAllClients(): Promise<Client[]> {
  return prisma.customer.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      phone: true
    }
  });
}

export async function findClientById(id: string): Promise<Client | null> {
  return prisma.customer.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true
    }
  });
}

export async function saveClient(client: Client): Promise<Client> {
  return prisma.customer.create({
    data: {
      id: client.id,
      name: client.name,
      email: client.email,
      phone: client.phone
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true
    }
  });
}