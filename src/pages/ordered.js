import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ordered.css'; // Importing CSS for styling

function Ordered() {
  const navigate = useNavigate();
  const location = useLocation();
  const orderData = location.state?.orderData;

  return (
    <div className="ordered-page">
      <h2>Your Order has been placed!</h2>
      <div className="order-details">
        <p>Order Details:</p>
        <ul>
          <li>Meat: {orderData?.meat || 0}</li>
          <li>Cheese: {orderData?.cheese || 0}</li>
          <li>Lettuce: {orderData?.lettuce || 0}</li>
          <li>Tomato: {orderData?.tomato || 0}</li>
          <li>Total Price: ${orderData?.totalPrice || 0}</li>
        </ul>
      </div>
      <button onClick={() => navigate('/')}>Back to Builder</button>

      <button onClick={() => navigate('/delivery', { state: { orderData } })}>
        Proceed to Delivery
      </button>
    </div>
  );
}

export default Ordered;