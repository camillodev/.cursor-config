# {{PROJECT_NAME_PASCAL}}

React Native Mobile Application built with Expo, TypeScript, and modern libraries.

## 🚀 Stack Tecnológica

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: React Navigation
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Storage**: AsyncStorage
- **Code Quality**: ESLint + Prettier
- **Architecture**: Atomic Design

## 📁 Estrutura do Projeto

```
{{PROJECT_NAME}}/
├── src/
│   ├── components/        # Atomic Design components
│   │   ├── atoms/         # Basic components (Button, Input)
│   │   ├── molecules/     # Simple combinations (SearchBar)
│   │   └── organisms/     # Complex components
│   ├── screens/           # Screen components
│   ├── navigation/        # Navigation configuration
│   ├── store/             # Zustand stores
│   ├── services/          # API services
│   ├── hooks/             # Custom hooks
│   ├── utils/             # Utilities
│   └── types/             # TypeScript types
├── assets/                # Images, fonts, etc.
├── App.tsx                # Root component
├── app.json               # Expo configuration
└── package.json
```

## 🛠️ Como Começar

### Pré-requisitos

- Node.js v18+
- npm ou yarn
- Expo CLI (instalado globalmente): `npm install -g expo-cli`
- iOS Simulator (para Mac) ou Android Emulator

### Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o projeto:
```bash
npm start
```

3. Escaneie o QR code com:
   - **iOS**: Camera app (iPhone)
   - **Android**: Expo Go app

Ou pressione:
- `i` para abrir no iOS Simulator
- `a` para abrir no Android Emulator
- `w` para abrir no navegador

## 📜 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run android` - Inicia no Android
- `npm run ios` - Inicia no iOS
- `npm run web` - Inicia no navegador
- `npm run lint` - Executa ESLint
- `npm run format` - Formata código com Prettier

## 🏗️ Arquitetura

### Princípios Seguidos

- **SOLID**: Separação clara de responsabilidades
- **Clean Code**: Código limpo e auto-explicativo
- **Atomic Design**: Componentes organizados hierarquicamente
- **DRY**: Reutilização de código
- **Single Responsibility**: Cada componente/função uma responsabilidade

### Atomic Design

```
src/components/
├── atoms/          # Componentes básicos (Button, Input, Text)
├── molecules/      # Combinações simples (SearchBar, FormField)
└── organisms/      # Componentes complexos (Header, Form)
```

### Estrutura de Pastas

- **screens/**: Telas da aplicação
- **navigation/**: Configuração de navegação
- **store/**: Gerenciamento de estado global (Zustand)
- **services/**: Chamadas de API
- **hooks/**: Hooks customizados
- **utils/**: Funções utilitárias
- **types/**: Definições TypeScript

## 🔌 Integração com API

O projeto está configurado para se conectar com uma API backend. Configure a URL da API no arquivo `.env`:

```
EXPO_PUBLIC_API_URL=http://localhost:3001/api
```

## 📱 Build e Deploy

### Desenvolvimento

```bash
npm start
```

### Build para produção

```bash
# Android
eas build --platform android

# iOS
eas build --platform ios
```

Nota: Você precisa configurar o Expo Application Services (EAS) primeiro.

## 🧪 Testes

```bash
# Em breve: adicionar estrutura de testes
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

