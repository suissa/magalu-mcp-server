# Swagger UI - Magalu MCP Server

> Este guia mostra como visualizar o `openapi.json` deste projeto no Swagger UI e explica os principais grupos de rotas expostos pelo bridge.

## Como visualizar

1. Instale o [Swagger UI](https://github.com/swagger-api/swagger-ui) localmente ou utilize o [editor online](https://editor.swagger.io/).
2. Carregue o arquivo [`openapi.json`](./openapi.json).
3. Selecione o servidor desejado (sandbox ou produção).
4. Informe o token Bearer gerado pelo Magalu (`MAGALU_API_KEY`) na seção `Authorize`.

## Agrupamentos

- **Produtos**: rotas `/v1/portfolio/skus` para portfólio, preços e estoque.
- **Pedidos**: rotas `/v1/orders` para pedidos e entregas.
- **SAC**: rotas `/v1/sac/tickets`.
- **Perguntas**: rotas `/v1/questions`.
- **Chat**: rotas `/v1/conversations`.

Cada rota contém exemplos de parâmetros, descrições em português e schemas compatíveis com os tipos definidos em `src/types.ts`.

