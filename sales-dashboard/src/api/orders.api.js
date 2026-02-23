import axios from "axios";

const API = "http://localhost:4000/api/orders";

export const fetchOrders = (params) =>
  axios.get(API, { params });

export const fetchOrderDetail = (id) =>
  axios.get(`${API}/${id}`);