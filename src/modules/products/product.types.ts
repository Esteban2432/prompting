export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  isActive: boolean;
}

export interface CreateProductInput {
  name: string;
  description: string;
  price: number;
  stock: number;
}