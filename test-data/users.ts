import { env } from '../config/env';

export const STANDARD_USER = {
  username: env.username,
  password: env.password,
} as const;

/** Demo account the store always rejects (shares the demo password) */
export const LOCKED_OUT_USER = {
  username: 'locked_out_user',
  password: env.password,
} as const;
