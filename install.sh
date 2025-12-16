#!/bin/bash

# Script de instalação da configuração do Cursor
# Uso: bash install.sh

set -e

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Diretório base da configuração
CONFIG_DIR="/Users/rafae/Projects/.cursor-config"
CURRENT_DIR=$(pwd)

echo -e "${GREEN}🚀 Instalando configuração do Cursor...${NC}\n"

# Verificar se está em um diretório válido
if [ ! -d "$CURRENT_DIR" ]; then
    echo -e "${RED}❌ Erro: Diretório atual não existe!${NC}"
    exit 1
fi

# Verificar se diretório de configuração existe
if [ ! -d "$CONFIG_DIR" ]; then
    echo -e "${RED}❌ Erro: Diretório de configuração não encontrado em $CONFIG_DIR${NC}"
    echo -e "${YELLOW}💡 Certifique-se de que a configuração está em $CONFIG_DIR${NC}"
    exit 1
fi

# Verificar pré-requisitos
echo -e "${YELLOW}📋 Verificando pré-requisitos...${NC}"

# Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não encontrado. Instale Node.js v18+ primeiro.${NC}"
    exit 1
else
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✅ Node.js encontrado: $NODE_VERSION${NC}"
fi

# Git
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git não encontrado. Instale Git primeiro.${NC}"
    exit 1
else
    GIT_VERSION=$(git --version)
    echo -e "${GREEN}✅ Git encontrado: $GIT_VERSION${NC}"
fi

# GitHub CLI (opcional, mas recomendado)
if command -v gh &> /dev/null; then
    GH_VERSION=$(gh --version | head -n 1)
    echo -e "${GREEN}✅ GitHub CLI encontrado: $GH_VERSION${NC}"
else
    echo -e "${YELLOW}⚠️  GitHub CLI não encontrado (opcional para comando /PR)${NC}"
    echo -e "${YELLOW}   Instale com: brew install gh${NC}"
fi

echo ""

# Verificar se já existe .cursor
if [ -d "$CURRENT_DIR/.cursor" ]; then
    echo -e "${YELLOW}⚠️  Diretório .cursor já existe!${NC}"
    read -p "Deseja sobrescrever? (s/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Ss]$ ]]; then
        echo -e "${YELLOW}❌ Instalação cancelada.${NC}"
        exit 0
    fi
    echo -e "${YELLOW}📦 Fazendo backup do .cursor existente...${NC}"
    mv "$CURRENT_DIR/.cursor" "$CURRENT_DIR/.cursor.backup.$(date +%Y%m%d_%H%M%S)"
fi

# Copiar .cursor
echo -e "${GREEN}📁 Copiando configuração .cursor...${NC}"
cp -r "$CONFIG_DIR/.cursor" "$CURRENT_DIR/.cursor"
echo -e "${GREEN}✅ Configuração .cursor copiada!${NC}"

# Atualizar .gitignore
echo -e "${GREEN}📝 Atualizando .gitignore...${NC}"
if [ -f "$CURRENT_DIR/.gitignore" ]; then
    # Verificar se já tem as regras
    if grep -q "# Configuração do Cursor" "$CURRENT_DIR/.gitignore"; then
        echo -e "${YELLOW}⚠️  .gitignore já contém regras do Cursor. Pulando...${NC}"
    else
        echo "" >> "$CURRENT_DIR/.gitignore"
        echo "# Configuração do Cursor" >> "$CURRENT_DIR/.gitignore"
        cat "$CONFIG_DIR/.gitignore" >> "$CURRENT_DIR/.gitignore"
        echo -e "${GREEN}✅ .gitignore atualizado!${NC}"
    fi
else
    cp "$CONFIG_DIR/.gitignore" "$CURRENT_DIR/.gitignore"
    echo -e "${GREEN}✅ .gitignore criado!${NC}"
fi

# Verificar se é repositório Git
if [ -d "$CURRENT_DIR/.git" ]; then
    echo -e "${GREEN}✅ Repositório Git detectado!${NC}"
    
    # Perguntar se quer adicionar ao Git
    read -p "Deseja adicionar .cursor ao Git? (S/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Nn]$ ]]; then
        git add .cursor .gitignore
        echo -e "${GREEN}✅ Arquivos adicionados ao staging!${NC}"
        echo -e "${YELLOW}💡 Execute 'git commit' quando estiver pronto.${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  Não é um repositório Git.${NC}"
    echo -e "${YELLOW}💡 Para versionar, execute: git init${NC}"
fi

# Verificar GitHub CLI e autenticação
if command -v gh &> /dev/null; then
    if gh auth status &> /dev/null; then
        echo -e "${GREEN}✅ GitHub CLI autenticado!${NC}"
    else
        echo -e "${YELLOW}⚠️  GitHub CLI não está autenticado.${NC}"
        echo -e "${YELLOW}💡 Execute: gh auth login${NC}"
    fi
fi

echo ""
echo -e "${GREEN}🎉 Instalação concluída com sucesso!${NC}\n"

echo -e "${GREEN}📋 Próximos passos:${NC}"
echo -e "   1. Abra este projeto no Cursor: ${YELLOW}cursor .${NC}"
echo -e "   2. No chat do Cursor, digite ${YELLOW}/${NC} para ver os comandos"
echo -e "   3. Teste com: ${YELLOW}/code review${NC} ou ${YELLOW}/commit${NC}"
echo ""

if [ -f "$CURRENT_DIR/.cursor.backup."* ]; then
    echo -e "${YELLOW}💡 Backup do .cursor anterior salvo em: .cursor.backup.*${NC}"
    echo -e "${YELLOW}   Você pode removê-lo quando confirmar que tudo está funcionando.${NC}"
    echo ""
fi

echo -e "${GREEN}✨ Pronto para usar!${NC}"

