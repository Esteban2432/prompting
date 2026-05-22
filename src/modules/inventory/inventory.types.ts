export interface InventoryMovement {
  id: string;
  productId: string;
  type: string;
  quantity: number;
  note: string | null;
}

export interface CreateInventoryMovementInput {
  productId: string;
  type: 'IN' | 'OUT' | 'ADJUST';
  quantity: number;
  note?: string | null;
}