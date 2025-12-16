/**
 * Lógica de instalação do cursor-config
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const readline = require('readline');

// Cores para output
const colors = {
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

/**
 * Verifica pré-requisitos
 */
function checkPrerequisites() {
  log('\n📋 Verificando pré-requisitos...\n', 'yellow');
  
  const checks = {
    node: { cmd: 'node --version', name: 'Node.js', required: true },
    git: { cmd: 'git --version', name: 'Git', required: true },
    gh: { cmd: 'gh --version', name: 'GitHub CLI', required: false }
  };
  
  const results = {};
  
  for (const [key, check] of Object.entries(checks)) {
    try {
      const version = execSync(check.cmd, { encoding: 'utf-8', stdio: 'pipe' }).trim();
      log(`✅ ${check.name} encontrado: ${version.split('\n')[0]}`, 'green');
      results[key] = { installed: true, version };
    } catch (error) {
      if (check.required) {
        log(`❌ ${check.name} não encontrado. Instale primeiro.`, 'red');
        throw new Error(`${check.name} é necessário mas não está instalado.`);
      } else {
        log(`⚠️  ${check.name} não encontrado (opcional para comando /PR)`, 'yellow');
        results[key] = { installed: false };
      }
    }
  }
  
  // Verifica versão do Node.js
  if (results.node.installed) {
    const nodeVersion = parseInt(results.node.version.match(/v(\d+)/)?.[1] || '0');
    if (nodeVersion < 18) {
      log(`⚠️  Node.js v${nodeVersion} detectado. Recomendado v18+`, 'yellow');
    }
  }
  
  return results;
}

/**
 * Copia diretório recursivamente
 */
function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Mescla .gitignore sem duplicar
 */
function mergeGitignore(projectPath) {
  const gitignorePath = path.join(projectPath, '.gitignore');
  const templateGitignore = path.join(__dirname, '..', 'templates', '.gitignore');
  
  let existingContent = '';
  if (fs.existsSync(gitignorePath)) {
    existingContent = fs.readFileSync(gitignorePath, 'utf-8');
  }
  
  // Verifica se já tem regras do cursor-config
  if (existingContent.includes('# Configuração do Cursor')) {
    log('⚠️  .gitignore já contém regras do cursor-config. Pulando...', 'yellow');
    return;
  }
  
  const templateContent = fs.readFileSync(templateGitignore, 'utf-8');
  const merged = existingContent + (existingContent ? '\n\n' : '') + templateContent;
  
  fs.writeFileSync(gitignorePath, merged, 'utf-8');
  log('✅ .gitignore atualizado!', 'green');
}

/**
 * Cria interface readline para entrada do usuário
 */
function createReadlineInterface() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
}

/**
 * Pergunta ao usuário e retorna a resposta
 */
function question(rl, query) {
  return new Promise(resolve => {
    rl.question(query, resolve);
  });
}

/**
 * Solicita tokens dos MCPs interativamente
 */
async function requestMCPTokens(cursorPath) {
  const rl = createReadlineInterface();
  const tokens = {};
  
  try {
    log('\n🔐 Configuração de Tokens MCP\n', 'bold');
    log('Alguns MCPs precisam de tokens para funcionar completamente.', 'yellow');
    log('Você pode pular esta etapa e configurar depois, se preferir.\n', 'yellow');
    
    // GitHub Personal Access Token
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'blue');
    log('📦 GitHub MCP (opcional, mas recomendado)', 'bold');
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'blue');
    log('', 'reset');
    log('✨ Funcionalidades:', 'yellow');
    log('   • Criar Pull Requests automaticamente', 'yellow');
    log('   • Interagir com repositórios GitHub', 'yellow');
    log('   • Acessar informações de issues e PRs', 'yellow');
    log('', 'reset');
    log('🔗 Como obter o token:', 'bold');
    log('', 'reset');
    log('   1️⃣  Acesse: https://github.com/settings/tokens/new', 'blue');
    log('   2️⃣  Dê um nome ao token (ex: "Cursor MCP")', 'blue');
    log('   3️⃣  Selecione os scopes necessários:', 'blue');
    log('      ✓ repo (acesso completo aos repositórios)', 'blue');
    log('      ✓ read:org (leitura de organizações)', 'blue');
    log('   4️⃣  Clique em "Generate token"', 'blue');
    log('   5️⃣  ⚠️  COPIE O TOKEN AGORA (você só verá uma vez!)', 'red');
    log('', 'reset');
    log('📚 Documentação completa:', 'blue');
    log('   https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token', 'blue');
    log('', 'reset');
    
    const githubToken = await question(rl, '🔑 Cole seu GitHub Personal Access Token aqui (ou Enter para pular): ');
    
    if (githubToken.trim()) {
      // Valida formato básico do token GitHub (começa com ghp_)
      if (githubToken.trim().startsWith('ghp_') || githubToken.trim().startsWith('github_pat_')) {
        tokens.github = githubToken.trim();
        log('✅ Token GitHub salvo com sucesso!', 'green');
      } else {
        log('⚠️  Token não parece estar no formato correto (deve começar com ghp_ ou github_pat_)', 'yellow');
        const confirm = await question(rl, '   Deseja continuar mesmo assim? (s/N): ');
        if (confirm.toLowerCase() === 's' || confirm.toLowerCase() === 'sim') {
          tokens.github = githubToken.trim();
          log('✅ Token GitHub salvo!', 'green');
        } else {
          log('⏭️  Token GitHub não foi salvo.', 'yellow');
        }
      }
    } else {
      log('⏭️  GitHub token pulado.', 'yellow');
      log('💡 Você pode adicionar depois criando .cursor/mcp.json.local', 'yellow');
      log('   Veja: https://github.com/rafae/cursor-config#configuração-mcp', 'blue');
    }
    
    log('', 'reset');
    
  } finally {
    rl.close();
  }
  
  // Cria mcp.json.local se houver tokens
  if (Object.keys(tokens).length > 0) {
    const mcpLocalPath = path.join(cursorPath, 'mcp.json.local');
    const mcpLocalConfig = {
      mcpServers: {}
    };
    
    if (tokens.github) {
      mcpLocalConfig.mcpServers.github = {
        command: "npx",
        args: ["-y", "@modelcontextprotocol/server-github"],
        env: {
          GITHUB_PERSONAL_ACCESS_TOKEN: tokens.github
        }
      };
    }
    
    fs.writeFileSync(mcpLocalPath, JSON.stringify(mcpLocalConfig, null, 2), 'utf-8');
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'green');
    log('✅ Arquivo .cursor/mcp.json.local criado com seus tokens!', 'green');
    log('🔒 Este arquivo está no .gitignore e NÃO será commitado.', 'yellow');
    log('💡 Seus tokens estão seguros e não serão versionados.', 'yellow');
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'green');
    log('', 'reset');
  } else {
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'yellow');
    log('💡 Você pode adicionar tokens depois criando .cursor/mcp.json.local', 'yellow');
    log('📚 Documentação: https://github.com/rafae/cursor-config#configuração-mcp', 'blue');
    log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'yellow');
    log('', 'reset');
  }
  
  return tokens;
}

