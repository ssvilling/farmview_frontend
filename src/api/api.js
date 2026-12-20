const API_URL = import.meta.env.VITE_API_URL;

export async function getHealth() {
  const response = await fetch(`${API_URL}/health`);
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return await response.json();
}

export async function login(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.msg);
  }
  return data;
}

function authHeaders() {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: authHeaders(),
  });
  if (response.status === 204) return null;
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.msg);
  }
  return data;
}

export const getFarms = () => request("/farms");

export const getSections = (farmId) => request(`/farms/${farmId}/sections`);

export const getEmptyPens = (farmId, sectionId) =>
  request(`/farms/${farmId}/sections/${sectionId}/pens/empty`);

export const getSows = () => request("/sows");

export const createSow = (sow) =>
  request("/sows", { method: "POST", body: JSON.stringify(sow) });