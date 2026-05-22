import type { CreateOrderInput, Order } from './order.types.js';
import { findAllOrders, findOrderById, saveOrder } from './orders.repository.js';
import { prisma } from '../../lib/prisma.js';

export async function listOrders(): Promise<Order[]> {
  return findAllOrders();
}

export async function createOrder(input: CreateOrderInput): Promise<Order> {
  const customer = await prisma.customer.findUnique({ where: { id: input.customerId } });

  if (!customer) {
    throw new Error('CLIENTE_NO_ENCONTRADO');
  }

  const productIds = input.items.map((item) => item.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } }
  });

  if (products.length !== productIds.length) {
    throw new Error('PRODUCTO_NO_ENCONTRADO');
  }

  const items = input.items.map((item) => {
    const product = products.find((currentProduct) => currentProduct.id === item.productId);

    if (!product) {
      throw new Error('PRODUCTO_NO_ENCONTRADO');
    }

    return {
      id: crypto.randomUUID(),
      productId: product.id,
      quantity: item.quantity,
      unitPrice: product.price
    };
  });

  const total = items.reduce((accumulator, item) => accumulator + item.unitPrice * item.quantity, 0);

  const order: Order = {
    id: crypto.randomUUID(),
    customerId: input.customerId,
    status: 'PENDING',
    total,
    items
  };

  return saveOrder(order);
}

export async function getOrderById(id: string): Promise<Order | null> {
  return findOrderById(id);
}