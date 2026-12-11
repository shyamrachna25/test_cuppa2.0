/**
 * MOCK authentication — prototype only. NOT secure.
 * Accounts live in this browser's localStorage. Passwords are SHA-256 hashed
 * only so they are not stored as plain text; there is no salt, server or session
 * token. Replace with the Express /api/auth endpoints before migration.
 */
import { DEMO_USER } from '../data/constants.js';
import { createId, readJSON, removeKey, writeJSON } from '../utils/storage.js';

const USERS_KEY = 'users';
const SESSION_KEY = 'session';

async function hash(text) {
  if (typeof crypto === 'undefined' || !crypto.subtle) return `plain:${text}`;
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

function publicUser(user) {
  return { id: user.id, username: user.username, isDemo: Boolean(user.isDemo) };
}

export function getSession() {
  return readJSON(SESSION_KEY, null);
}

export async function register({ username, password }) {
  const users = readJSON(USERS_KEY, []);
  const name = username.trim();
  const taken =
    name.toLowerCase() === DEMO_USER.username ||
    users.some((u) => u.username.toLowerCase() === name.toLowerCase());
  if (taken) {
    const error = new Error('That username is already taken. Try another one.');
    error.field = 'username';
    throw error;
  }
  const user = {
    id: createId('user'),
    username: name,
    passwordHash: await hash(password),
    createdAt: new Date().toISOString(),
  };
  writeJSON(USERS_KEY, [...users, user]);
  const session = publicUser(user);
  writeJSON(SESSION_KEY, session);
  return session;
}

export async function login({ username, password }) {
  const users = readJSON(USERS_KEY, []);
  const user = users.find((u) => u.username.toLowerCase() === username.trim().toLowerCase());
  if (!user || user.passwordHash !== (await hash(password))) {
    throw new Error('That username and password don’t match an account on this device.');
  }
  const session = publicUser(user);
  writeJSON(SESSION_KEY, session);
  return session;
}

export async function loginDemo() {
  const session = { ...DEMO_USER, isDemo: true };
  writeJSON(SESSION_KEY, session);
  return session;
}

export function logout() {
  removeKey(SESSION_KEY);
}
