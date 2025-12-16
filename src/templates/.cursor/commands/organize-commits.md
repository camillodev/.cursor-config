# Organize Commits

Analisa as alterações do `git status` e organiza automaticamente em commits isolados e bem estruturados.

## O que este comando faz

1. **Analisa o Git Status**: Examina todas as alterações staged e unstaged no repositório
2. **Agrupa Logicamente**: Identifica arquivos relacionados por funcionalidade, tipo ou contexto
3. **Separa em Commits**: Sugere múltiplos commits quando há mudanças não relacionadas
4. **Gera Mensagens**: Cria mensagens de commit seguindo Conventional Commits para cada grupo
5. **Permite Revisão**: Mostra a organização proposta antes de executar

## Quando usar

- Quando você fez várias mudanças e precisa organizá-las em commits separados
- Quando trabalhou em múltiplas funcionalidades ao mesmo tempo
- Quando quer garantir que seus commits sejam atômicos
- Antes de fazer um push para manter histórico limpo

## Instruções para a IA

Quando este comando for invocado:

1. **Execute `git status`** para ver todas as alterações (use o MCP Git se disponível)

2. **Analise as alterações e agrupe por**:
   - Funcionalidade relacionada
   - Tipo de arquivo (código, testes, docs, config)
   - Contexto ou módulo do projeto
   - Dependências entre mudanças

3. **Crie grupos de commits** seguindo estas regras:
   - Cada grupo deve ser atômico (uma responsabilidade)
   - Mudanças em testes devem estar com o código relacionado (se possível)
   - Mudanças de configuração podem ser separadas
   - Documentação pode ser commit separado
   - Refatorações devem ser separadas de novas features

4. **Para cada grupo, gere**:
   - Lista de arquivos a serem incluídos
   - Mensagem de commit no formato Conventional Commits
   - Justificativa do agrupamento

5. **Apresente a proposta assim**:

```
📦 Organização proposta de commits:

Commit 1: feat(auth): adiciona validação de senha forte
Arquivos:
  - src/auth/password-validator.js
  - src/auth/password-validator.test.js
Justificativa: Nova funcionalidade completa com testes

Commit 2: fix(api): corrige timeout em requisições longas
Arquivos:
  - src/api/client.js
  - src/api/config.js
Justificativa: Correção de bug relacionado

Commit 3: docs: atualiza README com instruções de setup
Arquivos:
  - README.md
Justificativa: Mudança apenas em documentação

Deseja proceder com essa organização? (Posso ajustar se necessário)
```

6. **Após confirmação do usuário**:
   - Execute os commits na ordem proposta
   - Use `git add` para staged files específicos de cada grupo
   - Execute `git commit -m "mensagem"` para cada um
   - Confirme sucesso de cada commit

7. **Considerações especiais**:
   - Se houver conflitos de staging, avise o usuário
   - Se arquivos estiverem parcialmente staged, pergunte como proceder
   - Se uma mudança grande puder ser dividida, sugira
   - Se houver mudanças em arquivos sensíveis (.env, etc), avise

## Exemplo de uso

**Usuário**: `/organize-commits`

**IA responde**:
```
Analisando alterações do git...

Encontrei 8 arquivos modificados. Aqui está minha proposta de organização:

📦 Commit 1: feat(checkout): adiciona fluxo de pagamento
- src/checkout/payment.js
- src/checkout/payment.test.js
- src/checkout/payment.css

📦 Commit 2: fix(cart): corrige cálculo de desconto
- src/cart/discount.js
- src/cart/discount.test.js

📦 Commit 3: chore: atualiza dependências
- package.json
- package-lock.json

📦 Commit 4: docs: adiciona guia de contribuição
- CONTRIBUTING.md

Essa organização faz sentido? Posso ajustar conforme necessário.
```

## Notas importantes

- Sempre peça confirmação antes de executar os commits
- Seja flexível para ajustes sugeridos pelo usuário
- Explique o raciocínio por trás de cada agrupamento
- Se o usuário discordar, ajuste conforme solicitado
- Mantenha os commits atômicos e independentes

