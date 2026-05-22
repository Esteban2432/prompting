import type { CreateInventoryMovementInput } from './inventory.types.js';

export function validateCreateInventoryMovementInput(input: CreateInventoryMovementInput): string | null {
  if (!input.productId || input.productId.trim().length === 0) {
    return 'El producto del movimiento es obligatorio.';
  }

  if (!['IN', 'OUT', 'ADJUST'].includes(input.type)) {
    return 'El tipo de movimiento debe ser IN, OUT o ADJUST.';
  }

  if (!Number.isInteger(input.quantity) || input.quantity <= 0) {
    return 'La cantidad del movimiento debe ser un entero mayor que 0.';
  }

  if (input.note !== undefined && input.note !== null && input.note.trim().length > 0 && input.note.trim().length < 3) {
    return 'La nota del movimiento, si se envía, debe tener al menos 3 caracteres.';
  }

  return null;
}