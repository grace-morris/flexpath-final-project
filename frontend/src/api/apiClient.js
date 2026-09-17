const BASE_URL = "/api";

/**
 * Pulls a readable message out of the JSON response
 */
export async function parseErrorMessage(response, fallback) {
  const text = await response.text();
  try {
    const body = JSON.parse(text);
    if (body && typeof body.message === "string" && body.message.length > 0) {
      return body.message;
    }
  } catch {
    // Body wasn't JSON - fall through and use the raw text/fallback below.
  }
  return text || fallback;
}

/**
 * Fetch wrapper to attach the JWT, parse JSON, and throw errors
 */
async function request(path, { method = "GET", token, body } = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401) {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("isAdmin");
  localStorage.setItem("sessionExpired", "true");
  window.location.href = "/login";
  throw new Error("Your session expired. Please log in again."); 
  //if user's token is expired, stop here, do not pass go, go directly to login
}

  if (!response.ok) {
    const message = await parseErrorMessage(response, `Request to ${path} failed with status ${response.status}`);
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }
  
  return response.json();
}

export const api = {
  get: (path, token) => request(path, { token }),
  post: (path, token, body) => request(path, { method: "POST", token, body }),
  put: (path, token, body) => request(path, { method: "PUT", token, body }),
  patch: (path, token, body) => request(path, { method: "PATCH", token, body }),
  del: (path, token) => request(path, { method: "DELETE", token }),
};
