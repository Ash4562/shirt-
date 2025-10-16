import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const Orders = () => {
  const location = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    if (location.state?.orderSuccess) {
      setShowSuccess(true);
      setOrderId(location.state?.orderId || "#TS984562");
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      {showSuccess && (
        <div className="animate-fade-in">
          <div className="text-6xl mb-4">🎉</div>

          {/* Congratulations heading */}
          <h1 className="text-xl md:text-2xl font-semibold mb-2">
            Congratulations !!
          </h1>

          {/* Success message */}
          <p className="text-gray-700 text-sm md:text-base">
            🎉 <span className="font-medium">Order Placed Successfully!</span>
          </p>

          {/* Sub text with Order ID */}
          <p className="text-gray-500 text-sm md:text-base mt-1">
            Your style journey begins now.{" "}
            <span className="font-medium">Order ID: {orderId}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default Orders;
