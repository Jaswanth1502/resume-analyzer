import { Analysis } from "../types";

export async function getHistory(): Promise<Analysis[]> {
  const response = await fetch("/api/history");
  if (!response.ok) throw new Error("Failed to fetch history");
  return response.json();
}

export async function saveAnalysis(analysis: Analysis): Promise<{ id: number }> {
  const response = await fetch("/api/history", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(analysis),
  });
  if (!response.ok) throw new Error("Failed to save analysis");
  return response.json();
}
