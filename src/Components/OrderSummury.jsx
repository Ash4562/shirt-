// import React, { useState } from "react";
// import toast from "react-hot-toast";
// import { useVerifyCouponMutation } from "../Redux/api/productApiSlice";
// import { useUpdateSpinMutation } from "../Redux/api/SpinApi";

// const SPIN_DISCOUNTS = {
//   "Buy 3 Get 1 Free worth 649": { type: "free_item", value: 649, minItems: 3 },
//   "Free shipping": { type: "free_shipping", value: 100 },
//   "Buy above 3000 get 200 off": { type: "fixed_amount", value: 200, minPurchase: 3000 },
//   "15% off": { type: "percentage", value: 15 },
//   "5% off": { type: "percentage", value: 5 },
//   "win Rs.200 Voucher": { type: "fixed_amount", value: 200 },
//   "win Rs.100 Voucher": { type: "fixed_amount", value: 100 },
//   "Buy above 2000 get 150 off": { type: "fixed_amount", value: 150, minPurchase: 2000 },
//   "Get 15% off on purchase 1500": { type: "percentage", value: 15, minPurchase: 1500 },
//   "Get 10% off on purchase 1000": { type: "percentage", value: 10, minPurchase: 1000 },
//   "Buy 2 Get 1 Free worth 550": { type: "free_item", value: 550, minItems: 2 },
// };

// const OrderSummary = ({
//   cartItems = [],
//   subtotal = 0,
//   cartCount = 0,
//   userProfile = {},
//   earnedPoints = 0,
//   setEarnedPoints,
//   spinVoucher,
//   spinVoucherApplied,
//   setSpinVoucherApplied,
// }) => {
//   const deliveryCharge = 100;

//   const [couponCode, setCouponCode] = useState("");
//   const [couponError, setCouponError] = useState("");
//   const [appliedCoupon, setAppliedCoupon] = useState(null);

//   const [verifyCoupon, { isLoading: verifyingCoupon }] = useVerifyCouponMutation();
//   const [updateSpin, { isLoading, isError, error }] = useUpdateSpinMutation();

//   // Earned points discount
//   const earnedPointsDiscount =
//     parseInt(earnedPoints) > 0 &&
//     parseInt(earnedPoints) <= (userProfile?.Points || 0)
//       ? parseInt(earnedPoints)
//       : 0;

//   // Coupon discount
//   const couponDiscount = appliedCoupon?.coupens_discount
//     ? Math.floor((subtotal * appliedCoupon.coupens_discount) / 100)
//     : 0;

//   // Spin voucher discount
//   const calculateSpinDiscount = () => {
//     if (!spinVoucher || !spinVoucherApplied) return 0;

//     const discountConfig = SPIN_DISCOUNTS[spinVoucher.label];
//     if (!discountConfig) return 0;

//     if (discountConfig.minPurchase && subtotal < discountConfig.minPurchase) return 0;

//     switch (discountConfig.type) {
//       case "percentage":
//         return Math.floor(subtotal * (discountConfig.value / 100));
//       case "free_shipping":
//         return spinVoucherApplied ? deliveryCharge : 0;
//       case "free_item":
//         const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
//         return totalItems >= (discountConfig.minItems || 0)
//           ? discountConfig.value
//           : 0;
//       case "fixed_amount":
//         return discountConfig.minPurchase
//           ? subtotal >= discountConfig.minPurchase
//             ? discountConfig.value
//             : 0
//           : discountConfig.value;
//       default:
//         return 0;
//     }
//   };

//   const spinDiscount = calculateSpinDiscount();
//   const totalBeforeDiscounts = subtotal + deliveryCharge;
//   const totalDiscount = couponDiscount + earnedPointsDiscount + spinDiscount;
//   const total = Math.max(0, totalBeforeDiscounts - totalDiscount);

//   // Apply coupon
//   const handleApplyCoupon = async () => {
//     if (!couponCode.trim()) {
//       setCouponError("Please enter a coupon code.");
//       return;
//     }
//     try {
//       const response = await verifyCoupon({
//         code: couponCode.trim(),
//         total_amount: subtotal,
//       }).unwrap();

//       const matchedCoupon = response.find(
//         (c) => c.coupens_code === couponCode.trim()
//       );

//       if (!matchedCoupon) {
//         setCouponError("Coupon not found.");
//         return;
//       }
//       if (subtotal < matchedCoupon.coupens_minimum_purchase) {
//         setCouponError(`Minimum purchase of ₹${matchedCoupon.coupens_minimum_purchase} required.`);
//         return;
//       }

//       setAppliedCoupon(matchedCoupon);
//       setCouponError("");
//       toast.success(`${matchedCoupon.coupens_name} applied!`);
//     } catch (err) {
//       console.error("Coupon error:", err);
//       setCouponError("Invalid or expired coupon code.");
//       toast.error("Coupon verification failed");
//     }
//   };

