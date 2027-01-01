import type { Href } from "expo-router";

export function getAlertDestination(
  type: unknown,
  targetId: unknown,
): Href | null {
  if (typeof targetId !== "string" || targetId.length === 0) return null;

  const route =
    type === "runs" || type === "loads" || type === "samples" ? type : null;
  if (!route) return null;

  return `/${route}/${encodeURIComponent(targetId)}` as Href;
}
