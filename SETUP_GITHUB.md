# 🚀 Setup do Repositório GitHub

## Passo 1: Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. Nome do repositório: `cursor-config`
3. Descrição: `Configuração profissional do Cursor IDE com automação de commits atômicos, code review e Pull Requests`
4. Visibilidade: **Public** (recomendado) ou Private
5. **NÃO** inicialize com README, .gitignore ou LICENSE (já temos)
6. Clique em "Create repository"

## Passo 2: Conectar Repositório Local

```bash
cd /Users/rafae/Projects/.cursor-config

# Adicione o remote (substitua SEU_USUARIO pelo seu username do GitHub)
git remote add origin https://github.com/SEU_USUARIO/cursor-config.git

# Ou se preferir SSH:
# git remote add origin git@github.com:SEU_USUARIO/cursor-config.git

# Verifique o remote
git remote -v
```

## Passo 3: Push para GitHub

```bash
# Push do branch main
git push -u origin main
```

## Passo 4: Atualizar package.json

Depois de criar o repositório, atualize o `package.json` com a URL correta:

```bash
# Edite package.json e atualize:
# "repository": {
#   "type": "git",
#   "url": "https://github.com/SEU_USUARIO/cursor-config.git"
# }
```

## Passo 5: Publicar no npm (Opcional)

Quando estiver pronto para publicar:

```bash
# 1. Crie conta no npm (se não tiver)
# https://www.npmjs.com/signup

# 2. Faça login
npm login

# 3. Verifique se está tudo certo
npm whoami

# 4. Publique
npm publish

# Para versões futuras:
# npm version patch  # 1.0.0 -> 1.0.1
# npm version minor  # 1.0.0 -> 1.1.0
# npm version major  # 1.0.0 -> 2.0.0
# npm publish
```

## Próximos Passos

1. ✅ Repositório criado no GitHub
2. ✅ Código enviado
3. ⏳ Atualizar README com link correto do GitHub
4. ⏳ Publicar no npm (quando estiver pronto)
5. ⏳ Adicionar badges no README (após publicar no npm)

## Badges para README

Depois de publicar no npm, adicione ao README:

```markdown
[![npm version](https://img.shields.io/npm/v/cursor-config.svg)](https://www.npmjs.com/package/cursor-config)
[![npm downloads](https://img.shields.io/npm/dm/cursor-config.svg)](https://www.npmjs.com/package/cursor-config)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
```

