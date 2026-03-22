import axios from "axios";
import dayjs from "dayjs";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import "./TrackingPage.css";
import Header from "../components/Header.jsx";

function TrackingPage({ cart }) {
  const { orderId, productId } = useParams();

  const [order, setProducts] = useState(null);
  useEffect(() => {
    const getOrderProducts = async () => {
      const response = await axios.get(
        `/api/orders/${orderId}?expand=products`,
      );
      setProducts(response.data);
    };
    getOrderProducts();
  }, [orderId]);

  if (!order) {
    return null;
  }
  const orderProduct = order.products.find((p) => {
    return p.productId === productId;
  });

  const totalTimeRequired =
    orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;

  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  let progressPercentage = (timePassedMs / totalTimeRequired) * 100;
  if (progressPercentage >= 100) progressPercentage = 100;

  return (
    <>
      <title>Tracking</title>
      <link
        rel="icon"
        type="image/svg+xml"
        href="../../public/images/tracking-favicon.png"
      />
      <Header cart={cart} />
      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            Arriving on :
            {dayjs(orderProduct.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
          </div>

          <div className="product-info">{orderProduct.product.name}</div>

          <div className="product-info">Quantity: {orderProduct.quantity}</div>

          <img className="product-image" src={orderProduct.product.image} />

          <div className="progress-labels-container">
            <div className="progress-label">Preparing</div>
            <div className="progress-label current-status">Shipped</div>
            <div className="progress-label">Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
}
export default TrackingPage;
