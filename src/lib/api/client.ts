/**
 * Minimal typed client for the future portfolio backend.
 *
 * Nothing calls this yet: the site is fully static. It exists so that when the
 * backend arrives (contact form, view counts, etc.), every request goes through
 * one place with one error type and one base URL.
 *
 * The base URL comes from the PUBLIC_API_BASE_URL env var (default "/api"),
 * declared and validated in astro.config.mjs. See docs/BACKEND.md.
 */
import { PUBLIC_API_BASE_URL } from "astro:env/client";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const base = PUBLIC_API_BASE_URL.replace(/\/$/, "");
  const url = `${base}/${path.replace(/^\//, "")}`;

  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const body: unknown = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    throw new ApiError(`Request to ${path} failed with ${response.status}`, response.status, body);
  }

  return body as T;
}
