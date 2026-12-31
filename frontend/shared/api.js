// Shared PocketBase API helper (works locally and on any deployed domain)
const API_BASE = window.location.origin;

const authStore = {
  get token() {
    return localStorage.getItem("pb_token") || "";
  },
  get user() {
    try {
      return JSON.parse(localStorage.getItem("pb_user") || "null");
    } catch {
      return null;
    }
  },
  save(token, user) {
    localStorage.setItem("pb_token", token);
    localStorage.setItem("pb_user", JSON.stringify(user));
  },
  clear() {
    localStorage.removeItem("pb_token");
    localStorage.removeItem("pb_user");
  },
  isLoggedIn() {
    return Boolean(this.token && this.user);
  }
};

async function apiRequest(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (authStore.token) {
    headers["Authorization"] = `Bearer ${authStore.token}`;
  }
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(options.body);
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const msg = data?.message || `Request failed (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

const pb = {
  auth: authStore,

  async login(email, password) {
    const res = await apiRequest("/api/collections/users/auth-with-password", {
      method: "POST",
      body: { identity: email, password }
    });
    authStore.save(res.token, res.record);
    return res.record;
  },

  async register({ email, password, passwordConfirm, role = "trainer", name = "" }) {
    const record = await apiRequest("/api/collections/users/records", {
      method: "POST",
      body: { email, password, passwordConfirm, role, name }
    });
    // Auto-login after creating account
    await this.login(email, password);
    return record;
  },

  logout() {
    authStore.clear();
    window.location.href = "/index.html";
  },

  requireAuth(expectedRole = null) {
    if (!authStore.isLoggedIn()) {
      window.location.href = "/index.html";
      return null;
    }
    const user = authStore.user;
    if (expectedRole && user.role !== expectedRole) {
      window.location.href = user.role === "trainer"
        ? "/trainer/index.html"
        : "/client/index.html";
      return null;
    }
    return user;
  },

  // Apply trainer white-label branding if set
  applyBranding(user) {
    if (!user) return;
    if (user.brand_color) {
      document.documentElement.style.setProperty("--accent", user.brand_color);
    }
  },

  listRecords(collection, params = {}) {
    const qs = new URLSearchParams(params).toString();
    return apiRequest(`/api/collections/${collection}/records${qs ? `?${qs}` : ""}`);
  },

  createRecord(collection, body) {
    return apiRequest(`/api/collections/${collection}/records`, {
      method: "POST",
      body
    });
  },

  updateRecord(collection, id, body) {
    return apiRequest(`/api/collections/${collection}/records/${id}`, {
      method: "PATCH",
      body
    });
  },

  deleteRecord(collection, id) {
    return apiRequest(`/api/collections/${collection}/records/${id}`, {
      method: "DELETE"
    });
  }
};