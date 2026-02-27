import { Match } from "@/data/mockData";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:8000";

async function httpJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status}: ${text || res.statusText}`);
  }
  return (await res.json()) as T;
}

export type Health = {
  ok: boolean;
  app: string;
  env: string;
  has_opta_key: boolean;
  has_sportradar_key: boolean;
  model_exists: boolean;
};

export async function getHealth(): Promise<Health> {
  return httpJson<Health>("/api/v1/health");
}

export async function getMatches(): Promise<Match[]> {
  const data = await httpJson<{ ok: boolean; matches: Match[] }>("/api/v1/matches");
  return data.matches;
}

export async function trainModel(payload: { model_type?: "logreg" | "gbdt"; test_size?: number }) {
  return httpJson("/api/v1/training/train", { method: "POST", body: JSON.stringify(payload) });
}

export async function predict(payload: {
  sport: string;
  league?: string;
  home: string;
  away: string;
  odds_home: number;
  odds_away: number;
  odds_draw?: number;
}) {
  return httpJson("/api/v1/predict", { method: "POST", body: JSON.stringify(payload) });
}

export async function kelly(payload: { bankroll: number; probability: number; odds: number; risk_mode?: string }) {
  return httpJson("/api/v1/bet/kelly", { method: "POST", body: JSON.stringify(payload) });
}
