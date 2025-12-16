# Code Review

Revisa código automaticamente, classifica problemas por severidade e detecta erros comuns.

## O que este comando faz

1. **Analisa Código**: Examina arquivos staged, unstaged ou específicos
2. **Classifica Problemas**: Categoriza por severidade (Crítico/High/Medium/Low)
3. **Detecta Erros Comuns**: Console.log, typos, scripts que falham
4. **Verifica Segurança**: Tokens hardcoded, SQL injection, XSS
5. **Gera Relatório**: Apresenta findings organizados por severidade
6. **Sugere Correções**: Pode gerar commit com fixes automáticos

## Quando usar

- Antes de fazer commit ou push
- Para revisar seu próprio código
- Para revisar código de colegas
- Como checklist de qualidade
- Antes de criar Pull Request

## Níveis de Severidade

### 🔴 Crítico
Problemas que **devem** ser corrigidos imediatamente:
- Bugs que quebram funcionalidade principal
- Vulnerabilidades de segurança graves
- Perda de dados
- Código que causa crash/exception

### 🟠 High
Problemas que podem causar erros em produção:
- Bugs em features secundárias
- Problemas de performance críticos
- Race conditions
- Memory leaks
- Falhas de validação importantes

### 🟡 Medium
Code smells e anti-patterns:
- Código duplicado
- Funções muito longas
- Complexidade ciclomática alta
- Falta de tratamento de erros
- Code smells evidentes

### 🟢 Low
Sugestões de melhoria:
- Otimizações menores
- Melhorias de legibilidade
- Sugestões de refatoração
- Inconsistências de estilo

## Erros Comuns Detectados

### Console e Debug
- `console.log()`, `console.error()`, `console.warn()` esquecidos
- `debugger` statements
- `print()`, `var_dump()`, `dd()` em outras linguagens
- Comentários de debug: "// TODO: remove", "// FIXME"

### Typos e Ortografia
- Erros comuns em inglês (recieve → receive)
- Nomes de variáveis inconsistentes
- Comentários com erros ortográficos
- Strings de erro com typos

### Scripts e Sintaxe
- Imports não utilizados
- Variáveis declaradas mas não usadas
- Funções que nunca são chamadas (dead code)
- Sintaxe que pode falhar em runtime
- Async/await sem try-catch

### Segurança
- API keys hardcoded
- Senhas em código
- Tokens de acesso expostos
- SQL injection vulnerabilities
- XSS vulnerabilities
- Uso de `eval()` ou `exec()`
- Arquivos sensíveis commitados (.env)

### Boas Práticas
- Funções sem retorno definido
- Falta de validação de input
- Magic numbers
- Strings hardcoded (deviam ser constantes)
- Código comentado extensivo

## Instruções para a IA

Quando este comando for invocado:

1. **Determine o escopo da revisão**:
   - Se não especificado: analise staged files
   - Se `/code review all`: analise staged + unstaged
   - Se `/code review file.js`: analise arquivo específico
   - Se `/code review .`: analise todos os arquivos

2. **Leia e analise cada arquivo**:
   ```bash
   # Pega arquivos staged
   git diff --cached --name-only
   
   # Pega diff completo
   git diff --cached
   ```

3. **Classifique problemas por severidade**:

   **🔴 Crítico - Marque como crítico se**:
   - Causa exception/crash não tratado
   - Vulnerabilidade grave (SQL injection, XSS)
   - Perda de dados
   - Quebra funcionalidade principal
   - Infinite loops
   - Null pointer dereference sem proteção

   **🟠 High - Marque como high se**:
   - Race condition evidente
   - Memory leak
   - Performance muito ruim (O(n³) desnecessário)
   - Falta de validação crítica
   - Async sem error handling
   - Promises sem catch
   - Callbacks sem error handling

   **🟡 Medium - Marque como medium se**:
   - Função muito longa (>50 linhas)
   - Complexidade ciclomática alta (>10)
   - Código duplicado significativo
   - Falta de testes para código crítico
   - Console.log esquecidos
   - TODO/FIXME sem issue
   - Magic numbers
   - Strings hardcoded

   **🟢 Low - Marque como low se**:
   - Variável não usada
   - Import não usado
   - Comentário redundante
   - Nome de variável pouco descritivo
   - Poderia usar const ao invés de let
   - Inconsistência de estilo menor
   - Comentários desatualizados

4. **Detecte padrões específicos**:

   ```javascript
   // CRÍTICO - SQL Injection
   query = "SELECT * FROM users WHERE id = " + userId;
   
   // CRÍTICO - XSS
   element.innerHTML = userInput;
   
   // CRÍTICO - Senha hardcoded
   const password = "admin123";
   const apiKey = "sk_live_abc123xyz";
   
   // HIGH - Async sem try-catch
   async function getData() {
     const data = await fetch(url); // Sem error handling
     return data;
   }
   
   // HIGH - Promise sem catch
   fetchData().then(data => process(data)); // Sem .catch()
   
   // MEDIUM - Console.log esquecido
   console.log("Debug:", userData);
   
   // MEDIUM - Código duplicado
   function calcTotalA() { /* same logic */ }
   function calcTotalB() { /* same logic */ }
   
   // LOW - Import não usado
   import { unused } from 'library';
   
   // LOW - Variável não usada
   const temp = calculate(); // Nunca lida depois
   ```

