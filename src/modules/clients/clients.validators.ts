import type { CreateClientInput } from './client.types.js';

export function validateCreateClientInput(input: CreateClientInput): string | null {
  if (!input.name || input.name.trim().length < 2) {
    return 'El nombre del cliente es obligatorio y debe tener al menos 2 caracteres.';
  }

  if (!input.email || !input.email.includes('@')) {
    return 'El correo del cliente es obligatorio y debe tener un formato válido.';
  }

  if (input.phone !== undefined && input.phone !== null && input.phone.trim().length > 0 && input.phone.trim().length < 7) {
    return 'El teléfono del cliente, si se envía, debe tener al menos 7 caracteres.';
  }

  return null;
}