import axios from 'axios';

export const BASE_URL = 'http://192.168.1.104:5000';

export const api = axios.create({ baseURL: BASE_URL, timeout: 10000 });

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
}

// Auth endpoints
export const AuthAPI = {
  login: (email, password) => api.post('/api/user/login', { email, password }),
  register: (data) => api.post('/api/user/register', data),
  logout: () => api.post('/api/user/logout'),
  getProfile: () => api.get('/api/user/profile')
};

// Product endpoints
export const ProductAPI = {
  list: (q) => api.get('/api/products', { params: q }),
  get: (id) => api.get(`/api/products/${id}`),
  create: (data) => api.post('/api/products', data),
  update: (id, data) => api.put(`/api/products/${id}`, data),
  remove: (id) => api.delete(`/api/products/${id}`),
};

// Cart/Order endpoints
export const CartAPI = {
  getCart: (buyerId) => api.get(`/api/cart/${buyerId}`),
  add: (data) => api.post('/api/cart/add', data),
  updateItem: (data) => api.put('/api/cart/item', data),
  removeItem: (orderItemId) => api.delete(`/api/cart/item/${orderItemId}`),
  checkout: (buyerId) => api.post('/api/cart/checkout', { buyerId }),
};

// Order endpoints
export const OrderAPI = {
  listMine: (buyerId) => api.get(`/api/orders?buyerId=${buyerId}`),
  updateStatus: (id, status) => api.put(`/api/orders/${id}`, { status }),
};

//  Dummy component for default export if inside routes
export default function ApiHelper() {
  return null;
}
