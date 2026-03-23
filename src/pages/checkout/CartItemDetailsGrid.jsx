import axios from "axios";
import DeliveryOptions from "./DeliveryOptions.jsx";
import { formatMoney } from "../../utils/money.js";

function CartItemDetailsGrid({ cartItem, deliveryOptions, loadCart }) {
  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.product.id}`);
    await loadCart();
  };
  const updateCartItem = async () => {
    await axios.put(`/api/cart-items/${cartItem.product.id}`);
    await loadCart();
  };
  return (
    <div className="cart-item-details-grid">
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            <span className="quantity-label">{cartItem.quantity}</span>
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={updateCartItem}
          >
            Update
          </span>
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
      <DeliveryOptions
        cartItem={cartItem}
        deliveryOptions={deliveryOptions}
        loadCart={loadCart}
      />
    </div>
  );
}
export default CartItemDetailsGrid;
