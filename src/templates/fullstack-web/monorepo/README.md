# {{PROJECT_NAME_PASCAL}}

Full-Stack Web Application built with Next.js 14+ and NestJS.

## 🚀 Stack Tecnológica

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Architecture**: Atomic Design

### Backend
- **Framework**: NestJS
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Validation**: class-validator
- **Documentation**: Swagger/OpenAPI
- **Authentication**: JWT

### DevOps
- **Containerization**: Docker & Docker Compose
- **Database**: PostgreSQL (containerized)

## 📁 Estrutura do Projeto

```
{{PROJECT_NAME}}/
├── apps/
│   ├── frontend/          # Next.js Application
│   └── backend/           # NestJS Application
├── packages/              # Shared packages
│   └── shared/            # Shared utilities and types
├── docker-compose.yml     # PostgreSQL service
├── package.json           # Root workspace configuration
└── README.md
```

## 🛠️ Como Começar

### Pré-requisitos

- Node.js v18+
- Docker & Docker Compose
- npm ou yarn

### Instalação

1. Clone o repositório (ou crie novo projeto):
```bash
# Se já tiver o projeto
cd {{PROJECT_NAME}}

# Instale as dependências
npm install
```

2. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite .env com suas configurações
```

3. Inicie o banco de dados:
```bash
npm run docker:up
```

4. Execute as migrations do Prisma:
```bash
cd apps/backend
npx prisma migrate dev
npx prisma generate
cd ../..
```

5. Inicie o desenvolvimento:
```bash
npm run dev
```

Isso iniciará:
- Frontend em http://localhost:3000
- Backend em http://localhost:3001
- Swagger em http://localhost:3001/api

## 📜 Scripts Disponíveis

### Root

- `npm run dev` - Inicia frontend e backend em paralelo
- `npm run build` - Build de todos os workspaces
- `npm run lint` - Lint em todos os workspaces
- `npm run format` - Formata código com Prettier
- `npm run docker:up` - Inicia PostgreSQL
- `npm run docker:down` - Para PostgreSQL

### Frontend

```bash
cd apps/frontend
npm run dev          # Inicia servidor de desenvolvimento
npm run build        # Build de produção
npm run start        # Inicia servidor de produção
npm run lint         # Executa ESLint
```

### Backend

```bash
cd apps/backend
npm run start:dev    # Inicia em modo desenvolvimento
npm run build        # Build de produção
npm run start:prod   # Inicia em modo produção
npm run lint         # Executa ESLint
npm run test         # Executa testes
```

## 🏗️ Arquitetura

### Princípios Seguidos

- **SOLID**: Separação clara de responsabilidades
- **Clean Code**: Código limpo e auto-explicativo
- **Atomic Design**: Componentes organizados hierarquicamente
- **DRY**: Reutilização de código
- **Single Responsibility**: Cada módulo/função uma responsabilidade

### Frontend - Atomic Design

```
src/components/
├── atoms/          # Componentes básicos (Button, Input)
├── molecules/      # Combinações simples (SearchBar, FormField)
├── organisms/      # Componentes complexos (Header, Form)
├── templates/      # Layouts
└── pages/          # Páginas completas
```

### Backend - Arquitetura em Camadas

```
src/
├── modules/        # Módulos da aplicação
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   └── users/
├── common/         # Código compartilhado
│   ├── filters/    # Exception filters
│   ├── guards/     # Guards (JWT, Roles)
│   ├── decorators/ # Custom decorators
│   └── pipes/      # Validation pipes
└── main.ts         # Bootstrap
```

## 🔐 Autenticação

O projeto inclui estrutura de autenticação JWT pronta para uso:

- Registro de usuário
- Login
- Refresh tokens
- Guards para proteção de rotas

## 📝 Documentação da API

Acesse a documentação Swagger em:
```
http://localhost:3001/api
```

## 🧪 Testes

```bash
# Backend
cd apps/backend
npm run test

# Frontend
cd apps/frontend
npm run test
```

## 🤝 Contribuindo

1. Crie uma branch para sua feature
2. Commit suas mudanças seguindo Conventional Commits
3. Push para a branch
4. Abra um Pull Request

## 📄 Licença

MIT License - veja LICENSE para detalhes.

---

Feito com ❤️ por {{AUTHOR_NAME}}

