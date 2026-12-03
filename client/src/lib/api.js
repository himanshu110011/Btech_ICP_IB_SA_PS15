const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor({ status, code, message, details = [] }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      credentials: 'include',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError({
      status: 0,
      code: 'NETWORK_ERROR',
      message: 'Unable to reach the server. Check your connection and try again.',
    });
  }

  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError({
      status: response.status,
      code: 'SERVER_ERROR',
      message: `The server returned an invalid response (${response.status}).`,
    });
  }

  if (!response.ok || payload.success === false) {
    throw new ApiError({
      status: response.status,
      code: payload.error?.code || 'SERVER_ERROR',
      message: payload.error?.message || `Request failed with status ${response.status}.`,
      details: payload.error?.details || [],
    });
  }

  if (payload.success !== true || !Object.hasOwn(payload, 'data')) {
    throw new ApiError({
      status: response.status,
      code: 'SERVER_ERROR',
      message: 'The server returned an unexpected response.',
    });
  }

  return payload.data;
}