5. **Gere relatório estruturado**:

   ```
   🔍 Code Review - Análise Completa
   
   📊 Resumo:
   - Arquivos analisados: 8
   - Problemas encontrados: 15
   - 🔴 Crítico: 2
   - 🟠 High: 3
   - 🟡 Medium: 7
   - 🟢 Low: 3
   
   ═══════════════════════════════════════════
   
   🔴 CRÍTICO (2)
   ═══════════════════════════════════════════
   
   1. Vulnerabilidade de SQL Injection
      📁 src/api/users.js:45
      ❌ Código atual:
         query = "SELECT * FROM users WHERE id = " + req.params.id;
      
      ✅ Correção sugerida:
         query = "SELECT * FROM users WHERE id = ?";
         db.query(query, [req.params.id]);
      
      💡 Por quê: Input do usuário concatenado diretamente em SQL
      permite injeção de código malicioso.
   
   2. Senha hardcoded no código
      📁 src/config/database.js:12
      ❌ Código atual:
         const DB_PASSWORD = "mypassword123";
      
      ✅ Correção sugerida:
         const DB_PASSWORD = process.env.DB_PASSWORD;
      
      💡 Por quê: Senhas no código são um risco de segurança grave
      e serão expostas no repositório.
   
   ═══════════════════════════════════════════
   
   🟠 HIGH (3)
   ═══════════════════════════════════════════
   
   1. Async function sem tratamento de erro
      📁 src/services/payment.js:28
      ❌ Código atual:
         async function processPayment(orderId) {
           const order = await getOrder(orderId);
           return await chargeCard(order.total);
         }
      
      ✅ Correção sugerida:
         async function processPayment(orderId) {
           try {
             const order = await getOrder(orderId);
             return await chargeCard(order.total);
           } catch (error) {
             logger.error('Payment failed:', error);
             throw new PaymentError('Failed to process payment');
           }
         }
      
      💡 Por quê: Erros não tratados em operações críticas podem
      causar falhas em produção sem logging adequado.
   
   [... continua com outros problemas ...]
   
   ═══════════════════════════════════════════
   
   🟡 MEDIUM (7)
   ═══════════════════════════════════════════
   
   1. Console.log esquecido em código de produção
      📁 src/components/Login.jsx:34
      ❌ console.log('User data:', userData);
      ✅ Remover ou usar logger apropriado
   
   2. Função muito longa (78 linhas)
      📁 src/utils/validator.js:15-93
      💡 Considere dividir em funções menores
   
   [...]
   
   ═══════════════════════════════════════════
   
   🟢 LOW (3)
   ═══════════════════════════════════════════
   
   1. Import não utilizado
      📁 src/App.js:3
      ❌ import { unused } from './utils';
      ✅ Remover import
   
   [...]
   
   ═══════════════════════════════════════════
   
   ✅ Recomendações:
   
   1. URGENTE: Corrija os 2 problemas críticos antes de commit
   2. Corrija os 3 problemas high antes de deploy
   3. Considere corrigir os 7 problemas medium
   4. Problemas low podem ser endereçados gradualmente
   
   Deseja que eu:
   - Gere um commit com as correções automáticas? (Low/Medium)
   - Crie issues no GitHub para problemas High/Crítico?
   - Explique algum problema em mais detalhes?
   ```

6. **Se usuário pedir correções automáticas**:
   - Corrija apenas problemas Low e alguns Medium
   - NUNCA corrija automaticamente Crítico/High sem confirmação
   - Mostre diff do que será alterado
   - Peça confirmação antes de commitar

7. **Permita drill-down**:
   - Se usuário perguntar sobre um problema específico
   - Explique em detalhes
   - Mostre exemplos de correção
   - Links para documentação quando relevante

## Exemplos de uso

### Uso básico
**Usuário**: `/code review`

**IA**: Analisa arquivos staged e mostra relatório completo

### Review de arquivo específico
**Usuário**: `/code review src/auth/login.js`

**IA**: Analisa apenas esse arquivo

### Review completo
**Usuário**: `/code review all`

**IA**: Analisa todos os arquivos modificados (staged + unstaged)

### Com correção automática
**Usuário**: `/code review --fix`

**IA**: Analisa, corrige problemas Low/Medium automáticos, gera commit

### Review de PR
**Usuário**: `/code review pr`

**IA**: Analisa todos os arquivos da branch atual vs main

## Atalhos e variações

- `/code review` → Review de staged files
- `/code review all` → Review de tudo modificado
- `/code review --fix` → Review + correções automáticas
- `/code review --critical` → Mostra apenas Crítico/High
- `/code review file.js` → Review de arquivo específico
- `/code review security` → Foca em segurança
- `/code review performance` → Foca em performance

## Notas importantes

- Sempre explique o "por quê" dos problemas
- Seja construtivo, não apenas crítico
- Priorize problemas mais graves
- Contexto importa - nem tudo é um problema
- Use julgamento: nem todo console.log é ruim em desenvolvimento
- Considere o tipo de arquivo (.test.js tem regras diferentes)
- Seja educativo - ajude o desenvolvedor a aprender
- Mantenha tom profissional e respeitoso

