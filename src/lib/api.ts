const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(endpoint: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, options);

  let data = null;
  try {
    data = await res.json();
  } catch {}

  if (!res.ok) {
    throw new Error(data?.error || "Something went wrong");
  }

  return data;
}

export const api = {
  get: (url: string) => request(url),

  post: (url: string, body: any) =>
    request(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }),

  put: (url: string, body: any) =>
    request(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }),

  delete: (url: string) =>
    request(url, {
      method: "DELETE",
    }),
};
