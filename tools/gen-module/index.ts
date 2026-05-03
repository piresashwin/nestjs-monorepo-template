import * as fs from 'fs';
import * as path from 'path';

const moduleName = process.argv[2];

if (!moduleName) {
  console.error('❌ Please provide a module name: pnpm gen:module <name>');
  process.exit(1);
}

const pascalCase = moduleName.charAt(0).toUpperCase() + moduleName.slice(1);
const kebabCase = moduleName.toLowerCase();

const rootDir = path.resolve(__dirname, '../../');

function writeFile(filePath: string, content: string) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, content);
  console.log(`✅ Created: ${path.relative(rootDir, filePath)}`);
}

// 1. Domain
writeFile(
  path.join(rootDir, `packages/domain/src/${kebabCase}/entities/${kebabCase}.entity.ts`),
  `import { AggregateRoot } from '../../shared/aggregate-root.base';

export class ${pascalCase} extends AggregateRoot<string> {
  private constructor(id: string) {
    super(id);
  }

  public static create(id: string): ${pascalCase} {
    return new ${pascalCase}(id);
  }
}`
);

// 2. Shared Schema
writeFile(
  path.join(rootDir, `packages/shared/src/schemas/${kebabCase}.schemas.ts`),
  `import { z } from 'zod';

export const create${pascalCase}Schema = z.object({
  name: z.string().min(1),
});

export type Create${pascalCase}Dto = z.infer<typeof create${pascalCase}Schema>;`
);

// 3. API Module
writeFile(
  path.join(rootDir, `apps/api/src/modules/${kebabCase}/${kebabCase}.module.ts`),
  `import { Module } from '@nestjs/common';
import { ${pascalCase}Controller } from './${kebabCase}.controller';
import { ${pascalCase}Service } from './${kebabCase}.service';

@Module({
  controllers: [${pascalCase}Controller],
  providers: [${pascalCase}Service],
})
export class ${pascalCase}Module {}`
);

// 4. API Controller
writeFile(
  path.join(rootDir, `apps/api/src/modules/${kebabCase}/${kebabCase}.controller.ts`),
  `import { Controller, Get, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ${pascalCase}Service } from './${kebabCase}.service';

@ApiTags('${pascalCase}')
@Controller('${kebabCase}s')
export class ${pascalCase}Controller {
  constructor(private readonly service: ${pascalCase}Service) {}

  @Get()
  @ApiOperation({ summary: 'List ${kebabCase}s' })
  findAll() {
    return { success: true, data: [] };
  }
}`
);

console.log(`\n🚀 Module '${moduleName}' scaffolded!`);
console.log(`👉 Don't forget to import ${pascalCase}Module in apps/api/src/app.module.ts`);
