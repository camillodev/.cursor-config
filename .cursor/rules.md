# Regras e Contexto do Projeto

## Padrões de Código

### Geral
- Use nomes descritivos e claros para variáveis, funções e arquivos
- Evite abreviações desnecessárias
- Mantenha funções pequenas e focadas em uma única responsabilidade
- Comente apenas quando necessário - código limpo é auto-explicativo
- Remova código comentado ou morto antes de commitar

### JavaScript/TypeScript
- Use `const` por padrão, `let` quando necessário, nunca `var`
- Prefira arrow functions para callbacks e funções anônimas
- Use template strings ao invés de concatenação
- Sempre use ponto e vírgula
- Use TypeScript quando possível para type safety

### Formatação
- Indentação: 2 espaços
- Linhas com máximo de 100 caracteres
- Sempre use aspas simples para strings (exceto JSON)
- Sempre adicione vírgula final em objetos e arrays multi-linha

## Convenções de Commit

### Conventional Commits
Todos os commits devem seguir o formato:

```
<tipo>(<escopo>): <descrição>

[corpo opcional]

[rodapé opcional]
```

#### Tipos de Commit
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Alterações apenas em documentação
- `style`: Mudanças que não afetam o código (espaços, formatação, etc.)
- `refactor`: Refatoração de código sem adicionar funcionalidade ou corrigir bugs
- `perf`: Melhorias de performance
- `test`: Adição ou correção de testes
- `chore`: Tarefas de manutenção (build, CI/CD, dependências)
- `ci`: Mudanças em CI/CD
- `build`: Mudanças no sistema de build

#### Escopo (opcional)
- Indica a área do projeto afetada
- Exemplos: `auth`, `api`, `ui`, `database`, `config`

#### Descrição
- Use imperativo presente ("adiciona" não "adicionado" ou "adicionando")
- Não capitalize a primeira letra
- Não use ponto final
- Máximo de 50 caracteres
- Seja específico e claro

#### Corpo (opcional)
- Explica o "por quê" da mudança, não o "como"
- Use para fornecer contexto adicional
- Quebre linhas em 72 caracteres

#### Rodapé (opcional)
- Use para referenciar issues: `Closes #123`
- Use para breaking changes: `BREAKING CHANGE: descrição`

### Commits Atômicos
Um commit deve representar **uma única mudança lógica completa**:

- ✅ **BOM**: Um commit que adiciona validação de email em um formulário
- ❌ **RUIM**: Um commit que adiciona validação, corrige um bug não relacionado e atualiza dependências

#### Diretrizes para Commits Atômicos
1. **Uma responsabilidade**: Cada commit deve fazer uma coisa
2. **Completo**: O código deve funcionar após o commit
3. **Independente**: Deve ser possível reverter sem quebrar outras funcionalidades
4. **Testável**: Mudanças devem ser testáveis isoladamente

#### Quando Dividir em Múltiplos Commits
- Mudanças em áreas diferentes do código (frontend + backend)
- Diferentes tipos de alterações (refatoração + nova feature)
- Correções de bugs não relacionadas
- Atualizações de dependências separadas de mudanças de código

## Boas Práticas de Desenvolvimento

### Antes de Commitar
- [ ] Remover `console.log` de debug
- [ ] Remover código comentado
- [ ] Verificar typos e erros de digitação
- [ ] Executar linter e corrigir problemas
- [ ] Executar testes
- [ ] Revisar o diff completo
- [ ] Verificar se commit é atômico
- [ ] Verificar se mensagem de commit segue convenções

### Code Review
- Seja construtivo e respeitoso
- Questione quando não entender
- Sugira melhorias, não apenas aponte problemas
- Considere o contexto e prioridades
- Use os níveis de severidade:
  - **Crítico**: Deve ser corrigido antes do merge
  - **High**: Deve ser corrigido logo após
  - **Medium**: Pode ser endereçado em próxima iteração
  - **Low**: Sugestão de melhoria futura

### Pull Requests
- Mantenha PRs pequenos e focados
- Escreva descrição clara do que foi feito e por quê
- Referencie issues relacionadas
- Adicione screenshots para mudanças visuais
- Responda todos os comentários do review
- Atualize a branch com main/master antes do merge

## Estrutura do Projeto

### Organização de Arquivos
```
.
├── .cursor/              # Configurações do Cursor
│   ├── commands/         # Comandos personalizados
│   ├── templates/        # Templates (PR, etc)
│   ├── mcp.json         # Configuração MCP
│   └── rules.md         # Este arquivo
├── src/                 # Código fonte
├── tests/               # Testes
├── docs/                # Documentação
└── README.md            # Documentação principal
```

## Ferramentas e Automação

### Comandos do Cursor Disponíveis
- `/organize-commits`: Organiza alterações em commits isolados
- `/commit`: Gera commit atômico seguindo Conventional Commits
- `/PR` ou `/pr`: Cria Pull Request com GitHub CLI
- `/code review`: Revisa código e classifica problemas

Use esses comandos para manter a qualidade e consistência do código!

