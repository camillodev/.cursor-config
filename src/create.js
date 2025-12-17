/**
 * Lógica de criação de projetos com cursor-config
 */

const fs = require('fs-extra');
const path = require('path');
const { execSync } = require('child_process');
const inquirer = require('inquirer');
const chalk = require('chalk');

// Cores para output (reusando estilo do install.js)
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
 * Converte string para kebab-case
 */
function toKebabCase(str) {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '');
}

/**
 * Converte string para camelCase
 */
function toCamelCase(str) {
  return str
    .replace(/-([a-z])/g, (g) => g[1].toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * Converte string para PascalCase
 */
function toPascalCase(str) {
  const camel = toCamelCase(str);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

/**
 * Valida nome do projeto
 */
function validateProjectName(name) {
  if (!name || name.trim().length === 0) {
    return 'Nome do projeto não pode estar vazio';
  }
  
  if (name.length > 50) {
    return 'Nome do projeto muito longo (máximo 50 caracteres)';
  }
  
  // Validar caracteres permitidos
  if (!/^[a-zA-Z0-9-]+$/.test(name)) {
    return 'Nome do projeto deve conter apenas letras, números e hífens';
  }
  
  // Não pode começar ou terminar com hífen
  if (name.startsWith('-') || name.endsWith('-')) {
    return 'Nome do projeto não pode começar ou terminar com hífen';
  }
  
  return true;
}

/**
 * Pergunta tipo de projeto
 */
async function promptProjectType() {
  const { projectType } = await inquirer.prompt([
    {
      type: 'list',
      name: 'projectType',
      message: 'Escolha o tipo de projeto:',
      choices: [
        {
          name: 'Full-Stack Web (Next.js + NestJS)',
          value: 'fullstack-web'
        },
        {
          name: 'React Native Mobile',
          value: 'react-native'
        }
      ]
    }
  ]);
  
  return projectType;
}

/**
 * Pergunta estrutura do projeto Full-Stack
 */
async function promptFullStackStructure() {
  const { structure } = await inquirer.prompt([
    {
      type: 'list',
      name: 'structure',
      message: 'Estrutura do projeto Full-Stack:',
      choices: [
        {
          name: 'Monorepo (apps/ e packages/)',
          value: 'monorepo'
        },
        {
          name: 'Separado (frontend/ e backend/)',
          value: 'separated'
        }
      ]
    }
  ]);
  
  return structure;
}

/**
 * Pergunta nome do projeto
 */
async function promptProjectName() {
  const { projectName } = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: 'Nome do projeto:',
      validate: validateProjectName,
      filter: (input) => toKebabCase(input.trim())
    }
  ]);
  
  return projectName;
}

/**
 * Pergunta se deseja instalar dependências
 */
async function promptInstallDependencies() {
  const { install } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'install',
      message: 'Deseja instalar as dependências agora?',
      default: false
    }
  ]);
  
  return install;
}

/**
 * Substitui placeholders no conteúdo do arquivo
 */
function replacePlaceholders(content, placeholders) {
  let result = content;
  
  for (const [key, value] of Object.entries(placeholders)) {
    const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
    result = result.replace(regex, value);
  }
  
  return result;
}

/**
 * Copia template recursivamente substituindo placeholders
 */
async function copyTemplate(src, dest, placeholders) {
  await fs.ensureDir(dest);
  
  const entries = await fs.readdir(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      await copyTemplate(srcPath, destPath, placeholders);
    } else {
      let content = await fs.readFile(srcPath, 'utf-8');
      content = replacePlaceholders(content, placeholders);
      await fs.writeFile(destPath, content, 'utf-8');
    }
  }
}

/**
 * Instala dependências do projeto
 */
async function installDependencies(projectPath, projectName) {
  log('\n📦 Instalando dependências...', 'yellow');
  
  try {
    process.chdir(projectPath);
    
    // Para monorepo, instala na raiz
    // Para separado/react-native, instala no diretório atual
    execSync('npm install', { stdio: 'inherit' });
    
    log('✅ Dependências instaladas com sucesso!', 'green');
  } catch (error) {
    log('\n⚠️  Erro ao instalar dependências.', 'yellow');
    log('💡 Execute manualmente: cd ' + projectName + ' && npm install\n', 'yellow');
    throw error;
  }
}