/**
 * Instala configuração
 */
async function install(options = {}) {
  const { force = false } = options;
  const projectPath = process.cwd();
  const cursorPath = path.join(projectPath, '.cursor');
  const templatesPath = path.join(__dirname, 'templates', '.cursor');
  
  log('\n🚀 Instalando cursor-config...\n', 'bold');
  
  // Verifica pré-requisitos
  checkPrerequisites();
  
  // Verifica se .cursor já existe
  if (fs.existsSync(cursorPath)) {
    if (!force) {
      log('\n⚠️  Diretório .cursor já existe!', 'yellow');
      log('Use --force para sobrescrever ou remova manualmente.\n', 'yellow');
      process.exit(0);
    } else {
      // Faz backup
      const backupPath = `${cursorPath}.backup.${Date.now()}`;
      log('📦 Fazendo backup do .cursor existente...', 'yellow');
      fs.renameSync(cursorPath, backupPath);
      log(`✅ Backup salvo em: ${path.basename(backupPath)}`, 'green');
    }
  }
  
  // Verifica se templates existem
  if (!fs.existsSync(templatesPath)) {
    throw new Error(`Templates não encontrados em: ${templatesPath}`);
  }
  
  // Copia templates
  log('\n📁 Copiando configuração .cursor...', 'yellow');
  copyDir(templatesPath, cursorPath);
  log('✅ Configuração .cursor copiada!', 'green');
  
  // Atualiza .gitignore
  log('\n📝 Atualizando .gitignore...', 'yellow');
  mergeGitignore(projectPath);
  
  // Solicita tokens dos MCPs
  await requestMCPTokens(cursorPath);
  
  // Verifica se é repositório Git
  const isGitRepo = fs.existsSync(path.join(projectPath, '.git'));
  
  if (isGitRepo) {
    log('\n✅ Repositório Git detectado!', 'green');
    log('💡 Execute "git add .cursor .gitignore" quando estiver pronto.\n', 'yellow');
  } else {
    log('\n⚠️  Não é um repositório Git.', 'yellow');
    log('💡 Para versionar, execute: git init\n', 'yellow');
  }
  
  // Verifica GitHub CLI
  try {
    execSync('gh auth status', { encoding: 'utf-8', stdio: 'pipe' });
    log('✅ GitHub CLI autenticado!', 'green');
  } catch (error) {
    log('⚠️  GitHub CLI não está autenticado.', 'yellow');
    log('💡 Execute: gh auth login\n', 'yellow');
  }
  
  log('\n🎉 Instalação concluída com sucesso!\n', 'green');
  log('📋 Próximos passos:', 'bold');
  log('   1. Abra este projeto no Cursor: cursor .', 'yellow');
  log('   2. No chat do Cursor, digite / para ver os comandos', 'yellow');
  log('   3. Teste com: /code review ou /commit\n', 'yellow');
  log('✨ Pronto para usar!\n', 'green');
}

module.exports = { install, checkPrerequisites };

