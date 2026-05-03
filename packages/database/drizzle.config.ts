import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/schema/*',
  out: './src/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DB_URL || 'postgres://postgres:password@localhost:5432/tradedb',
  },
  verbose: true,
  strict: true,
});
