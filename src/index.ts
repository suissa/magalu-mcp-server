#!/usr/bin/env node

/**
 * MCP Server para APIs do Magalu Marketplace
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { MagaluClient } from './client.js';
import { MagaluConfig } from './types.js';

const config: MagaluConfig = {
  apiKey: process.env.MAGALU_API_KEY || '',
  sellerId: process.env.MAGALU_SELLER_ID || '',
  environment: (process.env.MAGALU_ENV as 'production' | 'sandbox') || 'sandbox',
};

const client = new MagaluClient(config);

const server = new Server(
  {
    name: 'magalu-mcp-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Lista de ferramentas disponíveis
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      // Produtos
      {
        name: 'list_skus',
        description: 'Lista todos os SKUs do portfólio',
        inputSchema: {
          type: 'object',
          properties: {
            page: { type: 'number', description: 'Número da página' },
            limit: { type: 'number', description: 'Itens por página' },
          },
        },
      },
      {
        name: 'get_sku',
        description: 'Obtém detalhes de um SKU específico',
        inputSchema: {
          type: 'object',
          properties: {
            skuId: { type: 'string', description: 'ID do SKU' },
          },
          required: ['skuId'],
        },
      },
      {
        name: 'create_sku',
        description: 'Cria um novo SKU no portfólio',
        inputSchema: {
          type: 'object',
          properties: {
            sku: { type: 'object', description: 'Dados do SKU' },
          },
          required: ['sku'],
        },
      },
      {
        name: 'update_sku',
        description: 'Atualiza um SKU existente',
        inputSchema: {
          type: 'object',
          properties: {
            skuId: { type: 'string', description: 'ID do SKU' },
            sku: { type: 'object', description: 'Dados atualizados' },
          },
          required: ['skuId', 'sku'],
        },
      },
      {
        name: 'get_sku_price',
        description: 'Consulta o preço de um SKU',
        inputSchema: {
          type: 'object',
          properties: {
            skuId: { type: 'string', description: 'ID do SKU' },
          },
          required: ['skuId'],
        },
      },
      {
        name: 'update_sku_price',
        description: 'Atualiza o preço de um SKU',
        inputSchema: {
          type: 'object',
          properties: {
            skuId: { type: 'string', description: 'ID do SKU' },
            price: { type: 'object', description: 'Dados de preço' },
          },
          required: ['skuId', 'price'],
        },
      },
      {
        name: 'get_sku_stock',
        description: 'Consulta o estoque de um SKU',
        inputSchema: {
          type: 'object',
          properties: {
            skuId: { type: 'string', description: 'ID do SKU' },
          },
          required: ['skuId'],
        },
      },
      {
        name: 'update_sku_stock',
        description: 'Atualiza o estoque de um SKU',
        inputSchema: {
          type: 'object',
          properties: {
            skuId: { type: 'string', description: 'ID do SKU' },
            stock: { type: 'object', description: 'Dados de estoque' },
          },
          required: ['skuId', 'stock'],
        },
      },
      {
        name: 'get_sku_score',
        description: 'Consulta o score de otimização de um SKU',
        inputSchema: {
          type: 'object',
          properties: {
            skuId: { type: 'string', description: 'ID do SKU' },
          },
          required: ['skuId'],
        },
      },
      // Pedidos
      {
        name: 'list_orders',
        description: 'Lista pedidos do vendedor',
        inputSchema: {
          type: 'object',
          properties: {
            status: { type: 'string', description: 'Filtrar por status' },
            page: { type: 'number', description: 'Número da página' },
            limit: { type: 'number', description: 'Itens por página' },
          },
        },
      },
      {
        name: 'get_order',
        description: 'Obtém detalhes de um pedido',
        inputSchema: {
          type: 'object',
          properties: {
            orderId: { type: 'string', description: 'ID do pedido' },
          },
          required: ['orderId'],
        },
      },
      {
        name: 'get_order_delivery',
        description: 'Consulta informações de entrega de um pedido',
        inputSchema: {
          type: 'object',
          properties: {
            orderId: { type: 'string', description: 'ID do pedido' },
          },
          required: ['orderId'],
        },
      },
      {
        name: 'update_order_delivery',
        description: 'Atualiza informações de entrega',
        inputSchema: {
          type: 'object',
          properties: {
            orderId: { type: 'string', description: 'ID do pedido' },
            delivery: { type: 'object', description: 'Dados de entrega' },
          },
          required: ['orderId', 'delivery'],
        },
      },
      {
        name: 'get_order_invoice',
        description: 'Consulta nota fiscal de um pedido',
        inputSchema: {
          type: 'object',
          properties: {
            orderId: { type: 'string', description: 'ID do pedido' },
          },
          required: ['orderId'],
        },
      },
      // SAC
      {
        name: 'list_tickets',
        description: 'Lista tickets de SAC',
        inputSchema: {
          type: 'object',
          properties: {
            status: { type: 'string', description: 'Filtrar por status' },
            page: { type: 'number', description: 'Número da página' },
          },
        },
      },
      {
        name: 'get_ticket',
        description: 'Obtém detalhes de um ticket',
        inputSchema: {
          type: 'object',
          properties: {
            ticketId: { type: 'string', description: 'ID do ticket' },
          },
          required: ['ticketId'],
        },
      },
      {
        name: 'update_ticket',
        description: 'Atualiza um ticket de SAC',
        inputSchema: {
          type: 'object',
          properties: {
            ticketId: { type: 'string', description: 'ID do ticket' },
            data: { type: 'object', description: 'Dados atualizados' },
          },
          required: ['ticketId', 'data'],
        },
      },
      // Perguntas
      {
        name: 'list_questions',
        description: 'Lista perguntas de clientes',
        inputSchema: {
          type: 'object',
          properties: {
            skuId: { type: 'string', description: 'Filtrar por SKU' },
            status: { type: 'string', description: 'Filtrar por status' },
          },
        },
      },
      {
        name: 'get_question',
        description: 'Obtém detalhes de uma pergunta',
        inputSchema: {
          type: 'object',
          properties: {
            questionId: { type: 'string', description: 'ID da pergunta' },
          },
          required: ['questionId'],
        },
      },
      {
        name: 'answer_question',
        description: 'Responde uma pergunta de cliente',
        inputSchema: {
          type: 'object',
          properties: {
            questionId: { type: 'string', description: 'ID da pergunta' },
            answer: { type: 'string', description: 'Texto da resposta' },
          },
          required: ['questionId', 'answer'],
        },
      },
      // Chat
      {
        name: 'list_conversations',
        description: 'Lista conversas com clientes',
        inputSchema: {
          type: 'object',
          properties: {
            status: { type: 'string', description: 'Filtrar por status' },
          },
        },
      },
      {
        name: 'get_conversation',
        description: 'Obtém detalhes de uma conversa',
        inputSchema: {
          type: 'object',
          properties: {
            conversationId: { type: 'string', description: 'ID da conversa' },
          },
          required: ['conversationId'],
        },
      },
      {
        name: 'send_message',
        description: 'Envia mensagem em uma conversa',
        inputSchema: {
          type: 'object',
          properties: {
            conversationId: { type: 'string', description: 'ID da conversa' },
            message: { type: 'string', description: 'Texto da mensagem' },
          },
          required: ['conversationId', 'message'],
        },
      },
    ],
  };
});

// Handler para executar ferramentas
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    let result;

    switch (name) {
      // Produtos
      case 'list_skus':
        result = await client.listSKUs(args);
        break;
      case 'get_sku':
        result = await client.getSKU(args.skuId);
        break;
      case 'create_sku':
        result = await client.createSKU(args.sku);
        break;
      case 'update_sku':
        result = await client.updateSKU(args.skuId, args.sku);
        break;
      case 'get_sku_price':
        result = await client.getSKUPrice(args.skuId);
        break;
      case 'update_sku_price':
        result = await client.updateSKUPrice(args.skuId, args.price);
        break;
      case 'get_sku_stock':
        result = await client.getSKUStock(args.skuId);
        break;
      case 'update_sku_stock':
        result = await client.updateSKUStock(args.skuId, args.stock);
        break;
      case 'get_sku_score':
        result = await client.getSKUScore(args.skuId);
        break;
      // Pedidos
      case 'list_orders':
        result = await client.listOrders(args);
        break;
      case 'get_order':
        result = await client.getOrder(args.orderId);
        break;
      case 'get_order_delivery':
        result = await client.getOrderDelivery(args.orderId);
        break;
      case 'update_order_delivery':
        result = await client.updateOrderDelivery(args.orderId, args.delivery);
        break;
      case 'get_order_invoice':
        result = await client.getOrderInvoice(args.orderId);
        break;
      // SAC
      case 'list_tickets':
        result = await client.listTickets(args);
        break;
      case 'get_ticket':
        result = await client.getTicket(args.ticketId);
        break;
      case 'update_ticket':
        result = await client.updateTicket(args.ticketId, args.data);
        break;
      // Perguntas
      case 'list_questions':
        result = await client.listQuestions(args);
        break;
      case 'get_question':
        result = await client.getQuestion(args.questionId);
        break;
      case 'answer_question':
        result = await client.answerQuestion(args.questionId, args.answer);
        break;
      // Chat
      case 'list_conversations':
        result = await client.listConversations(args);
        break;
      case 'get_conversation':
        result = await client.getConversation(args.conversationId);
        break;
      case 'send_message':
        result = await client.sendMessage(args.conversationId, args.message);
        break;
      default:
        throw new Error(`Ferramenta desconhecida: ${name}`);
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (error) {
    return {
      content: [
        {
          type: 'text',
          text: `Erro: ${error instanceof Error ? error.message : 'Erro desconhecido'}`,
        },
      ],
      isError: true,
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('MCP Server Magalu iniciado');
}

main().catch((error) => {
  console.error('Erro fatal:', error);
  process.exit(1);
});
