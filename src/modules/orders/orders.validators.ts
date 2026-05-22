import type { CreateOrderInput } from './order.types.js';

export function validateCreateOrderInput(input: CreateOrderInput): string | null {
  if (!input.customerId || input.customerId.trim().length === 0) {
    return 'El cliente del pedido es obligatorio.';
  }

  if (!Array.isArray(input.items) || input.items.length === 0) {
    return 'El pedido debe incluir al menos un producto.';
  }

  const invalidItem = input.items.find((item) => !item.productId || item.productId.trim().length === 0 || !Number.isInteger(item.quantity) || item.quantity <= 0);

  if (invalidItem) {
    return 'Cada producto del pedido debe tener un id válido y una cantidad mayor que 0.';
  }

  return null;
}