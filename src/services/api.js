const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function onboard(payload) {
  const res = await fetch(`${BASE}/api/onboard`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Onboard failed: ${res.status} ${text}`);
  }
  return res.json();
}
