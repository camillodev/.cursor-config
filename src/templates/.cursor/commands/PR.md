# PR (Pull Request)

Cria Pull Request automaticamente usando GitHub CLI com template preenchido e análise de commits.

## O que este comando faz

1. **Analisa Commits**: Examina commits recentes na branch atual
2. **Gera Descrição**: Cria descrição baseada nos commits
3. **Preenche Template**: Usa o template de PR do projeto
4. **Adiciona Labels**: Sugere labels baseado nos tipos de commit
5. **Sugere Reviewers**: Baseado no histórico do repositório
6. **Cria PR**: Usa `gh` CLI para criar o Pull Request no GitHub

## Requisitos

- **GitHub CLI (`gh`)** instalado e autenticado
  - Instalação macOS: `brew install gh`
  - Instalação Linux: Veja [cli.github.com](https://cli.github.com)
  - Autenticação: `gh auth login`
- Estar em um repositório Git com remote configurado
- Estar em uma branch diferente de main/master

## Quando usar

- Quando suas mudanças estão prontas para review
- Para criar PR rapidamente com descrição automática
- Quando quer seguir template padrão da equipe
- Para garantir que PR tenha todas as informações necessárias

## Instruções para a IA

Quando este comando for invocado:

1. **Verificações iniciais**:
   ```bash
   # Verifica se gh está instalado
   gh --version
   
   # Verifica se está autenticado
   gh auth status
   
   # Verifica branch atual
   git branch --show-current
   
   # Verifica remote
   git remote -v
   ```

2. **Se alguma verificação falhar**:
   - `gh` não instalado: Instrua instalação
   - Não autenticado: Instrua `gh auth login`
   - Na branch main/master: Sugira criar nova branch
   - Sem remote: Configure remote primeiro

3. **Analise os commits da branch**:
   ```bash
   # Pega commits que não estão em main/master
   git log main..HEAD --oneline
   # ou
   git log origin/main..HEAD --oneline
   ```

4. **Extraia informações dos commits**:
   - **Tipos de mudança**: feat, fix, docs, etc.
   - **Escopos**: Áreas do código afetadas
   - **Descrições**: O que foi feito
   - **Issues referenciadas**: #123, #456

5. **Determine o tipo principal do PR**:
   - Se maioria é `feat` → Feature
   - Se maioria é `fix` → Bug Fix
   - Se maioria é `docs` → Documentation
   - Se maioria é `refactor` → Refactoring
   - Se mix → Multiple Changes

6. **Carregue o template** (se existir):
   ```bash
   cat .cursor/templates/pr-template.md
   ```

7. **Preencha o template automaticamente**:
   
   Substitua placeholders:
   - `{{TITLE}}`: Título baseado no commit principal ou tipo
   - `{{TYPE}}`: Feature/Bug Fix/Documentation/etc
   - `{{DESCRIPTION}}`: Descrição detalhada das mudanças
   - `{{CHANGES}}`: Lista de commits formatada
   - `{{ISSUES}}`: Issues referenciadas
   - `{{BREAKING}}`: Breaking changes (se houver)

8. **Gere labels sugeridos**:
   - `feat` → label `feature` ou `enhancement`
   - `fix` → label `bug` ou `bugfix`
   - `docs` → label `documentation`
   - `refactor` → label `refactoring`
   - `test` → label `tests`
   - `chore` → label `maintenance`
   - Breaking changes → label `breaking-change`

9. **Sugira reviewers**:
   ```bash
   # Pega contribuidores recentes nos arquivos modificados
   git log --format='%an' --follow -- <arquivos> | sort | uniq -c | sort -rn | head -3
   ```

10. **Apresente prévia do PR**:

    ```
    📋 Pull Request pronto para ser criado:
    
    Título: feat: adiciona autenticação OAuth e validação de senha
    
    Tipo: Feature ✨
    
    Descrição:
    Esta PR adiciona autenticação OAuth para login social e 
    implementa validação de senha forte para melhorar segurança.
    
    Mudanças incluídas:
    - feat(auth): adiciona autenticação OAuth
    - feat(auth): adiciona validação de senha forte
    - test(auth): adiciona testes para OAuth
    - docs: atualiza guia de autenticação
    
    Issues relacionadas:
    - Closes #234
    - Closes #235
    
    Labels sugeridos:
    - feature
    - authentication
    - security
    
    Reviewers sugeridos:
    - @joao (modificou auth/ recentemente)
    - @maria (expertise em segurança)
    
    Branch: feature/oauth-auth → main
    
    Deseja criar este PR? (Posso ajustar antes de criar)
    ```

11. **Após confirmação, crie o PR**:

    ```bash
    # Opção 1: Com template preenchido
    gh pr create \
      --title "feat: adiciona autenticação OAuth" \
      --body-file /tmp/pr-body.md \
      --label "feature,authentication" \
      --reviewer "joao,maria" \
      --base main
    
    # Opção 2: Interativo (se template não existir)
    gh pr create --fill
    ```

12. **Após criar, informe**:
    ```
    ✅ Pull Request criado com sucesso!
    
    🔗 https://github.com/user/repo/pull/123
    
    O que fazer agora:
    - Verifique se CI/CD passou
    - Responda aos comentários dos reviewers
    - Faça ajustes se necessário
    - Aguarde aprovação para merge
    ```

## Opções avançadas

O comando suporta variações:

- `/PR` ou `/pr` → Cria PR padrão
- `/PR draft` → Cria como Draft PR
- `/PR quick` → Cria sem template, descrição mínima
- `/PR to develop` → Cria PR para branch develop ao invés de main
- `/PR with reviewers @user1 @user2` → Adiciona reviewers específicos

## Exemplo completo

**Usuário**: `/PR`

**IA responde**:
```
Analisando sua branch feature/payment-integration...

Encontrei 5 commits:
1. feat(payment): adiciona integração com Stripe
2. feat(payment): adiciona suporte para Pix
3. test(payment): adiciona testes de integração
4. docs: atualiza documentação de pagamentos
5. fix(payment): corrige validação de moeda

📋 Pull Request pronto:

**Título**: feat(payment): adiciona integração com Stripe e Pix

**Tipo**: Feature ✨

**Descrição**:
Esta PR implementa integração completa com gateway de pagamento,
suportando Stripe (cartão de crédito) e Pix (transferência bancária).

**Mudanças**:
- Integração com Stripe API v2023-10-16
- Suporte para pagamento via Pix
- Validação de moedas e valores
- Testes de integração completos
- Documentação atualizada

**Issues**: Closes #156, Closes #189

**Labels**: feature, payment, integration

**Reviewers**: @carlos, @ana

Criar este PR? ✓
```

**Após confirmação**:
```
✅ PR #234 criado com sucesso!
🔗 https://github.com/empresa/projeto/pull/234

CI/CD iniciado... Acompanhe o status no link acima.
```

## Tratamento de erros

### PR já existe para esta branch
```
⚠️ Já existe um PR aberto para esta branch:
🔗 https://github.com/user/repo/pull/123

Deseja:
1. Atualizar o PR existente
2. Fechar e criar novo
3. Cancelar
```

### Sem commits novos
```
⚠️ Esta branch não tem commits novos em relação à main.

Faça commits primeiro:
- Use `/commit` para criar commits
- Ou faça push de commits locais
```

### Conflitos com base
```
⚠️ Detectei conflitos com a branch main.

Recomendo:
1. Atualizar sua branch: `git pull origin main`
2. Resolver conflitos
3. Tentar criar PR novamente
```

## Notas importantes

- Sempre revise a descrição antes de criar
- Verifique se labels existem no repositório
- Confirme se reviewers estão corretos
- PR pode ser editado depois no GitHub
- Draft PR útil para trabalho em progresso

