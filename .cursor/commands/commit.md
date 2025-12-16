# Commit

Gera mensagens de commit atômicas seguindo Conventional Commits e boas práticas.

## O que este comando faz

1. **Analisa Mudanças**: Examina arquivos staged e unstaged
2. **Verifica Atomicidade**: Garante que o commit tenha uma única responsabilidade
3. **Gera Mensagem**: Cria mensagem seguindo Conventional Commits
4. **Sugere Divisão**: Se necessário, sugere dividir em múltiplos commits
5. **Valida Qualidade**: Verifica se commit segue boas práticas

## Quando usar

- Quando suas mudanças estão prontas para commit
- Quando precisa de ajuda para escrever mensagem de commit
- Para garantir que está seguindo padrões do projeto
- Quando quer verificar se commit é atômico

## Formato Conventional Commits

```
<tipo>(<escopo>): <descrição>

[corpo opcional]

[rodapé opcional]
```

### Tipos disponíveis

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Alterações em documentação
- `style`: Formatação, espaços, ponto e vírgula (não afeta código)
- `refactor`: Refatoração sem adicionar feature ou corrigir bug
- `perf`: Melhoria de performance
- `test`: Adição ou correção de testes
- `chore`: Manutenção, dependências, build
- `ci`: Mudanças em CI/CD
- `build`: Mudanças no sistema de build

### Escopo (opcional)

Indica a área do projeto afetada. Exemplos:
- `auth`, `api`, `ui`, `database`, `config`
- `payment`, `cart`, `checkout`
- `parser`, `compiler`, `router`

### Descrição

- Use imperativo presente ("adiciona", não "adicionado" ou "adicionando")
- Não capitalize a primeira letra
- Não use ponto final
- Máximo de 50 caracteres
- Seja específico e claro

### Corpo (opcional)

- Explica o "por quê" da mudança
- Fornece contexto adicional
- Quebre linhas em 72 caracteres

### Rodapé (opcional)

- Referencie issues: `Closes #123`, `Fixes #456`
- Breaking changes: `BREAKING CHANGE: descrição`

## Critérios de Commit Atômico

Um commit é atômico quando:

✅ **Representa uma única mudança lógica completa**
- Exemplo BOM: Adiciona validação de email no formulário de cadastro
- Exemplo RUIM: Adiciona validação + corrige bug não relacionado + atualiza deps

✅ **É completo e funcional**
- O código funciona após o commit
- Não quebra testes existentes
- Não deixa funcionalidade pela metade

✅ **É independente**
- Pode ser revertido sem afetar outras funcionalidades
- Não depende de commits futuros para funcionar

✅ **É testável**
- As mudanças podem ser testadas isoladamente
- Testes relacionados estão incluídos

## Instruções para a IA

Quando este comando for invocado:

1. **Analise o que foi mudado**:
   ```bash
   git status
   git diff --staged  # Para staged
   git diff           # Para unstaged
   ```

2. **Verifique se as mudanças são atômicas**:
   - Todas as mudanças estão relacionadas?
   - Há múltiplas responsabilidades?
   - Há bugs fixes misturados com features?
   - Há refatorações misturadas com novas funcionalidades?

3. **Se NÃO for atômico**:
   ```
   ⚠️ Detectei que as mudanças não são atômicas.
   
   Encontrei:
   - Nova feature: autenticação com OAuth
   - Bug fix: correção de timeout na API
   - Refatoração: renomeação de variáveis
   
   Recomendo dividir em 3 commits separados:
   
   1. fix(api): corrige timeout em requisições
      Arquivos: src/api/client.js
   
   2. feat(auth): adiciona autenticação OAuth
      Arquivos: src/auth/oauth.js, src/auth/oauth.test.js
   
   3. refactor: renomeia variáveis para melhor clareza
      Arquivos: src/utils/helpers.js
   
   Deseja que eu ajude a organizar esses commits?
   Use `/organize-commits` para fazer isso automaticamente.
   ```

4. **Se for atômico, gere a mensagem**:

   a) **Identifique o tipo**:
   - Nova funcionalidade? → `feat`
   - Correção de bug? → `fix`
   - Apenas documentação? → `docs`
   - Apenas formatação? → `style`
   - Refatoração? → `refactor`
   - Performance? → `perf`
   - Testes? → `test`
   - Manutenção? → `chore`

   b) **Identifique o escopo** (se aplicável):
   - Olhe para os arquivos modificados
   - Identifique o módulo/área comum
   - Use escopo curto e claro

   c) **Escreva a descrição**:
   - Descreva O QUE foi feito (não COMO)
   - Use imperativo
   - Seja específico
   - Máximo 50 caracteres

   d) **Adicione corpo se necessário**:
   - Explique POR QUÊ a mudança foi feita
   - Forneça contexto
   - Mencione alternativas consideradas
   - Explique trade-offs

   e) **Adicione rodapé se necessário**:
   - Referencie issues
   - Indique breaking changes

5. **Apresente a mensagem proposta**:

   ```
   📝 Mensagem de commit proposta:
   
   feat(auth): adiciona validação de senha forte
   
   Implementa validação que requer:
   - Mínimo 8 caracteres
   - Pelo menos uma letra maiúscula
   - Pelo menos um número
   - Pelo menos um caractere especial
   
   Isso melhora a segurança das contas de usuário
   e atende requisitos de compliance.
   
   Closes #234
   
   ---
   
   Arquivos modificados:
   - src/auth/password-validator.js
   - src/auth/password-validator.test.js
   - docs/auth.md
   
   Deseja usar esta mensagem? Posso ajustar se necessário.
   ```

6. **Validações adicionais**:
   - ⚠️ Avise se detectar `console.log` não removidos
   - ⚠️ Avise se detectar código comentado
   - ⚠️ Avise se arquivos sensíveis estiverem staged (.env, etc)
   - ⚠️ Avise se a descrição for muito genérica ("fix bug", "update code")
   - ⚠️ Avise se não houver testes para código novo

## Exemplos de mensagens

### ✅ Boas mensagens

```
feat(payment): adiciona suporte para Pix

fix(cart): corrige cálculo de desconto em produtos combo

docs: atualiza README com instruções de instalação

refactor(api): simplifica lógica de autenticação

test(checkout): adiciona testes para fluxo de pagamento

chore: atualiza dependências de segurança
```

### ❌ Mensagens ruins

```
update code
fix bug
changes
WIP
asdf
feat: varios updates e fixes
```

## Atalhos rápidos

Se o usuário disser apenas:
- "commit" → Analise e gere mensagem completa
- "commit quick" → Gere mensagem curta sem corpo
- "commit --amend" → Sugira mensagem para amend
- "commit with body" → Inclua corpo detalhado na mensagem

## Notas importantes

- Sempre analise o contexto das mudanças
- Seja específico, nunca genérico
- Priorize clareza sobre brevidade
- Verifique atomicidade antes de gerar mensagem
- Sugira melhorias quando apropriado
- Seja educativo, explique o raciocínio

