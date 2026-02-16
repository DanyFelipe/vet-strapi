import { env } from "@/lib/config/env";
import { ApiError } from "@/lib/errors/ApiError";

export async function fetcher(endpoint: string, options: RequestInit = {}) {
  const headers: Record<string, string> = {};

  const isFormData = options.body instanceof FormData;

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  if (options.headers) {
    Object.assign(headers, options.headers);
  }

  if (env.api.token) {
    headers["Authorization"] = `Bearer ${env.api.token}`;
  }

  const res = await fetch(`${env.api.url}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw ApiError.fromStrapiError(errorData, res.status, endpoint);
  }

  return res.status === 204 ? null : res.json();
}


