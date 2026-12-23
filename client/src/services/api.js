const base = (import.meta.env.VITE_API_URL || "http://localhost:3000/api").replace(/\/$/, "");
export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("token");
  let response;
  try {
    response = await fetch(base + path, {
      ...options, headers: { ...(options.body ? {"Content-Type":"application/json"} : {}),
        ...(token ? {Authorization:"Bearer " + token} : {}), ...options.headers }
    });
  } catch { throw new Error("Could not connect to the server. Check your internet or Express backend."); }
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "Request failed (" + response.status + ")");
    error.status = response.status; throw error;
  }
  return data;
}
const send = (method, data) => ({method, ...(data !== undefined ? {body:JSON.stringify(data)} : {})});
export const api = {
  getProducts: () => apiRequest("/products"),
  getProduct: id => apiRequest("/products/" + id),
  register: data => apiRequest("/auth/register", send("POST",data)),
  login: data => apiRequest("/auth/login",send("POST",data)),
  getProfile: () => apiRequest("/auth/profile"),
  createProduct: data => apiRequest("/products",send("POST",data)),
  updateProduct: (id,data) => apiRequest("/products/"+id,send("PUT",data)),
  deleteProduct: id => apiRequest("/products/"+id,send("DELETE")),
  getFavorites: () => apiRequest("/favorites"),
  addFavorite: id => apiRequest("/favorites/"+id,send("POST")),
  removeFavorite: id => apiRequest("/favorites/"+id,send("DELETE")),
  getUsers: () => apiRequest("/admin/users")
};
