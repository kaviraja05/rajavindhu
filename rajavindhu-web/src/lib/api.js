export async function callRetailApi(action, params = {}, body = null) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params || {})) {
    if (v !== undefined && v !== null) qs.append(k, String(v));
  }
  const url = `/api/Retail/${action}${qs.toString() ? `?${qs.toString()}` : ''}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) {
    throw new Error(`API ${action} failed (${res.status})`);
  }
  return res.json();
}
