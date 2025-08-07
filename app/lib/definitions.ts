export type Customer = {
  customer_id: number;
  name: string;
  email: string;
  phone: string;
}

export type Invoice = {
  customer_id: number;
  amount: number;
  status: string;
  date: string;
}