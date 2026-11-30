import type { BrowserContextOptions } from '@playwright/test';

type StorageState = Exclude<BrowserContextOptions['storageState'], string | undefined>;

const SESSION_COOKIE = 'session-username';
const CART_STORAGE_KEY = 'cart-contents';

interface StoreState {
  baseURL: string;
  sessionUser: string | null;
  cartItemIds: readonly number[];
}

/**
 * Builds the browser state the store would have after logging in and filling the cart.
 * The store has no backend API: it keeps the session in a cookie and the cart in localStorage.
 */
export function buildStorageState({ baseURL, sessionUser, cartItemIds }: StoreState): StorageState {
  const { hostname, origin } = new URL(baseURL);

  const sessionCookie = sessionUser && {
    name: SESSION_COOKIE,
    value: sessionUser,
    domain: hostname,
    path: '/',
    expires: -1,
    httpOnly: false,
    secure: false,
    sameSite: 'Lax' as const,
  };

  const cart = { name: CART_STORAGE_KEY, value: JSON.stringify(cartItemIds) };

  return {
    cookies: sessionCookie ? [sessionCookie] : [],
    origins: cartItemIds.length ? [{ origin, localStorage: [cart] }] : [],
  };
}
