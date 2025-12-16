/**
 * Lógica de instalação do cursor-config
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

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

