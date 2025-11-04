const API = {
  token: null,
  setToken(t) { this.token = t },

  async get(url) {
    const r = await fetch(url, { headers: this.headers() });
    return r.json();
  },
  async post(url, body) {
    const r = await fetch(url, {
      method: 'POST',
      headers: this.headers(true),
      body: JSON.stringify(body)
    });
    return r.json();
  },
  async put(url, body) {
    const r = await fetch(url, {
      method: 'PUT',
      headers: this.headers(true),
      body: JSON.stringify(body)
    });
    return r.json();
  },
  async del(url) {
    const r = await fetch(url, { method: 'DELETE', headers: this.headers() });
    return r.json();
  },
  headers(json=false) {
    const h = {};
    if (json) h['Content-Type'] = 'application/json';
    if (this.token) h['Authorization'] = `Bearer ${this.token}`;
    return h;
  }
};

export default API;
