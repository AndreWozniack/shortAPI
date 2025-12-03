# shortAPI — README

Uma implementação muito curta de uma API simples em Node.js (Express).

**O que faz**

- Recebe webhooks via `POST /webhook` com payload JSON `{ "id": 123, "mensagem": "Olá" }`.
- Valida que `id` é número e `mensagem` é string.
- Armazena as entradas em memória e persiste em `data.json` (array de objetos).
- Endpoints disponíveis:
  - `GET /` — health check (retorna texto `Healthy`).
  - `POST /webhook` — recebe o JSON e salva (retorna `201` com o objeto salvo).
  - `GET /mensagens` — lista todas as mensagens salvas (retorna array JSON).

**Arquivos principais**

- `index.js` — servidor Express, rota `/webhook` e persistência em `data.json`.
- `data.json` — armazenamento persistente (array JSON). Não é seguro para produção.

**Como rodar**

1. Instale dependências (se necessário):

```bash
npm install
npm install express
```

2. Inicie o servidor:

```bash
node index.js
```

3. Teste com `curl`:

```bash
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -d '{"id":123,"mensagem":"Olá"}'

# Listar mensagens:
curl http://localhost:3000/mensagens
```

**Observações**

- Esta implementação é intencionalmente mínima: persiste os dados escrevendo o arquivo inteiro em cada gravação e mantém um array em memória.
- Não usar em produção sem melhorar concorrência, segurança, validação e armazenamento (por exemplo, um banco de dados).

Se quiser, eu posso:

- adicionar `npm start` no `package.json`;
- proteger contra duplicatas de `id` mantendo o comportamento atual (retorna `409` se já existir);
- adicionar testes ou exemplo em JavaScript para enviar webhooks programaticamente.
