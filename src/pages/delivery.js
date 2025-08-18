import './delivery.css';
import { useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

function DeliveryPage() {
  const location = useLocation();
  const orderData = location.state?.orderData || {};
  const [deliveryTime, setDeliveryTime] = useState(1000*60*30); // 30 minutes in milliseconds

  useEffect(() => {
    const Interval = setInterval(() => {
      setDeliveryTime((prevTime) => {
        if (prevTime <= 0) {
          clearInterval(Interval);
          return 0;
        }
        return prevTime - 1000;
      });
    }, 1000);

    return () => clearInterval(Interval);
  }, []);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    return `${minutes}m ${seconds < 10 ? `0${seconds}` : seconds}s`;
  };

  return (
    <div className="delivery-page">
      <h2>Delivery Details</h2>
      <div className="order-details">
        <p>Order Summary:</p>
        <ul>
          <li>Meat: {orderData.meat || 0}</li>
          <li>Cheese: {orderData.cheese || 0}</li>
          <li>Lettuce: {orderData.lettuce || 0}</li>
          <li>Tomato: {orderData.tomato || 0}</li>
          <li>Total Price: ${orderData.totalPrice || 0}</li>
        </ul>
      </div>
      <div className="delivery-time">
        <p>Estimated Delivery Time: {formatTime(deliveryTime)}</p>
      </div>

      <button className="back-button" onClick={() => window.history.back()}>
        Back to Burger Builder
      </button>
    </div>
  );
}

export default DeliveryPage;