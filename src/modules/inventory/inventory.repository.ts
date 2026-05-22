import type { InventoryMovement } from './inventory.types.js';
import { prisma } from '../../lib/prisma.js';

export async function findAllInventoryMovements(): Promise<InventoryMovement[]> {
  return prisma.inventoryMovement.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      productId: true,
      type: true,
      quantity: true,
      note: true
    }
  });
}

export async function saveInventoryMovement(movement: InventoryMovement): Promise<InventoryMovement> {
  return prisma.inventoryMovement.create({
    data: {
      id: movement.id,
      productId: movement.productId,
      type: movement.type,
      quantity: movement.quantity,
      note: movement.note
    },
    select: {
      id: true,
      productId: true,
      type: true,
      quantity: true,
      note: true
    }
  });
}