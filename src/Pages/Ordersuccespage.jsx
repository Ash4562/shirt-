import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useAddTransactionMutation } from "../Redux/api/productApiSlice"; 

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [orderData, setOrderData] = useState(null);

  const [addTransaction, { isLoading }] = useAddTransactionMutation(); 

  useEffect(() => {
    if (!orderId) {
      toast.error("No order ID found!");
      return;
    }

    const fetchOrder = async () => {
      try {
        const res = await fetch(`https://yourbackend.com/api/orders/${orderId}`);
        const data = await res.json();
        setOrderData(data);


        await addTransaction({
          userId: data.userId,
          productId: data.items[0]?.id, 
          data: {
            orderId: data._id,
            state: "COMPLETED",
            amount: data.totalAmount * 100, 
            paymentDetails: [
              {
                paymentMode: "CARD",
                transactionId: `TXN_${Date.now()}`,
                timestamp: Date.now(),
                amount: data.totalAmount * 100,
                state: "COMPLETED",
              },
            ],
          },
        }).unwrap();

        toast.success("Transaction recorded successfully");
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch order or send transaction");
      }
    };

    fetchOrder();
  }, [orderId, addTransaction]);

  if (!orderData) return <p>Loading order details...</p>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        Order Placed Successfully!
      </h1>
      <p>Order ID: {orderData._id}</p>
      <p>Total: ₹{orderData.totalAmount}</p>
      <ul>
        {orderData.items.map((item) => (
          <li key={item.id}>{item.name} x {item.quantity}</li>
        ))}
      </ul>
      <p>Delivery Address: {orderData.address.areaOrLocality}</p>
    </div>
  );
};

export default OrderSuccess;
