import type { CreateProductInput } from './product.types.js';

export function validateCreateProductInput(input: CreateProductInput): string | null {
  if (!input.name || input.name.trim().length < 2) {
    return 'El nombre del producto es obligatorio y debe tener al menos 2 caracteres.';
  }

  if (!input.description || input.description.trim().length < 5) {
    return 'La descripción del producto es obligatoria y debe tener al menos 5 caracteres.';
  }

  if (!Number.isFinite(input.price) || input.price <= 0) {
    return 'El precio del producto debe ser un número mayor que 0.';
  }

  if (!Number.isInteger(input.stock) || input.stock < 0) {
    return 'El stock del producto debe ser un entero mayor o igual a 0.';
  }

  return null;
}