/**
 * Obtém nome do autor do package.json ou usa padrão
 */
function getAuthorName() {
  try {
    const packageJson = require('../package.json');
    if (packageJson.author) {
      // Extrai nome do autor (pode estar no formato "Name <email>")
      const match = packageJson.author.match(/^([^<]+)/);
      if (match) {
        return match[1].trim();
      }
      return packageJson.author;
    }
  } catch (error) {
    // Ignora erro
  }
  return 'Developer';
}

/**
 * Cria projeto
 */
async function createProject() {
  log('\n🚀 cursor-config create\n', 'bold');
  
  try {
    // Verifica Node.js version
    const nodeVersion = process.version;
    const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
    if (majorVersion < 18) {
      log('⚠️  Node.js v18+ é recomendado. Versão atual: ' + nodeVersion, 'yellow');
    }
    
    // Pergunta tipo de projeto
    const projectType = await promptProjectType();
    
    // Pergunta estrutura (apenas para fullstack)
    let structure = null;
    if (projectType === 'fullstack-web') {
      structure = await promptFullStackStructure();
    }
    
    // Pergunta nome do projeto
    const projectName = await promptProjectName();
    const projectPath = path.join(process.cwd(), projectName);
    
    // Verifica se diretório já existe
    if (await fs.pathExists(projectPath)) {
      log('\n❌ Erro: Diretório "' + projectName + '" já existe!', 'red');
      process.exit(1);
    }
    
    // Cria placeholders
    const placeholders = {
      PROJECT_NAME: projectName,
      PROJECT_NAME_CAMEL: toCamelCase(projectName),
      PROJECT_NAME_PASCAL: toPascalCase(projectName),
      AUTHOR_NAME: getAuthorName(),
      CURRENT_YEAR: new Date().getFullYear().toString()
    };
    
    // Determina template path
    let templatePath;
    if (projectType === 'fullstack-web') {
      templatePath = path.join(__dirname, 'templates', 'fullstack-web', structure);
    } else if (projectType === 'react-native') {
      templatePath = path.join(__dirname, 'templates', 'react-native');
    } else {
      throw new Error('Tipo de projeto inválido');
    }
    
    // Verifica se template existe
    if (!await fs.pathExists(templatePath)) {
      throw new Error(`Template não encontrado em: ${templatePath}`);
    }
    
    // Copia template
    log('\n📁 Criando projeto...', 'yellow');
    await copyTemplate(templatePath, projectPath, placeholders);
    log('✅ Projeto criado em: ./' + projectName, 'green');
    
    // Pergunta se deseja instalar dependências
    const shouldInstall = await promptInstallDependencies();
    
    if (shouldInstall) {
      await installDependencies(projectPath, projectName);
    } else {
      log('\n💡 Para instalar dependências, execute:', 'yellow');
      log('   cd ' + projectName + ' && npm install\n', 'yellow');
    }
    
    // Mostra próximos passos
    log('\n📋 Próximos passos:', 'bold');
    if (projectType === 'fullstack-web') {
      log('   1. cd ' + projectName, 'yellow');
      if (!shouldInstall) {
        log('   2. npm install', 'yellow');
      }
      log('   3. Configure as variáveis de ambiente (.env)', 'yellow');
      log('   4. npm run dev (inicia frontend e backend)\n', 'yellow');
    } else if (projectType === 'react-native') {
      log('   1. cd ' + projectName, 'yellow');
      if (!shouldInstall) {
        log('   2. npm install', 'yellow');
      }
      log('   3. npx expo start\n', 'yellow');
    }
    
    log('✨ Projeto criado com sucesso!\n', 'green');
    
  } catch (error) {
    log('\n❌ Erro: ' + error.message, 'red');
    if (error.stack && process.env.DEBUG) {
      console.error(error.stack);
    }
    process.exit(1);
  }
}

module.exports = { createProject };

