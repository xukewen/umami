import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

function ensureSSL(url) {
  if (!url) return url;
  try {
    const u = new URL(url);
    if (!u.searchParams.has('sslmode')) {
      u.searchParams.set('sslmode', 'require');
    }
    return u.toString();
  } catch {
    return url;
  }
}

export default defineConfig({
  datasource: {
    url: ensureSSL(env('DATABASE_URL') ?? env('POSTGRES_PRISMA_URL')),
    directUrl: ensureSSL(env('DIRECT_DATABASE_URL') ?? env('POSTGRES_URL_NON_POOLING')),
  },
});
