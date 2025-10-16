import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaRegTrashCan } from "react-icons/fa6";
import {
  usePlaceOrderMutation,
  useVerifyCouponMutation,
} from "../Redux/api/productApiSlice";
import {
  useGetUserProfileQuery,
  useAddAddressMutation,
  useDeleteAddressMutation,
} from "../Redux/api/addressApiSlice";
import { IoLocationOutline } from "react-icons/io5";
import { CheckCircle, Plus } from "lucide-react";
import toast from "react-hot-toast";

import { useUpdateSpinMutation } from "../Redux/api/SpinApi";
import { useInitiateTransactionMutation } from "../Redux/api/PhonePay";
import { visualElementStore } from "framer-motion";

const CartPage = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart, //  Update product size
    updateSize,
    cartCount,
  } = useCart();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!userId) {
      toast.error("Please login to view your cart");
      navigate("/login");
    }
  }, [userId, navigate]);

  const {
    data: userProfile,
    isLoading: addrLoading,
    refetch,
  } = useGetUserProfileQuery(userId);

  const [addAddress] = useAddAddressMutation();
  const [deleteAddress] = useDeleteAddressMutation();
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [showAllAddresses, setShowAllAddresses] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [loadingAddress, setLoadingAddress] = useState(false);
  const [showPersonalInfo, setShowPersonalInfo] = useState(false);
  const formRef = useRef(null);
  const [couponCode, setCouponCode] = useState("");
  const [couponError, setCouponError] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [earnedPoints, setEarnedPoints] = useState("");
  const orderData = location.state?.orderData;
  // console.log("Order Data:", orderData);

  const [verifyCoupon, { isLoading: verifyingCoupon }] =
    useVerifyCouponMutation();
  const [placeOrder, { isLoading: placing }] = usePlaceOrderMutation();

  const [initiateTransaction] = useInitiateTransactionMutation();

  const [spinVoucher, setSpinVoucher] = useState(null);
  const [spinVoucherApplied, setSpinVoucherApplied] = useState(false);
  const [updateSpin, { isLoading, isError, error }] = useUpdateSpinMutation();

  const SPIN_DISCOUNTS = {
    "Buy 3 Get 1 Free worth 649": {
      type: "free_item",
      value: 649,
      minItems: 3,
    },

    "Free shipping": {
      type: "free_shipping",
      value: 100,
    },
    "Buy above 3000 get 200 off": {
      type: "fixed_amount",
      value: 200,
      minPurchase: 3000,
    },
    "15% off": {
      type: "percentage",
      value: 15,
    },
    "5% off": {
      type: "percentage",
      value: 5,
    },
    "win Rs.200 Voucher": {
      type: "fixed_amount",
      value: 200,
    },
    "win Rs.100 Voucher": {
      type: "fixed_amount",
      value: 100,
    },
    "Buy above 2000 get 150 off": {
      type: "fixed_amount",
      value: 150,
      minPurchase: 2000,
    },
    "Get 15% off on purchase 1500": {
      type: "percentage",
      value: 15,
      minPurchase: 1500,
    },
    "Get 10% off on purchase 1000": {
      type: "percentage",
      value: 10,
      minPurchase: 1000,
    },
    "Buy 2 Get 1 Free worth 550": {
      type: "free_item",
      value: 550,
      minItems: 2,
    },
  };

  const calculateSpinDiscount = () => {
    if (!spinVoucher || !spinVoucherApplied) return 0;

    const discountConfig = SPIN_DISCOUNTS[spinVoucher.label];
    if (!discountConfig) return 0;

    if (
      discountConfig.minPurchase !== undefined &&
      subtotal < discountConfig.minPurchase
    ) {
      return 0;
    }

    switch (discountConfig.type) {
      case "percentage":
        return Math.floor(subtotal * (discountConfig.value / 100));

      case "free_shipping":
        return spinVoucherApplied ? deliveryCharge : 0;

      case "free_item":
        const totalItems = cartItems.reduce(
          (sum, item) => sum + item.quantity,
          0
        );

        if (totalItems >= (discountConfig.minItems || 0)) {
          return discountConfig.value;
        }
        if (cartItems.length >= (discountConfig.minItems || 0)) {
          const cheapestItem = [...cartItems].sort((a, b) => {
            const priceA =
              typeof a.price === "string"
                ? parseInt(a.price.replace(/\D/g, ""))
                : a.price;
            const priceB =
              typeof b.price === "string"
                ? parseInt(b.price.replace(/\D/g, ""))
                : b.price;
            return priceA - priceB;
          })[0];
          return typeof cheapestItem.price === "string"
            ? parseInt(cheapestItem.price.replace(/\D/g, ""))
            : cheapestItem.price;
        }
        return 0;

      case "fixed_amount":
        if (discountConfig.minPurchase === undefined) {
          return discountConfig.value;
        }

        if (subtotal >= discountConfig.minPurchase) {
          return discountConfig.value;
        }
        return 0;

      default:
        return 0;
    }
  };

  useEffect(() => {
    const savedPrize = localStorage.getItem("spinPrize");
    if (savedPrize) {
      setSpinVoucher(JSON.parse(savedPrize));
    }
  }, []);

  const handleApplySpinVoucher = async () => {
    try {
      if (!spinVoucher) {
        toast.error("No voucher selected");
        return;
      }

      const discountConfig = SPIN_DISCOUNTS[spinVoucher.label.trim()];

      if (!discountConfig) {
        toast.error("Invalid voucher code");
        return;
      }

      const totalItems = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
      );

      // Check minimum items for free_item vouchers
      if (
        discountConfig.type === "free_item" &&
        totalItems < (discountConfig.minItems || 0)
      ) {
        toast.error(
          `You need at least ${discountConfig.minItems} items to apply this voucher.`
        );
        return;
      }

      // Check minimum purchase for fixed_amount or percentage
      if (
        discountConfig.minPurchase !== undefined &&
        subtotal < discountConfig.minPurchase
      ) {
        toast.error(
          `Minimum purchase of ₹${discountConfig.minPurchase} required`
        );
        return;
      }

      // Validate discount doesn't exceed cart total
      const cartTotal = cartItems.reduce(
        (sum, item) =>
          sum +
          (typeof item.price === "string"
            ? parseInt(item.price.replace(/\D/g, ""))
            : item.price) *
            item.quantity,
        0
      );

      if (
        discountConfig.type === "fixed_amount" &&
        discountConfig.value > cartTotal
      ) {
        toast.error(
          `Spin voucher discount ₹${discountConfig.value} cannot be applied. Cart total is ₹${cartTotal}`
        );
        return;
      }

      // Apply spin voucher
      await updateSpin(spinVoucher.label).unwrap();
      setSpinVoucherApplied(true);
      toast.success(`Applied: ${spinVoucher.label}`);
    } catch (err) {
      console.error("Voucher error:", err);
      toast.error("Failed to apply voucher");
    }
  };

  const [addressData, setAddressData] = useState({
    homeOrFlat: "",
    areaOrLocality: "",
    pincode: "",
    landmark: "",
    latitude: "",
    longitude: "",
  });

  useEffect(() => {
    if (userProfile?.Address?.length > 0 && !selectedAddressId) {
      setSelectedAddressId(userProfile.Address[0]._id);
    }
  }, [userProfile, selectedAddressId]);

  const subtotal = cartItems.reduce((sum, item) => {
    const price =
      typeof item.price === "string"
        ? parseInt(item.price.replace(/\D/g, ""))
        : item.price;
    return sum + price * item.quantity;
  }, 0);

  const deliveryCharge = 0; //delivarycharge
  const earnedPointsDiscount =
    parseInt(earnedPoints) > 0 &&
    parseInt(earnedPoints) <= (userProfile?.Points || 0)
      ? parseInt(earnedPoints)
      : 0;

  const spinDiscount = calculateSpinDiscount();
  const couponDiscount = appliedCoupon?.coupens_discount
    ? Math.floor((subtotal * appliedCoupon.coupens_discount) / 100)
    : 0;

  const totalBeforeDiscounts = subtotal + deliveryCharge;
  const totalDiscount = couponDiscount + earnedPointsDiscount + spinDiscount;
  const total = Math.max(0, totalBeforeDiscounts - totalDiscount);

  const handleSelectAddress = (id) => {
    setSelectedAddressId(id);
    setShowAllAddresses(false);
  };

