import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useVerifyPaymentQuery } from "../Redux/api/PhonePay";
import { useAddTransactionMutation } from "../Redux/api/productApiSlice";
import { useCart } from "../context/CartContext";
import { TiTick } from "react-icons/ti";
import { FaExclamation } from "react-icons/fa";
import { AiOutlineClockCircle } from "react-icons/ai";

// const PaymentStatus = () => {
//   const navigate = useNavigate();
//   const [searchParams] = useSearchParams();
//   const txnId = searchParams.get("txnId");
//   const { clearCart } = useCart();
//   const [addTransaction] = useAddTransactionMutation();
//   const transactionSent = useRef(false);

//   const { data, error, isLoading } = useVerifyPaymentQuery(txnId, {
//     skip: !txnId,
//   });

//   const orderData = JSON.parse(localStorage.getItem("orderData")) || {};
//   const orderId = localStorage.getItem("OrderId"); // ✅ safe productId

//   // ✅ Get API state
//   const apiData = data?.data || error?.data?.data || {};
//   const verifiedState = apiData?.state || (error ? "FAILED" : "PENDING");

//   // ✅ Derive UI flags
//   const isSuccess = verifiedState === "COMPLETED" || verifiedState === "SUCCESS";
//   const isPending = verifiedState === "PENDING";
//   const isFailed = verifiedState === "FAILED";

//   // ✅ Payload for Transaction API
//   const payload = {
//     userId: orderData?.userId,
//     productId: orderId, // always safe from localStorage
//     data: {
//       orderId: apiData?.orderId || txnId,
//       state: verifiedState,
//       amount: apiData?.amount || orderData?.amount || 0,
//       metaInfo: apiData?.metaInfo || {},
//       paymentDetails: apiData?.paymentDetails ?? [],
//     },
//   };

//   useEffect(() => {
//     if (transactionSent.current) return; // prevent duplicate API calls
//     if (!txnId || !orderData?.userId) return;
//     if (!data && !error) return;
//     if (!verifiedState) return;

//     console.log("📤 Ready to send transaction payload:", payload);

//     transactionSent.current = true;

//     addTransaction(payload)
//       .unwrap()
//       .then((res) => console.log("✅:", res))
//       .catch((err) => console.error("❌:", err))
//       .finally(() => {
//         console.log("🏁 Transaction process complete. Redirecting soon...");
//         setTimeout(() => {
//           if (isSuccess) {
//             // console.log("🟢 Payment success — clearing cart and redirecting...");
//             clearCart();
//             localStorage.removeItem("orderData");
//             localStorage.removeItem(`cart_${orderData.userId}`);
//             navigate("/product");
//           } else if (isPending) {
//             // console.log("🟡 Payment pending — will stay on same page until confirmed");
//           } else {
//             // console.log("🔴 Payment failed — redirecting to /cart");
//             navigate("/cart");
//           }
//         }, 3000);
//       });
//   }, [data, error, txnId, orderData?.userId, addTransaction, clearCart, navigate, verifiedState]);

//   // 🌀 Loading UI
//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gray-100">
//         <div className="bg-white p-8 rounded-lg shadow-md text-center">
//           <h2 className="text-xl font-semibold text-gray-700">
//             Verifying your payment...
//           </h2>
//         </div>
//       </div>
//     );
//   }

//   // ✅ Result UI with 3 States
//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
//       <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col items-center gap-4 w-full max-w-md">
//         {isSuccess && <TiTick className="text-green-500 text-6xl" />}
//         {isPending && <AiOutlineClockCircle className="text-yellow-500 text-6xl" />}
//         {isFailed && <FaExclamation className="text-red-500 text-6xl" />}

//         <h1 className="text-2xl font-semibold text-gray-800">
//           {isSuccess
//             ? "Payment Successful"
//             : isPending
//               ? "Payment Pending"
//               : "Payment Failed"}
//         </h1>

