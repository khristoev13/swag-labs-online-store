import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

/** Defaults are the public demo values, so the suite runs without a `.env` file. */
export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  username: process.env.STORE_USERNAME ?? 'standard_user',
  password: process.env.STORE_PASSWORD ?? 'secret_sauce',
} as const;
