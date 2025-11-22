import { Brand } from '../semantic/shim.js';
import { ABT } from '../semantic/atomic.behavior.type.js';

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

const SKU_ID_REGEX = /^[A-Za-z0-9-_]+$/;
const ORDER_ID_REGEX = /^[A-Za-z0-9-]+$/;
const LIMIT_MAX = 200;
const ensureTrimmedString = (value: unknown) => String(value ?? '').trim();

const parseFiniteNumber = (value: unknown, label: string) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    throw new TypeError(`${label} deve ser numérico`);
  }
  return parsed;
};

export type MagaluSkuId = Brand<string, 'magalu.sku.id'>;
export const MagaluSkuId = ABT({
  brand: 'magalu.sku.id',
  transform: ensureTrimmedString,
  validate: (value: string) => value.length > 0 && SKU_ID_REGEX.test(value),
});

export type MagaluOrderId = Brand<string, 'magalu.order.id'>;
export const MagaluOrderId = ABT({
  brand: 'magalu.order.id',
  transform: ensureTrimmedString,
  validate: (value: string) => value.length > 0 && ORDER_ID_REGEX.test(value),
});

export type MagaluTicketId = Brand<string, 'magalu.ticket.id'>;
export const MagaluTicketId = ABT({
  brand: 'magalu.ticket.id',
  transform: ensureTrimmedString,
  validate: (value: string) => value.length > 0,
});

export type MagaluQuestionId = Brand<string, 'magalu.question.id'>;
export const MagaluQuestionId = ABT({
  brand: 'magalu.question.id',
  transform: ensureTrimmedString,
  validate: (value: string) => value.length > 0,
});

export type MagaluConversationId = Brand<string, 'magalu.conversation.id'>;
export const MagaluConversationId = ABT({
  brand: 'magalu.conversation.id',
  transform: ensureTrimmedString,
  validate: (value: string) => value.length > 0,
});

export type MagaluPage = Brand<number, 'magalu.pagination.page'>;
export const MagaluPage = ABT({
  brand: 'magalu.pagination.page',
  transform: (value: unknown) => parseFiniteNumber(value, 'Página'),
  validate: (value: number) => Number.isInteger(value) && value >= 1,
});

export type MagaluLimit = Brand<number, 'magalu.pagination.limit'>;
export const MagaluLimit = ABT({
  brand: 'magalu.pagination.limit',
  transform: (value: unknown) => parseFiniteNumber(value, 'Limite'),
  validate: (value: number) => Number.isInteger(value) && value >= 1 && value <= LIMIT_MAX,
});

const MESSAGE_MIN_LENGTH = 1;
const MESSAGE_MAX_LENGTH = 2000;

export type MagaluMessageBody = Brand<string, 'magalu.message.body'>;
export const MagaluMessageBody = ABT({
  brand: 'magalu.message.body',
  transform: ensureTrimmedString,
  validate: (value: string) => value.length >= MESSAGE_MIN_LENGTH && value.length <= MESSAGE_MAX_LENGTH,
});

