const TOKEN_KEY = "arohaforever_admin_token";
const MY_TICKET_IDS_KEY = "arohaforever_ticket_ids";

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setAuthToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore */
  }
}

export function getMyTicketIds() {
  try {
    const raw = localStorage.getItem(MY_TICKET_IDS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function rememberTicketId(ticketId) {
  try {
    const next = Array.from(new Set([ticketId, ...getMyTicketIds()])).slice(0, 30);
    localStorage.setItem(MY_TICKET_IDS_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [ticketId];
  }
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(path, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  health: () => request("/api/health"),

  getServices: ({ category = "All", q = "" } = {}) => {
    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (q.trim()) params.set("q", q.trim());
    const qs = params.toString();
    return request(`/api/services${qs ? `?${qs}` : ""}`);
  },

  getCases: () => request("/api/cases"),

  computeEstimate: (payload) =>
    request("/api/estimate", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  createTicket: (payload, file = null) => {
    if (file) {
      const fd = new FormData();
      Object.entries(payload).forEach(([k, v]) => {
        if (v !== undefined && v !== null) fd.append(k, String(v));
      });
      fd.append("attachment", file);
      return request("/api/tickets", { method: "POST", body: fd });
    }
    return request("/api/tickets", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  listTickets: ({ status = "All", ids = [], email = "" } = {}) => {
    const params = new URLSearchParams();
    if (status && status !== "All") params.set("status", status);
    if (ids.length) params.set("ids", ids.join(","));
    if (email.trim()) params.set("email", email.trim());
    const qs = params.toString();
    return request(`/api/tickets${qs ? `?${qs}` : ""}`);
  },

  addComment: (ticketId, { text, author }) =>
    request(`/api/tickets/${encodeURIComponent(ticketId)}/comments`, {
      method: "POST",
      body: JSON.stringify({ text, author }),
    }),

  updateTicketStatus: (ticketId, status) =>
    request(`/api/tickets/${encodeURIComponent(ticketId)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),

  deleteTicket: (ticketId) =>
    request(`/api/tickets/${encodeURIComponent(ticketId)}`, {
      method: "DELETE",
    }),

  subscribeNewsletter: (email) =>
    request("/api/newsletter", {
      method: "POST",
      body: JSON.stringify({ email, source: "footer" }),
    }),

  login: (email, password) =>
    request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  me: () => request("/api/auth/me"),
};
