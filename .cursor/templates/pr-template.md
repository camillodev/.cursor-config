# {{TITLE}}

## 📝 Descrição

{{DESCRIPTION}}

## 🎯 Tipo de Mudança

Marque com um `x` as opções relevantes:

- [ ] ✨ Nova funcionalidade (feature)
- [ ] 🐛 Correção de bug (fix)
- [ ] 📚 Documentação (docs)
- [ ] 💅 Estilo/Formatação (style)
- [ ] ♻️ Refatoração (refactor)
- [ ] ⚡ Performance (perf)
- [ ] ✅ Testes (test)
- [ ] 🔧 Manutenção (chore)
- [ ] 🔄 CI/CD (ci)
- [ ] 📦 Build (build)

## 🔄 Mudanças Implementadas

{{CHANGES}}

## 🔗 Issues Relacionadas

{{ISSUES}}

## 🧪 Como Testar

1. Faça checkout desta branch: `git checkout {{BRANCH}}`
2. Instale dependências: `npm install` (ou comando apropriado)
3. Execute os testes: `npm test`
4. Inicie a aplicação: `npm start`
5. Verifique as mudanças...

**Cenários de teste específicos:**
- [ ] Cenário 1: (descreva)
- [ ] Cenário 2: (descreva)

## 📸 Screenshots / Gravações

<!-- Se aplicável, adicione screenshots ou GIFs demonstrando as mudanças -->

**Antes:**
<!-- Screenshot ou descrição do comportamento anterior -->

**Depois:**
<!-- Screenshot ou descrição do novo comportamento -->

## ⚠️ Breaking Changes

{{BREAKING}}

## ✅ Checklist de Revisão

Antes de solicitar review, verifique:

### Código
- [ ] Código segue padrões e convenções do projeto
- [ ] Código está auto-documentado e/ou comentado onde necessário
- [ ] Não há `console.log` ou código de debug esquecido
- [ ] Não há código comentado desnecessário
- [ ] Variáveis e funções têm nomes descritivos

### Testes
- [ ] Testes unitários adicionados/atualizados
- [ ] Testes de integração adicionados/atualizados (se aplicável)
- [ ] Todos os testes estão passando
- [ ] Cobertura de testes mantida ou aumentada

### Documentação
- [ ] README atualizado (se necessário)
- [ ] Documentação de API atualizada (se aplicável)
- [ ] Comentários no código onde necessário
- [ ] CHANGELOG atualizado (se usado)

### Commits
- [ ] Commits seguem Conventional Commits
- [ ] Commits são atômicos (uma mudança lógica por commit)
- [ ] Mensagens de commit são claras e descritivas

### Segurança e Performance
- [ ] Sem vulnerabilidades de segurança introduzidas
- [ ] Sem vazamento de dados sensíveis
- [ ] Sem impacto negativo significativo na performance
- [ ] Validação de input implementada onde necessário

### CI/CD
- [ ] Pipeline de CI/CD passou
- [ ] Linter passou sem erros
- [ ] Build bem-sucedido
- [ ] Sem warnings críticos

## 📋 Notas Adicionais

<!-- Qualquer informação adicional que os reviewers devem saber -->

## 👥 Reviewers Sugeridos

<!-- @mention usuários que devem revisar -->

{{REVIEWERS}}

## 📚 Referências

<!-- Links para documentação, designs, especificações, etc. -->

---

<!-- 
Este template é usado pelo comando /PR do Cursor.
Placeholders que são substituídos automaticamente:
- {{TITLE}}: Título do PR baseado nos commits
- {{DESCRIPTION}}: Descrição gerada dos commits
- {{CHANGES}}: Lista de mudanças (commits formatados)
- {{ISSUES}}: Issues referenciadas (#123, #456)
- {{BREAKING}}: Breaking changes (se houver)
- {{BRANCH}}: Nome da branch atual
- {{REVIEWERS}}: Reviewers sugeridos
-->

