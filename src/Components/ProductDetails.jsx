import React, { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import { useCart } from "../context/CartContext";
import { useParams, useNavigate } from "react-router-dom";
import {
  usePlaceOrderMutation,
  useGetProductByIdQuery,
} from "../Redux/api/productApiSlice";
import { toast } from "react-toastify";
import RelatedProduct from "../Pages/RelatedProduct";
import mainTshirt from "/Men 1.png";

// Shimmer Skeleton for ProductDetails
const ProductDetailsShimmer = () => (
  <div className="px-4 sm:px-6 lg:px-24 py-12 mt-20 animate-pulse">
    <div className="flex flex-col lg:flex-row gap-10">
      <div className="w-full lg:w-1/2 flex flex-col lg:flex-row gap-6">
        <div className="w-96 h-96 bg-gray-200 rounded-lg shadow-md"></div>
        <div className="flex flex-row lg:flex-col gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="w-24 h-24 min-w-[6rem] bg-gray-200 rounded cursor-pointer"
            ></div>
          ))}
        </div>
      </div>
      <div className="w-full lg:w-1/2 space-y-6">
        <div className="h-8 w-3/4 bg-gray-200 rounded"></div>
        <div className="h-5 w-1/2 bg-gray-200 rounded"></div>
        <div className="flex items-center gap-2">
          <div className="h-8 w-28 bg-gray-200 rounded"></div>
          <div className="h-8 w-28 bg-gray-200 rounded"></div>
          <div className="h-9 w-28 bg-gray-200 rounded"></div>
        </div>
        <div className="h-6 w-20 bg-gray-200 rounded"></div>
        <div className="flex gap-4">
          <div className="h-10 w-32 bg-gray-200 rounded-full"></div>
          <div className="h-10 w-32 bg-gray-200 rounded-full"></div>
        </div>
        <div className="h-32 w-full bg-gray-200 rounded"></div>
      </div>
    </div>
  </div>
);

const ProductDetails = () => {
  const { id } = useParams();
  const { data: product, isLoading } = useGetProductByIdQuery(id);
  const productData = product?.data;

  const [placeOrder] = usePlaceOrderMutation();
  const navigate = useNavigate();
  const { cartItems, addToCart, updateQuantity } = useCart();

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(mainTshirt);

  useEffect(() => {
    if (productData?.product_images?.length > 0) {
      const validImage = productData.product_images.find(
        (img) => img && !img.includes("null")
      );
      setMainImage(validImage || mainTshirt);
    } else {
      setMainImage(mainTshirt);
    }
  }, [productData]);

  const isInCart = cartItems.some(
    (item) => item.id === productData?._id && item.size === selectedSize
  );

  // Add to Cart
  const handleAddToCart = () => {
    const storedUserId = localStorage.getItem("userId");

    if (!storedUserId) {
      toast.info("Please login to add to cart!");
      navigate("/login");
      return;
    }

    if (!productData) return;

    const cartItem = {
      id: productData._id,
      name: productData.product_name,
      price: productData.product_price,
      image: mainImage,
      quantity,
      size: selectedSize,
    };

    addToCart(cartItem);
    toast.success("Product added to cart!");
  };

  const handleBuyNow = () => {
    const storedUserId = localStorage.getItem("userId");
    if (!storedUserId) {
      toast.info("Please login before buying!");
      navigate("/login");
      return;
    }

    if (!productData) return;

    const cartItem = {
      id: productData._id,
      name: productData.product_name,
      price: productData.product_price,
      image: mainImage,
      quantity,
      size: selectedSize,
    };

    if (!isInCart) addToCart(cartItem);

    toast.success("Product added to cart! Proceed to checkout.");
    navigate("/cart");
  };

  // ✅ Live Quantity Update
  const handleQuantity = (type) => {
    if (!productData) return;

    const cartItem = cartItems.find(
      (item) => item.id === productData._id && item.size === selectedSize
    );

    if (type === "inc") {
      setQuantity((prev) => prev + 1);
      if (cartItem) updateQuantity(productData._id, cartItem.quantity + 1, selectedSize);
    } else if (type === "dec" && quantity > 1) {
      setQuantity((prev) => prev - 1);
      if (cartItem) updateQuantity(productData._id, cartItem.quantity - 1, selectedSize);
    }
  };

  if (isLoading) return <ProductDetailsShimmer />;

  return (
    <div>
      <Navbar />
      <section className="px-4 sm:px-6 lg:px-24 py-12 mt-20">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Section */}
          <div className="w-full lg:w-1/2 flex flex-col lg:flex-row gap-6">
            <div>
              {mainImage && (
                <img
                  src={mainImage}
                  alt={productData?.product_name || "Product"}
                  className="w-96 h-96 rounded-lg shadow-md object-cover"
                />
              )}
            </div>
            <div className="flex flex-row lg:flex-col gap-4">
              {productData?.product_images?.map((img, idx) => (
                <div
                  key={idx}
                  className="w-24 h-24 min-w-[6rem] border-gray-300 overflow-hidden cursor-pointer hover:scale-105 transition"
                  onClick={() => setMainImage(img)}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Section */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h2 className="text-2xl md:text-2xl font-semibold text-gray-900 font-albertsans">
              {productData?.product_name}
            </h2>
            <p className="text-gray-500 text-sm">{productData?.product_type}</p>

            <div className="flex items-center gap-2">
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-500 w-28"
              >
                <option disabled>Size</option>
                <option>S</option>
                <option>M</option>
                <option>L</option>
                <option>XL</option>
              </select>

              <div className="border border-gray-300 flex items-center justify-between px-2 w-28 h-9">
                <span className="text-sm text-gray-500">Qty</span>
                <button
                  onClick={() => handleQuantity("dec")}
                  className="text-sm font-semibold px-1"
                >
                  -
                </button>
                <span className="text-sm">{quantity}</span>
                <button
                  onClick={() => handleQuantity("inc")}
                  className="text-sm font-semibold px-1"
                >
                  +
                </button>
              </div>
            </div>

            <p className="text-xl font-bold text-gray-900">
              ₹{productData?.product_price}
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  if (isInCart) navigate("/cart");
                  else handleAddToCart();
                }}
                className={`px-6 py-2 rounded-full transition ${
                  isInCart
                    ? "bg-black text-white hover:bg-gray-800"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                {isInCart ? "Go to Cart" : "Add To Cart"}
              </button>

              <button
                onClick={handleBuyNow}
                className="bg-gray-200 text-black px-6 py-2 rounded-full hover:bg-gray-300 transition"
              >
                Buy Now
              </button>
            </div>

            <div className="text-gray-600 text-sm leading-relaxed">
              <h1 className="text-black text-2xl font-semibold font-albertsans">
                Description
              </h1>
              {productData?.product_description || "No description available."}
            </div>
          </div>
        </div>
      </section>

      <div className="px-4 md:px-10 lg:px-36 py-16">
        <RelatedProduct />
      </div>
    </div>
  );
};

export default ProductDetails;