//   // Apply spin voucher
//   const handleApplySpinVoucher = async () => {
//     if (!spinVoucher) {
//       toast.error("No voucher selected");
//       return;
//     }

//     const discountConfig = SPIN_DISCOUNTS[spinVoucher.label.trim()];
//     if (!discountConfig) {
//       toast.error("Invalid voucher code");
//       return;
//     }

//     if (discountConfig.minPurchase && subtotal < discountConfig.minPurchase) {
//       toast.error(`Minimum purchase of ₹${discountConfig.minPurchase} required`);
//       return;
//     }

//     try {
//       await updateSpin(spinVoucher.label).unwrap();
//       setSpinVoucherApplied(true);
//       toast.success(`Applied: ${spinVoucher.label}`);
//     } catch (err) {
//       console.error("Voucher error:", err);
//       toast.error("Failed to apply voucher");
//     }
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl border">
//       <h2 className="text-xl font-bold mb-6 pb-2 border-b">Price Details</h2>

//       <div className="space-y-4 mb-6">
//         <div className="flex justify-between">
//           <span>Price ({cartCount} Items)</span>
//           <span>₹{subtotal.toLocaleString("en-IN")}</span>
//         </div>

//         {couponDiscount > 0 && (
//           <div className="flex justify-between text-green-600">
//             <span>Coupon Discount</span>
//             <span>-₹{couponDiscount.toLocaleString("en-IN")}</span>
//           </div>
//         )}

//         {earnedPointsDiscount > 0 && (
//           <div className="flex justify-between text-green-600">
//             <span>Earned Points Discount</span>
//             <span>-₹{earnedPointsDiscount.toLocaleString("en-IN")}</span>
//           </div>
//         )}

//         {spinDiscount > 0 && (
//           <div className="flex justify-between text-green-600">
//             <span>Spin Voucher: {spinVoucher.label}</span>
//             <span>-₹{spinDiscount.toLocaleString("en-IN")}</span>
//           </div>
//         )}

//         <div className="flex justify-between">
//           <span>Delivery Charges</span>
//           <span>
//             {cartItems.length === 0
//               ? "₹0"
//               : spinVoucher?.label === "Free shipping" && spinVoucherApplied
//               ? "FREE"
//               : `₹${deliveryCharge.toLocaleString("en-IN")}`}
//           </span>
//         </div>
//       </div>

//       <div className="flex justify-between font-bold text-lg pt-4 border-t">
//         <span>Total Amount</span>
//         <span>₹{total.toLocaleString("en-IN")}</span>
//       </div>

//       {/* Coupon Input */}
//       <div className="mt-6">
//         <h2>Apply Coupon Code</h2>
//         <div className="flex gap-2 mt-2">
//           <input
//             type="text"
//             placeholder="Enter Code"
//             value={couponCode}
//             onChange={(e) => setCouponCode(e.target.value)}
//             className="flex-1 border px-4 py-2 rounded w-36"
//           />
//           <button
//             onClick={handleApplyCoupon}
//             className="bg-black text-white px-2 py-2 rounded"
//             disabled={verifyingCoupon}
//           >
//             {verifyingCoupon ? "Verifying..." : "Apply"}
//           </button>
//         </div>
//         {couponError && <p className="text-red-500 text-sm">{couponError}</p>}
//         {appliedCoupon && (
//           <p className="text-green-600 text-sm">
//             Coupon applied: ({appliedCoupon.coupens_discount}% OFF)
//           </p>
//         )}
//       </div>

//       {/* Earned Points Input */}
//       <div className="mt-4">
//         <h2>Add Earned Points</h2>
//         <div className="flex gap-2 mt-2">
//           <input
//             type="number"
//             placeholder={`Max: ${userProfile?.Points || 0}`}
//             value={earnedPoints}
//             onChange={(e) => setEarnedPoints(e.target.value)}
//             className="flex-1 border px-4 py-2 rounded w-36"
//           />
//         </div>
//       </div>

//       {/* Spin Voucher */}
//       {spinVoucher && !spinVoucherApplied && (
//         <div className="mt-4 p-3 border rounded bg-yellow-50">
//           <p className="text-sm font-semibold">
//             🎉 You have a spin voucher:{" "}
//             <span className="text-green-600">{spinVoucher.label}</span>
//           </p>
//           <button
//             onClick={handleApplySpinVoucher}
//             className="mt-2 px-4 py-2 bg-green-600 text-white rounded"
//             disabled={isLoading}
//           >
//             Use Spin Voucher
//           </button>
//           {isError && (
//             <p className="text-red-500 mt-2">
//               Error applying voucher: {error?.data?.message || error.error}
//             </p>
//           )}
//         </div>
//       )}

//       {spinVoucherApplied && (
//         <p className="text-green-600 text-sm mt-2">
//           ✅ Spin voucher applied: {spinVoucher.label}
//         </p>
//       )}
//     </div>
//   );
// };

// export default OrderSummary;
