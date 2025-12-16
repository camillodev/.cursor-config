# ⚡ Quick Start - Configuração Cursor

## Instalação Rápida

```bash
# 1. Navegue até seu projeto
cd /Users/rafae/Projects/seu-projeto

# 2. Execute o script de instalação
bash /Users/rafae/Projects/.cursor-config/install.sh

# 3. Abra no Cursor
cursor .
```

## Comandos Principais

| Comando | O que faz | Quando usar |
|---------|-----------|-------------|
| `/organize-commits` | Organiza alterações em commits isolados | Múltiplas mudanças não relacionadas |
| `/commit` | Gera commit atômico | Uma mudança pronta |
| `/PR` | Cria Pull Request | Mudanças prontas para review |
| `/code review` | Revisa código | Antes de commitar |

## Fluxo Rápido

```
1. Trabalhe no código
2. /code review          # Verifica problemas
3. /organize-commits     # Organiza em commits
4. /PR                   # Cria Pull Request
```

## Requisitos

- ✅ Node.js v18+
- ✅ Git
- ✅ GitHub CLI (para `/PR`): `brew install gh`

## Documentação Completa

Veja [README.md](README.md) para documentação completa, FAQ e troubleshooting.

