import type { Profile, UserRole } from "@/types";

export const CAMPUS_SESSION_COOKIE = "campus_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export interface SessionUserPayload {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
  college_id?: string | null;
  department_id?: string | null;
  student_id?: string | null;
  year?: number | null;
  division?: string | null;
  exp: number;
}

export interface LocalRegisteredUser {
  id: string;
  email: string;
  passwordHash: string;
  salt: string;
  role: UserRole;
  profile: Partial<Profile>;
  created_at: string;
}

/**
 * Checks whether real Supabase environment credentials are configured.
 * Prevents the app from attempting network calls to placeholder/mock domains
 * that cause "Failed to fetch" errors in browser forms or middleware.
 */
export function isSupabaseConfigured(): boolean {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  const key = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();

  if (!url || !key) return false;
  if (
    url.includes("placeholder.supabase.co") ||
    url.includes("mock.supabase.co") ||
    key.includes("placeholder-anon-key") ||
    key.includes("mock-anon-key")
  ) {
    return false;
  }

  return url.startsWith("https://") || url.startsWith("http://");
}

function getSessionSecret(): string {
  return (
    process.env.CAMPUS_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "campuslens-institutional-dev-session-secret-2026"
  );
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(getSessionSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

/**
 * Creates a compact, HMAC-SHA256 signed session token safe for both Node and Edge runtimes.
 */
export async function createSignedSessionToken(
  user: Omit<SessionUserPayload, "exp">
): Promise<string> {
  const payload: SessionUserPayload = {
    ...user,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoder = new TextEncoder();
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey();
  const sigBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuffer));
  return `${payloadB64}.${sigB64}`;
}

/**
 * Verifies an HMAC-SHA256 signed session token and checks expiry.
 */
export async function verifySignedSessionToken(
  token: string | undefined | null
): Promise<SessionUserPayload | null> {
  if (!token || typeof token !== "string") return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const encoder = new TextEncoder();
    const key = await importHmacKey();
    const sigBytes = fromBase64Url(sigB64);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes.buffer as ArrayBuffer,
      encoder.encode(payloadB64)
    );
    if (!valid) return null;

    const jsonStr = new TextDecoder().decode(fromBase64Url(payloadB64));
    const parsed = JSON.parse(jsonStr) as SessionUserPayload;

    if (!parsed?.id || !parsed?.email || !parsed?.role) return null;
    if (typeof parsed.exp !== "number" || Date.now() > parsed.exp) return null;

    return parsed;
  } catch {
    return null;
  }
}

// ============================================================================
// IN-MEMORY INSTITUTIONAL USER REGISTRY (FALLBACK WHEN SUPABASE IS NOT LIVE)
// ============================================================================

const globalForAuth = globalThis as unknown as {
  __campusRegisteredUsers?: Map<string, LocalRegisteredUser>;
};

function getLocalUserStore(): Map<string, LocalRegisteredUser> {
  if (!globalForAuth.__campusRegisteredUsers) {
    globalForAuth.__campusRegisteredUsers = new Map<string, LocalRegisteredUser>();
  }
  return globalForAuth.__campusRegisteredUsers;
}

async function hashPasswordWithSalt(password: string, salt: string): Promise<string> {
  const encoder = new TextEncoder();
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(`${salt}:${password}`));
  return toBase64Url(new Uint8Array(digest));
}

export function getLocalUserByEmail(email: string): LocalRegisteredUser | undefined {
  return getLocalUserStore().get(email.trim().toLowerCase());
}

export async function registerLocalStudent(input: {
  email: string;
  password: string;
  full_name: string;
  college_id?: string | null;
  department_id?: string | null;
  student_id?: string | null;
  year?: number | null;
  division?: string | null;
}): Promise<{ user?: LocalRegisteredUser; error?: string }> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const store = getLocalUserStore();

  if (store.has(normalizedEmail)) {
    return { error: "An account with this email already exists. Try signing in." };
  }

  const salt = crypto.randomUUID();
  const passwordHash = await hashPasswordWithSalt(input.password, salt);
  const id = `stu-${crypto.randomUUID()}`;

  const profile: Partial<Profile> = {
    id,
    email: normalizedEmail,
    full_name: input.full_name,
    role: "student",
    college_id: input.college_id || undefined,
    department_id: input.department_id || null,
    student_id: input.student_id || null,
    year: input.year ?? 1,
    division: input.division || "A",
    created_at: new Date().toISOString(),
  };

  const record: LocalRegisteredUser = {
    id,
    email: normalizedEmail,
    passwordHash,
    salt,
    role: "student",
    profile,
    created_at: new Date().toISOString(),
  };

  store.set(normalizedEmail, record);
  return { user: record };
}

export async function verifyLocalStudent(
  email: string,
  password: string
): Promise<LocalRegisteredUser | null> {
  const record = getLocalUserByEmail(email);
  if (!record) return null;
  const candidateHash = await hashPasswordWithSalt(password, record.salt);
  if (candidateHash !== record.passwordHash) return null;
  return record;
}
