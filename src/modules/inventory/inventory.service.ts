import type { CreateInventoryMovementInput, InventoryMovement } from './inventory.types.js';
import { findAllInventoryMovements, saveInventoryMovement } from './inventory.repository.js';
import { prisma } from '../../lib/prisma.js';

export async function listInventoryMovements(): Promise<InventoryMovement[]> {
  return findAllInventoryMovements();
}

export async function createInventoryMovement(input: CreateInventoryMovementInput): Promise<InventoryMovement> {
  const product = await prisma.product.findUnique({ where: { id: input.productId } });

  if (!product) {
    throw new Error('PRODUCTO_NO_ENCONTRADO');
  }

  const stockDelta = input.type === 'OUT' ? -input.quantity : input.quantity;
  const nextStock = product.stock + stockDelta;

  if (nextStock < 0) {
    throw new Error('STOCK_INSUFICIENTE');
  }

  const movement: InventoryMovement = {
    id: crypto.randomUUID(),
    productId: input.productId,
    type: input.type,
    quantity: input.quantity,
    note: input.note ?? null
  };

  await prisma.$transaction([
    prisma.product.update({
      where: { id: input.productId },
      data: { stock: nextStock }
    }),
    prisma.inventoryMovement.create({
      data: {
        id: movement.id,
        productId: movement.productId,
        type: movement.type,
        quantity: movement.quantity,
        note: movement.note
      }
    })
  ]);

  return movement;
}