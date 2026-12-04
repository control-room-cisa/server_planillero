/**
 * Orígenes CORS permitidos (frontend).
 * Env: CORS_ORIGINS=http://localhost:5173,https://app.ejemplo.com
 */
function normalizeOrigin(origin: string): string {
  return origin.trim().replace(/^["']|["']$/g, "");
}

export function getCorsOrigins(): string[] {
  const raw = process.env.CORS_ORIGINS?.trim();
  const fromEnv = raw
    ? raw
        .split(",")
        .map(normalizeOrigin)
        .filter(Boolean)
    : [];

  if (process.env.NODE_ENV === "production") {
    if (fromEnv.length === 0) {
      throw new Error(
        "CORS_ORIGINS no está definido. Configura los orígenes del frontend en .env (separados por coma)."
      );
    }
    return fromEnv;
  }

  // Desarrollo: siempre permitir Vite en localhost/127.0.0.1 además de .env
  const defaults = ["http://localhost:5173", "http://127.0.0.1:5173"];
  return [...new Set([...defaults, ...fromEnv])];
}

export function assertCorsConfigured(): void {
  getCorsOrigins();
}
