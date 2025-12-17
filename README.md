# 🚀 cursor-config

> Configuração profissional do Cursor IDE com automação de commits atômicos, code review e Pull Requests

[![npm version](https://img.shields.io/npm/v/cursor-config.svg)](https://www.npmjs.com/package/cursor-config)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)

Automatize seu fluxo de trabalho Git no Cursor IDE com comandos inteligentes para commits atômicos, code review e Pull Requests.

## ✨ Features

- ✅ **Commits Atômicos**: Organiza alterações em commits isolados e bem estruturados
- ✅ **Conventional Commits**: Gera mensagens padronizadas automaticamente
- ✅ **Code Review Inteligente**: Revisa código e classifica problemas por severidade
- ✅ **Pull Requests Automáticos**: Cria PRs com GitHub CLI e templates
- ✅ **Detecção de Erros**: Encontra console.log, typos, problemas de segurança
- ✅ **MCP Configurado**: Git, Filesystem e GitHub MCPs prontos para usar

## 🚀 Instalação Rápida

```bash
# Em qualquer projeto
npx cursor-config
```

Ou instale globalmente:

```bash
npm install -g cursor-config
cursor-config
```

## 📋 Pré-requisitos

- Node.js v18+
- Git
- GitHub CLI (opcional, para comando `/PR`): `brew install gh`

## 🎮 Comandos Disponíveis

### CLI Commands

```bash
cursor-config              # Instala configuração no projeto atual
cursor-config create       # Cria novo projeto (Full-Stack ou React Native)
cursor-config --help       # Mostra ajuda
cursor-config --version    # Mostra versão
cursor-config --force      # Sobrescreve .cursor existente
```

### Cursor IDE Commands

Após instalar, no chat do Cursor digite `/` para ver:

| Comando | Descrição |
|---------|-----------|
| `/organize-commits` | Analisa git status e organiza em commits isolados |
| `/commit` | Gera commit atômico seguindo Conventional Commits |
| `/PR` | Cria Pull Request com GitHub CLI |
| `/code review` | Revisa código e classifica problemas (Crítico/High/Medium/Low) |

## 💡 Uso Rápido

### Criar Novo Projeto

```bash
# Cria projeto Full-Stack ou React Native
npx cursor-config create

# Menu interativo pergunta:
# 1. Full-Stack Web (Next.js + NestJS)
# 2. React Native Mobile
```

### Instalar Configuração em Projeto Existente

```bash
# 1. Instale no seu projeto
cd meu-projeto
npx cursor-config

# 2. Abra no Cursor
cursor .

# 3. Use os comandos
# No chat do Cursor:
# /code review      # Revisa código
# /organize-commits # Organiza commits
# /PR               # Cria Pull Request
```

## 📖 Exemplo Completo

```bash
# Trabalhe no código normalmente
vim src/feature.js

# No Cursor, revise antes de commitar
# /code review

# Organize as mudanças em commits atômicos
# /organize-commits

# Crie Pull Request
# /PR
```

## 🏗️ O que é Instalado

```
.cursor/
├── mcp.json              # Configuração MCP (Git, Filesystem, GitHub)
├── rules.md              # Regras e padrões do projeto
├── commands/             # Comandos personalizados
│   ├── organize-commits.md
│   ├── commit.md
│   ├── PR.md
│   └── code-review.md
└── templates/
    └── pr-template.md    # Template de Pull Request
```

## 📚 Documentação Completa

Para documentação completa, FAQ e troubleshooting, veja:
- [Documentação Completa](https://github.com/rafae/cursor-config/blob/main/README.md)
- [Guia de Uso](https://github.com/rafae/cursor-config#-guia-de-uso-completo)
- [FAQ](https://github.com/rafae/cursor-config#-faq---perguntas-frequentes)

## 🔧 Opções

```bash
cursor-config              # Instala no projeto atual
cursor-config create       # Cria novo projeto
cursor-config --force      # Sobrescreve .cursor existente
cursor-config --help       # Mostra ajuda
cursor-config --version    # Mostra versão
```

## 🚀 Criar Projetos

O comando `cursor-config create` permite criar projetos inicializados com stacks modernas:

### Full-Stack Web (Next.js + NestJS)

Inclui:
- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui, Zustand
- **Backend**: NestJS, TypeScript, Prisma, PostgreSQL, JWT Auth, Swagger
- **DevOps**: Docker Compose com PostgreSQL
- **Arquitetura**: SOLID, Clean Code, Atomic Design

Estrutura disponível:
- **Monorepo**: apps/frontend, apps/backend, packages/shared
- **Separado**: frontend/, backend/

### React Native Mobile

Inclui:
- **Framework**: Expo com TypeScript
- **Navigation**: React Navigation
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Storage**: AsyncStorage
- **Arquitetura**: Atomic Design

### Exemplo de Uso

```bash
$ npx cursor-config create

? Escolha o tipo de projeto:
  ❯ Full-Stack Web (Next.js + NestJS)
    React Native Mobile

? Estrutura do projeto Full-Stack:
  ❯ Monorepo (apps/ e packages/)
    Separado (frontend/ e backend/)

? Nome do projeto: meu-projeto

? Deseja instalar as dependências agora? (y/N) y

✅ Projeto criado em: ./meu-projeto
📦 Instalando dependências...
✅ Pronto! Execute: cd meu-projeto && npm run dev
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Veja [CONTRIBUTING.md](CONTRIBUTING.md) para detalhes.

## 📝 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes.

## 🔗 Links

- [GitHub](https://github.com/rafae/cursor-config)
- [npm](https://www.npmjs.com/package/cursor-config)
- [Cursor IDE](https://cursor.sh)

## ⭐ Star

Se este projeto te ajudou, considere dar uma ⭐ no GitHub!

---

**Feito com ❤️ para automatizar seu fluxo de trabalho de desenvolvimento**
