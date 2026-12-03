const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(/\/+$/, '');

export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });

  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    const invalidResponse = new Error(`The API returned an invalid response (${response.status}).`);
    invalidResponse.status = response.status;
    throw invalidResponse;
  }

  if (!response.ok || payload.success === false) {
    const error = new Error(payload.error?.message || `Request failed with status ${response.status}.`);
    error.status = response.status;
    throw error;
  }

  if (payload.success !== true || !Object.hasOwn(payload, 'data')) {
    throw new Error('The API returned an unexpected response.');
  }

  return payload.data;
}
