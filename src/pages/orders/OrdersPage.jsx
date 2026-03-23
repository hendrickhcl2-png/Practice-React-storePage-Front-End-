import OrdersGrid from "./OrdersGrid.jsx";
import axios from "axios";
import { useState, useEffect, Fragment } from "react";
import "./OrdersPage.css";
import Header from "../../components/Header.jsx";

function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    const getOrdersData = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };
    getOrdersData();
  }, []);

  return (
    <>
      <link
        rel="icon"
        type="image/svg+xml"
        href="../../public/images/orders-favicon.png"
      />
      <title>Orders</title>
      <Header cart={cart} />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrdersGrid orders={orders} loadCart={loadCart} />
      </div>
    </>
  );
}
export default OrdersPage;
