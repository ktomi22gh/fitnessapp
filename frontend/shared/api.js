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

  async register({ email, password, passwordConfirm, role = "trainer", name = "", inviteCode = "" }) {
    let ownerId = "";
    let inviteRecord = null;

    if (role === "client") {
      const cleanCode = inviteCode.trim();
      if (!/^\d{6}$/.test(cleanCode)) {
        throw new Error("Please enter a valid 6-digit invite code from your trainer.");
      }

      const found = await apiRequest(
        `/api/collections/client_invites/records?filter=${encodeURIComponent(`code = "${cleanCode}" && used = false`)}`
      );
      if (!found.items || !found.items.length) {
        throw new Error("Invalid or already used invite code.");
      }
      inviteRecord = found.items[0];
      ownerId = inviteRecord.trainer;
    }

    const payload = { email, password, passwordConfirm, role, name };
    if (ownerId) payload.owner = ownerId;

    const record = await apiRequest("/api/collections/users/records", {
      method: "POST",
      body: payload
    });

    // Auto-login after creating account
    await this.login(email, password);

    // Mark the 6-digit invite code as used
    if (inviteRecord) {
      await apiRequest(`/api/collections/client_invites/records/${inviteRecord.id}`, {
        method: "PATCH",
        body: { used: true, used_by: record.id }
      });
    }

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