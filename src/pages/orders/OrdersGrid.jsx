import OrderDetailsGrid from "./OrderDetailsGrid.jsx";
import OrderHeader from "./OrderHeader.jsx";

function OrdersGrid({ orders }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div key={order.id} className="order-container">
            <OrderHeader order={order} />
            <OrderDetailsGrid order={order} />
          </div>
        );
      })}
    </div>
  );
}
export default OrdersGrid;