const handleAllowLocation = async () => {
  setShowLocationPopup(false);
  setLoadingAddress(true);

  if (!navigator.geolocation) {
    toast.error("Geolocation not supported by your browser!");
    setLoadingAddress(false);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      try {
        const res = await fetch(
          `https://api.allorigins.win/raw?url=${encodeURIComponent(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          )}`
        );

        if (!res.ok) throw new Error("Failed to fetch location data");

        const data = await res.json();
        const a = data.address || {};

        const areaOrLocality =
          [a.road, a.neighbourhood, a.suburb, a.locality, a.village, a.town]
            .filter(Boolean)
            .join(", ") || "";

        const city = a.city || a.town || a.state || "";
        const pincode = a.postcode || "";

        setAddressData((prev) => ({
          ...prev,
          areaOrLocality: areaOrLocality ? `${areaOrLocality}, ${city}` : city,
          city,
          pincode,
          latitude,
          longitude,
        }));

        toast.success("Location fetched successfully!");
      } catch (error) {
        console.error("Reverse geocoding failed:", error);
        toast.error(
          "Unable to fetch your location automatically. Please enter your address manually."
        );
      } finally {
        setLoadingAddress(false);
      }
    },
    (error) => {
      console.error("Geolocation error:", error);
      toast.error(
        "We could not access your location. Please enter your address manually."
      );
      setLoadingAddress(false);
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
};


  const fetchCurrentAddress = () => {
    setShowLocationPopup(true);
  };

  const handleOpenModal = () => {
    setShowModal(true);
    fetchCurrentAddress();
  };

  const handleDenyLocation = () => {
    setShowLocationPopup(false);
  };

  const handleDeleteAddress = async (id) => {
    if (window.confirm("Delete this address?")) {
      try {
        await deleteAddress(id).unwrap();
        if (selectedAddressId === id) {
          setSelectedAddressId("");
        }
        refetch();
      } catch (err) {
        console.error(err);
        alert("Failed to delete address");
      }
    }
  };
  const handleSaveAddress = async () => {
    // ✅ Validation for required fields
    if (!addressData.pincode || !addressData.homeOrFlat) {
      toast.error("Please fill required fields");
      return;
    }

    try {
      const payload = { userId, ...addressData };
      const res = await addAddress(payload)
        .unwrap()
        .catch((err) => {
          console.error("API unwrap error:", err);
          toast.error("Failed to save address");
          return null;
        });
      if (!res) return;

      if (res?.address?._id) {
        setSelectedAddressId(res.address._id);
      } else {
        await refetch();
      }

      setShowModal(false);
      setShowAddressForm(false);
      await new Promise((r) => setTimeout(r, 100));
      toast.success("Address saved successfully");
    } catch (err) {
      console.error("Error saving address:", err);
      alert("Failed to save address");
    }
  };

  // Apply coupon
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    try {
      const response = await verifyCoupon({
        code: couponCode.trim(),
        total_amount: subtotal,
      }).unwrap();
      const matchedCoupon = response.find(
        (c) => c.coupens_code === couponCode.trim()
      );
      if (!matchedCoupon) {
        setCouponError("Coupon not found.");
        return;
      }
      if (subtotal < matchedCoupon.coupens_minimum_purchase) {
        setCouponError(
          `Minimum purchase ₹${matchedCoupon.coupens_minimum_purchase} required.`
        );
        return;
      }
      setAppliedCoupon(matchedCoupon);
      localStorage.setItem("appliedCoupon", JSON.stringify(matchedCoupon)); // Save in localStorage
      setCouponError("");
      toast.success(`${matchedCoupon.coupens_name} applied!`);
    } catch (error) {
      setCouponError("Invalid or expired coupon code.");
    }
  };

  const [orderPlaced, setOrderPlaced] = useState(false);

  // ✅ State to hold placed order info

  // const handleOrder = async () => {
  //   if (!userId) {
  //     toast.error("Please login to place an order.");
  //     navigate("/login");
  //     return;
  //   }

  //   if (!selectedAddressId) {
  //     alert("Please select an address");
  //     return;
  //   }

  //   try {
  //     const selectedAddress = userProfile?.Address?.find(
  //       (a) => a._id === selectedAddressId
  //     );

  //     if (!selectedAddress) {
  //       alert("Invalid address selected");
  //       return;
  //     }

  //     const points =
  //       parseInt(earnedPoints) > 0 &&
  //       parseInt(earnedPoints) <= (userProfile?.Points || 0)
  //         ? parseInt(earnedPoints)
  //         : 0;

  //     const orderPayload = {
  //       products: cartItems.map((it) => ({
  //         productId: it.id,
  //         Size: it.size || "M",
  //         quantity: it.quantity,
  //       })),
  //       // totalAmount: total,
  //       points: points,
  //       address: {
  //         Name: userProfile?.name || "",
  //         ...selectedAddress,
  //       },
  //     };

  //     if (appliedCoupon && appliedCoupon.coupens_code === couponCode.trim()) {
  //       orderPayload.coupen = appliedCoupon._id;
  //       orderPayload.couponCode = appliedCoupon.coupens_code;
  //     }

  //     const res = await placeOrder(orderPayload).unwrap();
  //     localStorage.setItem("OrderId", res?.data?.orderId?._id);

  //     setPlacedOrder({
  //       orderId: res?.data?._id,
  //       finalTotal: res?.data?.totalAmount,
  //       products: res?.data?.products || [],
  //     });

  //     toast.success("Order placed successfully! Please proceed with payment.");
  //     setOrderPlaced(true);
  //   } catch (err) {
  //     console.error("Order error:", err);
  //     toast.error("Order failed. Please try again.");
  //   }
  // };

  // const handlePlaceOrder = async () => {
  //   if (!userId) {
  //     toast.error("Please login to place an order.");
  //     navigate("/login");
  //     return;
  //   }

  //   if (!placedOrder) {
  //     toast.error("Please place an order first.");
  //     return;
  //   }

  //   try {
  //     console.log("🚀 Placed Order Data:", placedOrder); // Log entire placedOrder
  //     console.log("💰 Final Total to be paid:", placedOrder.finalTotal); // Log finalTotal

  //     const txnRes = await initiateTransaction({
  //       amount: placedOrder.finalTotal,
  //       orderId: placedOrder.orderId,
  //     }).unwrap();

  //     if (!txnRes?.redirectUrl) {
  //       toast.error("Redirect URL not received");
  //       return;
  //     }

  //     const orderPayload = {
  //       userId,
  //       productIds: placedOrder.products.map((p) => p.productId),
  //       items: cartItems,
  //       orderId: placedOrder.orderId,
  //       subtotal,
  //       discounts: {
  //         coupon: couponDiscount,
  //         earnedPoints: earnedPointsDiscount,
  //         spin: spinDiscount,
  //       },
  //       finalTotal: placedOrder.finalTotal,
  //       addressId: selectedAddressId,
  //     };

  //     localStorage.setItem("orderData", JSON.stringify(orderPayload));

  //     window.location.href = txnRes.redirectUrl;
  //     toast.success("Redirecting to PhonePe...");
  //   } catch (err) {
  //     console.error("Payment error:", err);
  //     toast.error("Payment failed. Please try again.");
  //   }
  // };

  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const handleCompleteOrder = async () => {
    if (loading) return;
    setLoading(true);

    try {
      // 🧍 Check user login
      if (!userId) {
        toast.error("Please login to place an order.");
        navigate("/login");
        return;
      }

      // 🏠 Check address
      if (!selectedAddressId) {
        toast.error("Please select an address.");
        return;
      }

      // ✅ Find selected address
      const selectedAddress = userProfile?.Address?.find(
        (a) => a._id === selectedAddressId
      );
      if (!selectedAddress) {
        toast.error("Invalid address selected");
        return;
      }

      // 💎 Validate reward points
      const points =
        parseInt(earnedPoints) > 0 &&
        parseInt(earnedPoints) <= (userProfile?.Points || 0)
          ? parseInt(earnedPoints)
          : 0;

      // 🧾 Prepare order payload
      const orderPayload = {
        products: cartItems.map((it) => ({
          productId: it.id,
          Size: it.size || "M",
          quantity: it.quantity,
        })),
        points,
        address: {
          Name: userProfile?.name || "",
          ...selectedAddress,
        },
      };

      // 🎟 Add coupon (if applied)
      if (appliedCoupon && appliedCoupon.coupens_code === couponCode.trim()) {
        orderPayload.coupen = appliedCoupon._id;
        orderPayload.couponCode = appliedCoupon.coupens_code;
      }

      const orderRes = await placeOrder(orderPayload).unwrap();

      const orderObj = orderRes?.data?.orderId;
      const orderId = orderObj?._id;
      if (!orderId) {
        toast.error("Order creation failed — missing order ID.");
        return;
      }

      // 💾 Save order info
      setPlacedOrder(orderObj);
      localStorage.setItem("OrderId", orderId);
      toast.success("Order created successfully!");

      // 💰 Extract amount (convert to paise for PhonePe)
      const finalAmount =
        orderRes?.data?.finalTotal ||
        orderRes?.data?.totalAmount ||
        orderObj?.totalAmount;

      const amountInPaise = finalAmount * 100; // ✅ Important conversion

      // 💳 Step 2: Initiate Payment (only amount)
      const txnRes = await initiateTransaction({
        amount: amountInPaise,
      }).unwrap();

      if (!txnRes?.redirectUrl) {
        toast.error("Payment redirect failed.");
        return;
      }

      // 🧠 Save order data for payment status page
      const orderDataForPayment = {
        userId,
        orderId,
        amount: finalAmount,
        items: cartItems,
        addressId: selectedAddressId,
      };
      localStorage.setItem("orderData", JSON.stringify(orderDataForPayment));

      toast.success("Redirecting to PhonePe...");
      window.location.href = txnRes.redirectUrl;
    } catch (err) {
      console.error("❌ Order Flow Error:", err);
      toast.error(
        err?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  // console.log("Calculated Discount:", calculateSpinDiscount());
  // console.log("Full Cart Items:", cartItems);
  // console.log("Cart Count from Context:", cartCount);

  return (
    <div className="min-h-screen pt-28 bg-white">
      {/* Banner */}
      <div className="h-40 w-full md:h-72 bg-cover bg-center bg-[url('/Rectangle.png')] mb-10">
        <div className="w-full h-full bg-black/10 flex items-center justify-center">
          <h1 className="text-3xl md:text-7xl text-white font-bold">
            Your Cart
          </h1>
        </div>
      </div>

      {/* Steps */}
      <div className="flex justify-center items-center gap-4 mb-8 text-sm">
        {["Cart", "Checkout", "Payment"].map((step, idx) => {
          const done = idx === 0 || (idx === 1 && selectedAddressId);
          return (
            <React.Fragment key={step}>
              {idx > 0 && (
                <div
                  className={`w-48 h-[2px] ${
                    done ? "bg-black" : "bg-gray-200"
                  }`}
                />
              )}
              <div className="flex flex-col items-center gap-1 px-2">
                <span
                  className={`${
                    done ? "text-black font-semibold" : "text-gray-400"
                  }`}
                >
                  {step}
                </span>
                <div
                  className={`w-4 h-4 rounded-full ${
                    done
                      ? "bg-white border-2 border-black"
                      : "bg-white border border-gray-300"
                  }`}
                />
              </div>
            </React.Fragment>
          );
        })}
      </div>

      <div className="container mx-auto px-8 lg:grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg mb-4">Your cart is empty</p>
              <Link
                to="/product"
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col md:flex-row items-center gap-4 bg-white p-4 relative cursor-pointer"
                  onClick={() => navigate(`/product-details/${item.id}`)}
                >
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-36 h-36 object-cover"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-gray-600">₹{item.price}</p>

                    <div className="mt-2 flex items-center gap-4">
                      {/* Size Selector */}
                      <select
                        value={item.size}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateSize(item.id, e.target.value)}
                        className="border border-black px-2 py-1 text-sm bg-white"
                      >
                        {["S", "M", "L", "XL", "XXL"].map((size) => (
                          <option key={size} value={size}>
                            Size: {size}
                          </option>
                        ))}
                      </select>

                      {/* Quantity Control */}
                      <div className="border border-black flex items-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateQuantity(
                              item.id,
                              item.quantity - 1,
                              item.size
                            );
                          }}
                          className="px-3 py-1"
                        >
                          −
                        </button>
                        <span className="px-4 py-1">{item.quantity}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            updateQuantity(
                              item.id,
                              item.quantity + 1,
                              item.size
                            );
                          }}
                          className="px-3 py-1"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 🗑️ Delete Icon */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromCart(item.id, item.size); // ✅ Pass size as well
                    }}
                    className="absolute mt-44 right-4 text-gray-500 text-sm hover:underline transition"
                    title="Remove from Cart"
                  >
                    X Remove
                  </button>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-red-500 text-sm mt-4 hover:underline"
              >
                Clear Cart
              </button>
            </>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-white p-6 rounded-xl border mb-8 ">
          <h2 className="text-xl font-bold mb-6 pb-2 border-b">
            Price Details
          </h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span>Price ({cartCount} Items)</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            {couponDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Coupon Discount</span>
                <span>-₹{couponDiscount.toLocaleString("en-IN")}</span>
              </div>
            )}

            {earnedPointsDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Earned Points Applied</span>
                <span>-₹{earnedPointsDiscount.toLocaleString("en-IN")}</span>
              </div>
            )}

            {spinDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Spin Voucher: {spinVoucher.label}</span>
                <span>-₹{spinDiscount.toLocaleString("en-IN")}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Delivery Charges</span>
              <span>
                {cartItems.length === 0 ? (
                  "₹0"
                ) : spinVoucher?.label === "Free shipping" &&
                  spinVoucherApplied ? (
                  <span className="text-green-600">FREE</span>
                ) : (
                  `₹${deliveryCharge.toLocaleString("en-IN")}`
                )}
              </span>
            </div>
          </div>

          <div className="flex justify-between font-bold text-lg pt-4 border-t">
            <span>Total Amount</span>
            <span>
              ₹{cartItems.length === 0 ? 0 : total.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="mt-6">
            <h2>Apply Coupon Code</h2>
            <div className="flex gap-2 mt-2">
              <input
                type="text"
                placeholder="Enter Code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 border px-4 py-2 rounded w-36"
              />
              <button
                onClick={handleApplyCoupon}
                className="bg-black text-white px-2 py-2 rounded"
                disabled={verifyingCoupon}
              >
                {verifyingCoupon ? "Verifying..." : "Apply"}
              </button>
            </div>

            {/* Error message */}
            {couponError && (
              <p className="text-red-500 text-sm">{couponError}</p>
            )}

            {/* Coupon applied message */}
            {appliedCoupon && (
              <>
                <p className="text-green-600 text-sm">
                  Coupon applied: ({appliedCoupon.coupens_discount}% OFF)
                </p>
                {/* ✅ Discount summary */}
                <p className="text-green-600 text-sm mt-1">
                  You saved ₹{couponDiscount.toLocaleString("en-IN")}
                </p>
              </>
            )}
          </div>

          <div>
            <div>
              <h2 className="mt-4">Add Earned Points</h2>
              <div className="flex gap-2 mt-2">
                <input
                  type="number"
                  placeholder={`Max: ${userProfile?.Points || 0}`}
                  value={earnedPoints}
                  onChange={(e) => {
                    const value = e.target.value;
                    setEarnedPoints(value);
                  }}
                  className="flex-1 border px-4 py-2 rounded w-36"
                />
              </div>

              {earnedPoints &&
                parseInt(earnedPoints) > (userProfile?.Points || 0) && (
                  <p className="text-red-600 text-sm mt-1">
                    You only have {userProfile?.Points} points. Please enter a
                    valid amount.
                  </p>
                )}

              {earnedPoints &&
                parseInt(earnedPoints) <= (userProfile?.Points || 0) &&
                parseInt(earnedPoints) > 0 && (
                  <p className="text-green-600 text-sm mt-1">
                    ₹{earnedPoints} discount will be applied.
                  </p>
                )}
            </div>
          </div>

          {/* {spinVoucherApplied && (
            <p className="text-green-600 text-sm mt-2">
              ✅ Spin voucher applied: {spinVoucher.label}
            </p>
          )} */}

          {spinVoucher &&
            !spinVoucherApplied &&
            (() => {
              const discountConfig = SPIN_DISCOUNTS[spinVoucher.label];
              if (!discountConfig) return null;

              const totalItems = cartItems.reduce(
                (sum, item) => sum + item.quantity,
                0
              );

              const needsMoreItems =
                discountConfig.type === "free_item" &&
                totalItems < (discountConfig.minItems || 0);

              const needsMorePurchase =
                discountConfig.minPurchase !== undefined &&
                subtotal < discountConfig.minPurchase;

              const isVoucherValid = !needsMoreItems && !needsMorePurchase;

              // Generate a friendly validation message
              let validationMessage = "";
              if (needsMoreItems) {
                const remaining = discountConfig.minItems - totalItems;
                validationMessage = `Add ${remaining} more item${
                  remaining > 1 ? "s" : ""
                } to use this voucher.`;
              } else if (needsMorePurchase) {
                const remaining = discountConfig.minPurchase - subtotal;
                validationMessage = `Add ₹${remaining.toLocaleString(
                  "en-IN"
                )} more to use this voucher.`;
              }

              return (
                <div className="mb-4 p-3 border rounded-md bg-yellow-50">
                  <p className="text-sm font-medium mb-2">
                    Spin Voucher Available:
                  </p>
                  <div className="flex items-center justify-between">
                    <span>{spinVoucher.label}</span>
                    <button
                      onClick={handleApplySpinVoucher}
                      className={`px-2 py-1 rounded text-sm ${
                        isVoucherValid
                          ? "bg-green-600 text-white"
                          : "bg-gray-400 text-gray-700 cursor-not-allowed"
                      }`}
                      disabled={!isVoucherValid}
                    >
                      Apply
                    </button>
                  </div>
                  {!isVoucherValid && (
                    <p className="text-xs text-red-600 mt-1">
                      {validationMessage}
                    </p>
                  )}
                </div>
              );
            })()}

          {spinVoucherApplied && (
            <p className="text-green-600 text-sm mb-2">
              {/* ✅ Spin voucher applied: {spinVoucher.label} (-₹
              {spinDiscount.toLocaleString("en-IN")}) */}
            </p>
          )}

          {/* Address Section + Spin Voucher + Buttons */}
          <div className="mt-6 border-t pt-4">
            <h3 className="font-bold mb-4">Delivery Address</h3>

            {addrLoading ? (
              <p className="text-sm text-gray-500 py-2">Loading addresses...</p>
            ) : userProfile?.Address?.length > 0 ? (
              <>
                {selectedAddressId && (
                  <div className="border rounded-md p-3 bg-gray-50 mb-4">
                    <div className="flex items-start gap-2 mb-2">
                      <IoLocationOutline className="text-lg mt-1 text-gray-600" />
                      <div>
                        <p className="font-medium">
                          {
                            userProfile?.Address?.find(
                              (a) => a._id === selectedAddressId
                            )?.homeOrFlat
                          }
                        </p>
                        <p className="text-sm text-gray-600">
                          {
                            userProfile?.Address?.find(
                              (a) => a._id === selectedAddressId
                            )?.areaOrLocality
                          }
                        </p>
                        <p className="text-sm text-gray-600">
                          Pincode:{" "}
                          {
                            userProfile?.Address?.find(
                              (a) => a._id === selectedAddressId
                            )?.pincode
                          }
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <button
                        onClick={() => setShowAllAddresses(!showAllAddresses)}
                        className="text-blue-600 text-sm"
                      >
                        {showAllAddresses ? "Hide Addresses" : "Change Address"}
                      </button>
                      <button
                        onClick={() => handleDeleteAddress(selectedAddressId)}
                        className="text-red-600 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )}

                {showAllAddresses && (
                  <div className="space-y-3 mb-4">
                    {userProfile.Address.map((addr) => (
                      <div
                        key={addr._id}
                        className={`border rounded-md p-3 flex justify-between items-center cursor-pointer ${
                          selectedAddressId === addr._id
                            ? "bg-green-50 border-green-500"
                            : "bg-white"
                        }`}
                        onClick={() => handleSelectAddress(addr._id)}
                      >
                        <div className="flex items-start gap-2">
                          <IoLocationOutline className="text-lg text-gray-600" />
                          <div>
                            <p className="text-sm font-medium">
                              {addr.homeOrFlat}
                            </p>
                            <p className="text-xs text-gray-500">
                              {addr.areaOrLocality}
                            </p>
                          </div>
                        </div>
                        {selectedAddressId === addr._id && (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-gray-500 mb-4">
                No addresses found. Please add an address.
              </p>
            )}

            {/* Buttons */}
            <div className="flex gap-3 mt-4">
              {/* Add Address Button */}
              <button
                onClick={handleOpenModal}
                className="flex-1 bg-black border border-black text-white rounded-full text-lg font-medium hover:bg-gray-800 flex items-center justify-center gap-2"
              >
                Add Address
              </button>

              {/* Buy Now / Pay Now Button */}
              {/* <button
                onClick={() => {
                  if (!selectedAddressId) {
                    alert("Please add address first!");
                    return;
                  }
                  orderPlaced ? handlePlaceOrder() : handleOrder();
                }}
                disabled={placing || cartItems.length === 0}
                className={`flex-1 py-3 rounded-full text-lg font-medium ${
                  placing || cartItems.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {placing
                  ? "Processing..."
                  : orderPlaced
                  ? "Pay Now"
                  : "Buy Now"}
              </button> */}

              <button
                onClick={() => {
                  if (!selectedAddressId) {
                    alert("Please add address first!");
                    return;
                  }
                  handleCompleteOrder();
                }}
                disabled={loading || cartItems.length === 0}
                className={`flex-1 py-3 rounded-full text-lg font-medium ${
                  loading || cartItems.length === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {loading ? "Processing..." : "Buy Now"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Address Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div
            className="bg-white rounded-lg w-[90%] max-w-md relative p-5 overflow-y-auto max-h-[90vh]"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <h3 className="font-bold mb-3 text-lg">Add Address</h3>

            {loadingAddress && (
              <p className="text-sm text-gray-500">Fetching location...</p>
            )}

            {[
              ["Flat / Home", "homeOrFlat"],
              ["Area / Locality", "areaOrLocality"],
              ["Pincode", "pincode"],
              ["Landmark (optional)", "landmark"],
            ].map(([label, name]) => (
              <div key={name} className="mb-3">
                <label className="block text-xs font-medium mb-1">
                  {label}
                </label>
                <input
                  name={name}
                  type={name === "pincode" ? "number" : "text"}
                  inputMode={name === "pincode" ? "numeric" : "text"}
                  pattern={name === "pincode" ? "[0-9]*" : undefined}
                  value={addressData[name] || ""}
                  onChange={(e) =>
                    setAddressData((prev) => ({
                      ...prev,
                      [name]: e.target.value,
                    }))
                  }
                  className="w-full border px-3 py-2 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            ))}

            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-md text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  // explicitly blur active input to close mobile keyboard
                  if (document.activeElement) document.activeElement.blur();
                  handleSaveAddress();
                }}
                disabled={
                  !addressData.homeOrFlat ||
                  !addressData.areaOrLocality ||
                  !/^\d{6}$/.test(addressData.pincode || "")
                }
                className={`px-4 py-2 rounded-md text-sm ${
                  !addressData.homeOrFlat ||
                  !addressData.areaOrLocality ||
                  !/^\d{6}$/.test(addressData.pincode || "")
                    ? "bg-gray-400 text-gray-200"
                    : "bg-black text-white"
                }`}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Location Permission Popup */}
      {showLocationPopup && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-5 rounded w-[90%] max-w-sm text-center">
            <h3 className="text-lg font-bold mb-3">Enable Location Access?</h3>
            <p className="text-sm text-gray-600 mb-4">
              We need your location to auto-fill your address.
            </p>
            <div className="flex justify-center gap-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded text-sm"
                onClick={handleDenyLocation}
              >
                Deny
              </button>
              <button
                className="px-4 py-2 bg-green-600 text-white rounded text-sm"
                onClick={handleAllowLocation}
              >
                Allow
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
