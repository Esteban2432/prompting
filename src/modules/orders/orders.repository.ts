import type { Order } from './order.types.js';
import { prisma } from '../../lib/prisma.js';

export async function findAllOrders(): Promise<Order[]> {
  const orders = await prisma.purchaseOrder.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      items: true
    }
  });

  return orders.map((order) => ({
    id: order.id,
    customerId: order.customerId,
    status: order.status,
    total: order.total,
    items: order.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice
    }))
  }));
}

export async function findOrderById(id: string): Promise<Order | null> {
  const order = await prisma.purchaseOrder.findUnique({
    where: { id },
    include: {
      items: true
    }
  });

  if (!order) {
    return null;
  }

  return {
    id: order.id,
    customerId: order.customerId,
    status: order.status,
    total: order.total,
    items: order.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice
    }))
  };
}

export async function saveOrder(order: Order): Promise<Order> {
  const created = await prisma.purchaseOrder.create({
    data: {
      id: order.id,
      customerId: order.customerId,
      status: order.status,
      total: order.total,
      items: {
        create: order.items.map((item) => ({
          id: item.id,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice
        }))
      }
    },
    include: {
      items: true
    }
  });

  return {
    id: created.id,
    customerId: created.customerId,
    status: created.status,
    total: created.total,
    items: created.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      unitPrice: item.unitPrice
    }))
  };
}