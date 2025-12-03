import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
});

// Add a request interceptor to include the token in headers
API.interceptors.request.use((req) => {
  if (localStorage.getItem("accessToken")) {
    req.headers.Authorization = `Bearer ${localStorage.getItem("accessToken")}`;
  }
  return req;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403)
    ) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const getProducts = (
  page = 1,
  limit = 10,
  search = "",
  category = "",
  filters = {}
) => {
  const { minPrice, maxPrice, colors, sizes, style } = filters;
  const queryParams = new URLSearchParams({
    page,
    limit,
    search,
    category,
    ...(minPrice && { minPrice }),
    ...(maxPrice && { maxPrice }),
    ...(colors && colors.length && { colors: colors.join(",") }),
    ...(sizes && sizes.length && { sizes: sizes.join(",") }),
    ...(style && { style }),
  });
  return API.get(`/products?${queryParams.toString()}`);
};
export const getProduct = (id) => API.get(`/products/${id}`);
export const createProduct = (data) => API.post("/products", data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);

export const getReviews = (productId) =>
  API.get(`/reviews/product/${productId}`);
export const createReview = (data) => API.post("/reviews", data);
export const updateReview = (id, data) => API.put(`/reviews/${id}`, data);
export const deleteReview = (id) => API.delete(`/reviews/${id}`);

export const createOrder = (data) => API.post("/orders", data);
export const getMyOrders = () => API.get("/orders/my-orders");
export const getOrder = (id) => API.get(`/orders/${id}`);

export default API;
