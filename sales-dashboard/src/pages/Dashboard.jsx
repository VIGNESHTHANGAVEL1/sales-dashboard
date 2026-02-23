import { useEffect, useState } from "react";
import { fetchOrders, fetchOrderDetail } from "../api/orders.api";
import Filters from "../components/Filters";
import OrdersTable from "../components/OrdersTable";
import OrderDetail from "../components/OrderDetail";
import "./Dashboard.css";


export default function Dashboard() {
  const [filters, setFilters] = useState({ page: 1, limit: 5 });
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchOrders(filters).then(res => setOrders(res.data.data));
  }, [filters]);

  const loadDetail = (id) => {
    fetchOrderDetail(id).then(res => setSelected(res.data));
  };

  return (
    <>
      <Filters filters={filters} setFilters={setFilters} />
      <OrdersTable data={orders} onSelect={loadDetail} />
      <OrderDetail order={selected} />
    </>
  );
}