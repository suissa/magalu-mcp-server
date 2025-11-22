/**
 * Tipos para o MCP Server da API Magalu
 */

export interface MagaluConfig {
  apiKey: string;
  sellerId: string;
  environment: 'production' | 'sandbox';
}

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status: number;
}

// Produtos
export interface SKU {
  id: string;
  title: string;
  description?: string;
  brand?: string;
  category?: string;
  attributes?: Record<string, any>;
}

export interface Price {
  skuId: string;
  listPrice: number;
  salePrice: number;
  currency: string;
}

export interface Stock {
  skuId: string;
  quantity: number;
  available: number;
}

// Pedidos
export interface Order {
  id: string;
  status: string;
  createdAt: string;
  items: OrderItem[];
  customer: Customer;
  delivery?: Delivery;
  totalAmount: number;
}

export interface OrderItem {
  skuId: string;
  quantity: number;
  price: number;
  title: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface Delivery {
  id: string;
  status: string;
  trackingCode?: string;
  estimatedDeliveryDate?: string;
}

// SAC
export interface Ticket {
  id: string;
  orderId: string;
  type: string;
  status: string;
  description: string;
  createdAt: string;
}

// Perguntas
export interface Question {
  id: string;
  skuId: string;
  text: string;
  answer?: string;
  status: string;
  createdAt: string;
}

// Chat
export interface Conversation {
  id: string;
  orderId?: string;
  status: string;
  messages: Message[];
  createdAt: string;
}

export interface Message {
  id: string;
  sender: 'customer' | 'seller';
  text: string;
  timestamp: string;
}
