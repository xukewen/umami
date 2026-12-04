/* eslint-disable no-console */
import 'dotenv/config';
import { execSync } from 'node:child_process';
import { PrismaPg } from '@prisma/adapter-pg';
import chalk from 'chalk';
import { PrismaClient } from '../generated/prisma/client.js';

const MIN_VERSION = '9.4.0';
const MIN_VERSION_NUM = 90400;

if (process.env.SKIP_DB_CHECK) {
  console.log('Skipping database check.');
  process.exit(0);
}

function ensureSSL(url) {
  if (!url) return url;
  try {
    const u = new URL(url);
    if (!u.searchParams.has('sslmode')) {
      u.searchParams.set('sslmode', 'prefer');
    }
    return u.toString();
  } catch {
    return url;
  }
}

const DATABASE_URL = ensureSSL(process.env.DATABASE_URL || process.env.POSTGRES_PRISMA_URL);
const DIRECT_DATABASE_URL = ensureSSL(process.env.DIRECT_DATABASE_URL || process.env.POSTGRES_URL_NON_POOLING || DATABASE_URL);

const url = new URL(DATABASE_URL);

const adapter = new PrismaPg(
  { connectionString: url.toString() },
  { schema: url.searchParams.get('schema') },
