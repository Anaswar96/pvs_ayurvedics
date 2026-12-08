export const ADMIN_SESSION_COOKIE = "pvs_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24; // 24 hours

export interface AdminSessionPayload {
  email: string;
  name: string;
  role: string;
  mode: "supabase" | "env";
  userId?: string;
  iat: number;
  exp: number;
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export function getSessionSecret(): string | null {
  const sessionSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (sessionSecret) return sessionSecret;

  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (serviceRole && serviceRole !== "dummy_service_role_key") return serviceRole;

  const adminPassword = process.env.ADMIN_PASSWORD?.trim();
  if (adminPassword) return adminPassword;

  return null;
}

async function importHmacKey(rawSecret: string): Promise<CryptoKey> {
  const derivedKeyMaterial = await globalThis.crypto.subtle.digest(
    "SHA-256",
    textEncoder.encode(`pvs-admin-session-v1:${rawSecret}`)
  );

  return globalThis.crypto.subtle.importKey(
    "raw",
    derivedKeyMaterial,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function sha256Equal(a: string, b: string): Promise<boolean> {
  const [hashA, hashB] = await Promise.all([
    globalThis.crypto.subtle.digest("SHA-256", textEncoder.encode(a)),
    globalThis.crypto.subtle.digest("SHA-256", textEncoder.encode(b)),
  ]);
  return constantTimeEqualBytes(new Uint8Array(hashA), new Uint8Array(hashB));
}

export async function signAdminSessionToken(
  payload: Omit<AdminSessionPayload, "iat" | "exp">,
  ttlSeconds = ADMIN_SESSION_MAX_AGE_SECONDS
): Promise<string | null> {
  const secret = getSessionSecret();
  if (!secret) return null;

  const now = Math.floor(Date.now() / 1000);
  const fullPayload: AdminSessionPayload = {
    ...payload,
    iat: now,
    exp: now + ttlSeconds,
  };

  const encodedPayload = toBase64Url(textEncoder.encode(JSON.stringify(fullPayload)));
  const key = await importHmacKey(secret);
  const signatureBuffer = await globalThis.crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(encodedPayload)
  );
  const encodedSig = toBase64Url(new Uint8Array(signatureBuffer));
  return `${encodedPayload}.${encodedSig}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined | null
): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  const secret = getSessionSecret();
  if (!secret) return null;

  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0 || dotIndex === token.length - 1) return null;

  const encodedPayload = token.slice(0, dotIndex);
  const encodedSig = token.slice(dotIndex + 1);
  const sigBytes = fromBase64Url(encodedSig);
  const payloadBytes = fromBase64Url(encodedPayload);
  if (!sigBytes || !payloadBytes) return null;

  try {
    const key = await importHmacKey(secret);
    const isValid = await globalThis.crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes.buffer as ArrayBuffer,
      textEncoder.encode(encodedPayload)
    );
    if (!isValid) return null;

    const parsed = JSON.parse(textDecoder.decode(payloadBytes)) as AdminSessionPayload;
    const now = Math.floor(Date.now() / 1000);
    if (!parsed || typeof parsed.exp !== "number" || parsed.exp <= now || !parsed.email) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function isSupabaseAuthEnvConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  return Boolean(
    url &&
      url !== "https://placeholder.supabase.co" &&
      anonKey &&
      anonKey !== "placeholder-anon-key"
  );
}

export function hasSupabaseSessionCookie(cookieNames: string[]): boolean {
  return cookieNames.some(
    (name) => name.startsWith("sb-") && name.includes("-auth-token")
  );
}

export function sanitizeAdminRedirectPath(target: string | null | undefined): string {
  if (!target || typeof target !== "string") return "/admin";
  if (!target.startsWith("/admin") || target.startsWith("//") || target === "/admin/login") {
    return "/admin";
  }
  return target;
}
