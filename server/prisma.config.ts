import { defineConfig } from 'prisma/config';

try { process.loadEnvFile(); } catch { /* chưa có .env thì bỏ qua */ }

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
