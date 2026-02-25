export type UserRole = "customer" | "agent";

export type PaymentStatus = "paid" | "pending" | "refunded";

export type FulfillmentStatus = "unfulfilled" | "shipped" | "delivered";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface Store {
  id: string;
  user_id: string;
  store_name: string;
  shopify_url: string;
  connected: boolean;
  connected_at?: string;
}

export interface Order {
  id: string;
  store_id: string;
  store_name: string;
  order_number: string;
  date: string;
  customer_name: string;
  total: number;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  items: number;
  tracking_number?: string;
  shipped_at?: string;
}

export interface AppState {
  currentUser: User | null;
  stores: Store[];
  orders: Order[];
  isAuthenticated: boolean;
}
