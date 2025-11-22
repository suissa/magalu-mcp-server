/**
 * Cliente HTTP para a API Magalu
 */

import { MagaluConfig, ApiResponse } from './types.js';

export class MagaluClient {
  private baseUrl: string;
  private config: MagaluConfig;

  constructor(config: MagaluConfig) {
    this.config = config;
    this.baseUrl = config.environment === 'production'
      ? 'https://api.magalu.com'
      : 'https://sandbox.api.magalu.com';
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const headers = {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
        'X-Seller-Id': this.config.sellerId,
        ...options.headers,
      };

      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json().catch(() => null);

      return {
        data,
        status: response.status,
        error: response.ok ? undefined : data?.message || 'Request failed',
      };
    } catch (error) {
      return {
        status: 500,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  // Produtos
  async listSKUs(params?: { page?: number; limit?: number }) {
    const query = new URLSearchParams({
      page: String(params?.page || 1),
      limit: String(params?.limit || 50),
    });
    return this.request(`/v1/portfolio/skus?${query}`);
  }

  async getSKU(skuId: string) {
    return this.request(`/v1/portfolio/skus/${skuId}`);
  }

  async createSKU(sku: any) {
    return this.request('/v1/portfolio/skus', {
      method: 'POST',
      body: JSON.stringify(sku),
    });
  }

  async updateSKU(skuId: string, sku: any) {
    return this.request(`/v1/portfolio/skus/${skuId}`, {
      method: 'PUT',
      body: JSON.stringify(sku),
    });
  }

  async getSKUPrice(skuId: string) {
    return this.request(`/v1/portfolio/skus/${skuId}/prices`);
  }

  async updateSKUPrice(skuId: string, price: any) {
    return this.request(`/v1/portfolio/skus/${skuId}/prices`, {
      method: 'PUT',
      body: JSON.stringify(price),
    });
  }

  async getSKUStock(skuId: string) {
    return this.request(`/v1/portfolio/skus/${skuId}/stocks`);
  }

  async updateSKUStock(skuId: string, stock: any) {
    return this.request(`/v1/portfolio/skus/${skuId}/stocks`, {
      method: 'PUT',
      body: JSON.stringify(stock),
    });
  }

  async getSKUScore(skuId: string) {
    return this.request(`/v1/portfolio/skus/${skuId}/scores`);
  }

  // Pedidos
  async listOrders(params?: { status?: string; page?: number; limit?: number }) {
    const query = new URLSearchParams({
      ...(params?.status && { status: params.status }),
      page: String(params?.page || 1),
      limit: String(params?.limit || 50),
    });
    return this.request(`/v1/orders?${query}`);
  }

  async getOrder(orderId: string) {
    return this.request(`/v1/orders/${orderId}`);
  }

  async getOrderDelivery(orderId: string) {
    return this.request(`/v1/orders/${orderId}/delivery`);
  }

  async updateOrderDelivery(orderId: string, delivery: any) {
    return this.request(`/v1/orders/${orderId}/delivery`, {
      method: 'PUT',
      body: JSON.stringify(delivery),
    });
  }

  async getOrderInvoice(orderId: string) {
    return this.request(`/v1/orders/${orderId}/invoice`);
  }

  // SAC
  async listTickets(params?: { status?: string; page?: number }) {
    const query = new URLSearchParams({
      ...(params?.status && { status: params.status }),
      page: String(params?.page || 1),
    });
    return this.request(`/v1/sac/tickets?${query}`);
  }

  async getTicket(ticketId: string) {
    return this.request(`/v1/sac/tickets/${ticketId}`);
  }

  async updateTicket(ticketId: string, data: any) {
    return this.request(`/v1/sac/tickets/${ticketId}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Perguntas
  async listQuestions(params?: { skuId?: string; status?: string }) {
    const query = new URLSearchParams({
      ...(params?.skuId && { skuId: params.skuId }),
      ...(params?.status && { status: params.status }),
    });
    return this.request(`/v1/questions?${query}`);
  }

  async getQuestion(questionId: string) {
    return this.request(`/v1/questions/${questionId}`);
  }

  async answerQuestion(questionId: string, answer: string) {
    return this.request(`/v1/questions/${questionId}/answer`, {
      method: 'POST',
      body: JSON.stringify({ answer }),
    });
  }

  // Chat
  async listConversations(params?: { status?: string }) {
    const query = new URLSearchParams({
      ...(params?.status && { status: params.status }),
    });
    return this.request(`/v1/conversations?${query}`);
  }

  async getConversation(conversationId: string) {
    return this.request(`/v1/conversations/${conversationId}`);
  }

  async sendMessage(conversationId: string, message: string) {
    return this.request(`/v1/conversations/${conversationId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ text: message }),
    });
  }
}