//         <div className="w-full mt-4 bg-gray-50 border rounded-lg p-4 text-left">
//           <p>
//             <span className="font-medium">Order ID:</span>{" "}
//             {payload.data.orderId || "N/A"}
//           </p>
//           <p>
//             <span className="font-medium">Amount:</span> ₹
//             {(payload.data.amount / 100).toFixed(2)}
//           </p>
//           <p>
//             <span className="font-medium">Status:</span> {payload.data.state}
//           </p>
//         </div>

//         <h3 className="text-gray-600 mt-2">
//           {isSuccess
//             ? "Redirecting to your orders..."
//             : isPending
//               ? "Your payment is processing, please wait..."
//               : "Redirecting back to cart..."}
//         </h3>
//       </div>
//     </div>
//   );
// };

// export default PaymentStatus;





const PaymentStatus = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const txnId = searchParams.get("txnId");
  const { clearCart } = useCart();
  const [addTransaction] = useAddTransactionMutation();
  const transactionSent = useRef(false);

  const { data, error, isLoading } = useVerifyPaymentQuery(txnId, {
    skip: !txnId,
  });

  const orderData = JSON.parse(localStorage.getItem("orderData")) || {};
  const orderId = localStorage.getItem("OrderId");

  const apiData = data?.data || error?.data?.data || {};
  const verifiedState = apiData?.state || (error ? "FAILED" : null);
  const isSuccess = verifiedState === "COMPLETED";

  const payload = {
    userId: orderData?.userId,
    productId: orderId,
    data: {
      orderId: apiData?.orderId || txnId,
      state: verifiedState,
      amount: apiData?.amount || orderData?.amount,
      metaInfo: apiData?.metaInfo || {},
      paymentDetails: apiData?.paymentDetails ?? [],
    },
  };

  useEffect(() => {
    if (transactionSent.current) return;
    if (!txnId || !orderData?.userId) return;
    if (!data && !error) return;
    if (!verifiedState) return;

    transactionSent.current = true;

    addTransaction(payload)
      .unwrap()
      .finally(() => {
        setTimeout(() => {
          if (isSuccess) {
            clearCart();
            localStorage.removeItem("orderData");
            localStorage.removeItem(`cart_${orderData.userId}`);
            navigate("/product");
          } else {
            navigate("/cart");
          }
        }, 3000);
      });
  }, [data, error, txnId, orderData?.userId, clearCart, addTransaction, navigate]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <h2 className="text-xl font-semibold text-gray-700">
            Verifying your payment...
          </h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <FaExclamation className="text-red-500 text-6xl mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-800">
            Unable to verify payment
          </h2>
          <p className="text-gray-600">
            Please contact support if the amount was deducted.
          </p>
        </div>
      </div>
    );
  }

  // ✅ Show card based on status
  const statusCard = {
    COMPLETED: {
      icon: <TiTick className="text-green-500 text-6xl" />,
      title: "Payment Successful",
      color: "text-green-600",
      message: "Redirecting to your orders...",
    },
    PENDING: {
      icon: <FaExclamation className="text-yellow-500 text-6xl" />,
      title: "Payment Pending",
      color: "text-yellow-600",
      message: "We’re processing your payment, please wait...",
    },
    FAILED: {
      icon: <FaExclamation className="text-red-500 text-6xl" />,
      title: "Payment Failed",
      color: "text-red-600",
      message: "Redirecting back to cart...",
    },
  }[verifiedState] || {
    icon: <FaExclamation className="text-gray-400 text-6xl" />,
    title: "Unknown Status",
    color: "text-gray-600",
    message: "Please check again later.",
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col items-center gap-4 w-full max-w-md">
        {statusCard.icon}
        <h1 className={`text-2xl font-semibold ${statusCard.color}`}>
          {statusCard.title}
        </h1>

        <div className="w-full mt-4 bg-gray-50 border rounded-lg p-4 text-left">
          <p>
            <span className="font-medium">Order ID:</span>{" "}
            {payload.data.orderId}
          </p>
          <p>
            <span className="font-medium">Amount:</span> ₹
            {payload.data.amount/100}
          </p>
          <p>
            <span className="font-medium">Status:</span> {payload.data.state}
          </p>
        </div>

        <h3 className="text-gray-600 mt-2">{statusCard.message}</h3>
      </div>
    </div>
  );
};

export default PaymentStatus;