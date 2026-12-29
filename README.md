# UniAcesso: Sistema Full-Stack de Autenticação e Gestão de Usuários

Projeto acadêmico desenvolvido no curso de **Análise e Desenvolvimento de Sistemas** do **Centro Universitário Unifacisa**, aplicando arquitetura cliente-servidor, API RESTful autenticada com JWT, persistência relacional em MySQL via Docker e interface web reativa em React com TypeScript.

---

## Tecnologias Utilizadas

### Back-end
* **Node.js (v26 LTS)** & **Express**
* **MySQL2 (`mysql2/promise`)**
* **bcrypt** 
* **JSON Web Token (JWT)** 
### Front-end
* **React** & **TypeScript** 
* **Vite** 
* **React Router** 
* **CSS3** 

### Infraestrutura e Testes
* **Docker & Docker Compose** 
* **Postman** 

---

## Funcionalidades e Boas Práticas Implementadas

* **Cadastro com Validação em Duas Camadas:** Validação em tempo real no front-end (nome completo, e-mail, senha forte e cálculo matemático dos dígitos verificadores do CPF com máscara) e validação de integridade e unicidade no back-end (`409 Conflict` para e-mail ou CPF duplicado).
* **Segurança de Dados:**
  * Senhas armazenadas exclusivamente como hash (`bcrypt`) e omitidas nas respostas JSON através do método `toJSON()` na camada de modelo.
  * Prevenção contra *SQL Injection* via placeholders (`?`) nas queries SQL.
  * Mensagens genéricas de erro no login (`401 Credenciais inválidas`) para evitar enumeração de usuários.
* **Controle de Sessão:** Armazenamento do token JWT no `localStorage`, interceptação de respostas `401` com logout automático, cancelamento de requisições pendentes com `AbortController` e timeout de 8 segundos nas chamadas HTTP.

---

## Estrutura do Projeto

```text
uniacesso-fullstack/
├── backend/                  # API REST em Node.js + Express
│   ├── src/
│   │   ├── controllers/      # Regras de negócio e tratamento HTTP
│   │   ├── database/         # Pool de conexão com o MySQL
│   │   ├── middlewares/      # Autenticação JWT e tratamento global de erros
│   │   ├── models/           # Entidade Usuario e serialização segura
│   │   ├── repositories/     # Queries SQL parametrizadas
│   │   └── routes/           # Definição das rotas públicas e privadas
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── database/
│   └── init.sql              # Script de criação do banco, tabela e usuário
├── frontend/                 # Aplicação SPA em React + TypeScript
│   ├── src/
│   │   ├── components/       # CampoTexto e RotaProtegida
│   │   ├── pages/            # Login, Cadastro, Usuarios e NaoEncontrada
│   │   ├── services/         # Cliente HTTP (fetch) integrado à API
│   │   └── utils/            # Validações e máscaras de formulário
│   ├── .env.example
│   └── package.json
├── postman/
│   └── UniAcesso-API.postman_collection.json
├── docker-compose.yml
└── README.md
```

---

## Pré-requisitos

* [Node.js](https://nodejs.org/) (v20 ou superior)
* [Docker](https://www.docker.com/) e Docker Compose

---

## Como Executar o Projeto

### 1. Clonar o repositório

```bash
git clone [https://github.com/Jlsnet0/projeto-fullstack.git](https://github.com/Jlsnet0/projeto-fullstack.git)
cd projeto-fullstack
```

### 2. Subir o banco de dados MySQL (Docker)

Na raiz do projeto, inicie o container do MySQL. O script `database/init.sql` criará automaticamente o banco `fullstack_db`, a tabela `usuarios` e as permissões de acesso:

```bash
docker compose up -d
```

### 3. Configurar e iniciar o Back-end

Em um terminal, acesse a pasta `backend/`, configure as variáveis de ambiente e inicie o servidor:

```bash
cd backend
npm install
```

Crie o arquivo `backend/.env` baseado no `.env.example`:

```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=app
DB_PASSWORD=app123
DB_NAME=fullstack_db
JWT_SECRET=sua_chave_secreta_jwt
```

Inicie a API (disponível em `http://localhost:3000`):

```bash
npm run dev
```

### 4. Configurar e iniciar o Front-end

Em um segundo terminal, acesse a pasta `frontend/`, instale as dependências e inicie o Vite:

```bash
cd frontend
npm install
```

Crie o arquivo `frontend/.env` baseado no `.env.example`:

```env
VITE_API_URL=http://localhost:3000
```

Inicie a aplicação web (disponível em `http://localhost:5173`):

```bash
npm run dev
```

---

## Endpoints da API

| Método | Rota | Autenticação | Descrição |
| :--- | :--- | :---: | :--- |
| `POST` | `/usuarios` | Pública | Cadastra um novo usuário |
| `POST` | `/auth/login` | Pública | Autentica o usuário e retorna o token JWT |
| `GET` | `/usuarios` | Bearer Token | Lista todos os usuários cadastrados |
| `GET` | `/usuarios/:id` | Bearer Token | Busca um usuário específico pelo ID |
| `PUT` | `/usuarios/:id` | Bearer Token | Atualiza os dados de um usuário |
| `DELETE` | `/usuarios/:id` | Bearer Token | Remove um usuário do banco de dados |

---

## Testes Automatizados (Postman)

A suíte de validação da API está versionada em `postman/UniAcesso-API.postman_collection.json`. Para executar:

1. Importe o arquivo `.json` no **Postman**.
2. Crie um Environment com a variável `baseUrl` apontando para `http://localhost:3000`.
3. Execute as requisições individualmente ou utilize o **Collection Runner** para rodar todas as asserções automatizadas.

---

## Autor

Desenvolvido por **José Neto** ([@Jlsnet0](https://github.com/Jlsnet0)) — Graduando em Análise e Desenvolvimento de Sistemas no **Centro Universitário Unifacisa**.
