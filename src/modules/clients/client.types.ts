export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string | null;
}

export interface CreateClientInput {
  name: string;
  email: string;
  phone?: string | null;
}