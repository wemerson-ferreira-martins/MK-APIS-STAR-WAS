# MK APIs Star Wars

API REST de personagens de Star Wars, feita com Node.js, Express e MongoDB (Mongoose).

## Tecnologias
- Node.js
- Express 5
- MongoDB + Mongoose
- Insomnia / curl (testes)

## Como rodar
1. Tenha o Node.js (v20.19 ou mais novo) e o MongoDB instalados e o MongoDB ligado.
2. Clone o repositório e entre na pasta.
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor:
   ```bash
   npm start
   ```
5. A API sobe em `http://localhost:3000`.

## Rotas

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Teste da API |
| GET | `/personagens` | Lista todos os personagens |
| GET | `/personagens/:id` | Busca um personagem |
| POST | `/personagens` | Cria um personagem |
| PUT | `/personagens/:id` | Atualiza um personagem |
| DELETE | `/personagens/:id` | Remove um personagem |

## Exemplo de corpo (POST)
```json
{
  "nome": "Luke Skywalker",
  "planeta": "Tatooine",
  "afiliacao": "Aliança Rebelde",
  "especie": "Humano"
}
```

## Próximos passos
- Impedir personagens duplicados
- Separar rotas em arquivos (estrutura MVC)
- Variáveis de ambiente para a conexão com o banco
- Testes automatizados

## Autor
Wemerson Ferreira Martinss