// Real API client for the Routing Genie FastAPI backend (see /backend).
//
// Base URL comes from VITE_API_BASE_URL (see .env.example). When not set,
// it falls back to localhost:8000 for local development.

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://routing-genie.onrender.com';
const TOKEN_KEY = 'routing-genie:token';
const USER_KEY = 'routing-genie:user';

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function setSessionStorage(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    throw new Error(
      `Couldn't reach the Routing Genie API at ${API_BASE}. Is the backend running? (${err.message})`
    );
  }

  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      detail = data.detail || detail;
    } catch {
      /* ignore parse failure */
    }
    throw new Error(detail);
  }

  if (res.status === 204) return null;
  return res.json();
}

// ---------------- Auth ----------------

export async function login(email, password) {
  const data = await request('/auth/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  });
  setSessionStorage(data.access_token, data.user);
  return data.user;
}

export async function signup(name, email, password) {
  const data = await request('/auth/signup', {
    method: 'POST',
    body: { name, email, password },
    auth: false,
  });
  setSessionStorage(data.access_token, data.user);
  return data.user;
}

export function getSession() {
  const token = getToken();
  if (!token) return null;
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

// ---------------- Home ----------------

export async function fetchHome() {
  const data = await request('/home');
  return {
    nearestArea: data.nearest_area,
    suggestedRoute: data.suggested_route,
    alerts: data.alerts.map((a) => ({
      id: a.id,
      icon: a.icon,
      title: a.title,
      lines: [a.detail, a.delay_text],
    })),
  };
}

// ---------------- Destinations / search ----------------

export async function fetchDestinations() {
  const data = await request('/destinations');
  return {
    recent: data.recent,
    popular: data.popular.map((d) => ({ id: String(d.id), name: d.name, area: d.area })),
  };
}

export async function searchDestination(query) {
  const data = await request(`/destinations/search?q=${encodeURIComponent(query)}`);
  return data.map((d) => ({ id: String(d.id), name: d.name, area: d.area }));
}

// ---------------- Routes ----------------

export async function fetchRoute(alternativeIndex = 0, destinationName = 'Central World') {
  const data = await request('/routes', {
    method: 'POST',
    body: { destination_name: destinationName, alternative_index: alternativeIndex },
  });
  return {
    id: data.id,
    from: { name: data.origin_name, detail: data.origin_detail },
    to: { name: data.destination_name, detail: data.destination_detail },
    etaMinutes: data.eta_minutes,
    trafficCountdownMinutes: data.traffic_countdown_minutes,
    label: data.label,
  };
}

export async function skipRoute(routeId) {
  return request(`/routes/${routeId}/skip`, { method: 'POST' });
}

// ---------------- Notifications ----------------

function relativeTime(sqlTimestamp) {
  if (!sqlTimestamp) return '';
  // SQL timestamps are stored as UTC "YYYY-MM-DD HH:MM:SS"; treat as UTC explicitly.
  const then = new Date(sqlTimestamp.replace(' ', 'T') + 'Z').getTime();
  const diffMs = Date.now() - then;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs > 1 ? 's' : ''} ago`;
  const days = Math.floor(hrs / 24);
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

export async function fetchNotifications() {
  const data = await request('/notifications');
  return data.map((n) => ({
    id: n.id,
    icon: n.icon,
    title: n.title,
    lines: n.detail.split(' • '),
    time: relativeTime(n.created_at),
  }));
}

export async function clearNotifications() {
  return request('/notifications', { method: 'DELETE' });
}
