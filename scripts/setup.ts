import { intro, text, outro, spinner } from '@clack/prompts';
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

async function main() {
  intro('🚀 Welcome to the TradeX Monorepo Setup Wizard');

  const scopeName = await text({
    message: 'What is your project scope name? (e.g. @myorg)',
    placeholder: '@template',
    defaultValue: '@template'
  }) as string;

  const projectName = await text({
    message: 'What is your project name?',
    placeholder: 'my-project',
    defaultValue: 'my-project'
  }) as string;

  const s = spinner();
  
  if (scopeName !== '@template') {
    s.start(`Replacing @template with ${scopeName}...`);
    replaceInFiles(path.resolve(__dirname, '../'), '@template', scopeName);
    s.stop(`Scope updated to ${scopeName}.`);
  }

  s.start('Initializing .env...');
  if (!fs.existsSync('.env')) {
    fs.copyFileSync('.env.example', '.env');
  }
  s.stop('.env initialized.');

  s.start('Installing dependencies...');
  try {
    execSync('pnpm install', { stdio: 'ignore' });
    s.stop('Dependencies installed.');
  } catch (error) {
    s.stop('Note: Manual pnpm install may be required.');
  }

  outro('✨ TradeX Monorepo is ready! Run `pnpm dev` to start.');
}

function replaceInFiles(dir: string, searchValue: string, replaceValue: string) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== '.turbo' && file !== 'dist') {
        replaceInFiles(filePath, searchValue, replaceValue);
      }
    } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.json') || file.endsWith('.yaml') || file.endsWith('.md')) {
      const content = fs.readFileSync(filePath, 'utf8');
      if (content.includes(searchValue)) {
        const updatedContent = content.replace(new RegExp(searchValue, 'g'), replaceValue);
        fs.writeFileSync(filePath, updatedContent);
      }
    }
  }
}

main().catch(console.error);
