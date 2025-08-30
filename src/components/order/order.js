import React from "react";
import "./order.css"; // Importing CSS for styling
function Order(props) {
  const { meat, cheese, lettuce, tomato } = props;

  return (
    <div className="order-summary">
      <h2>Order Summary</h2>
      <ul>
        <li>Meat: {meat}</li>
        <li>Cheese: {cheese}</li>
        <li>Lettuce: {lettuce}</li>
        <li>Tomato: {tomato}</li>
      </ul>
      <p>Total Price: ${props.calculatePrice()}</p>
      <button className="confirm-order-button">Confirm Order</button>
    </div>
  );
}
export default Order;