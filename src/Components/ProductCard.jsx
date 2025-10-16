import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";
import { useLikeOrderMutation } from "../Redux/api/productApiSlice";
import { useGetUserProfileQuery } from "../Redux/api/addressApiSlice";
import heartFilled from "/Heart1.svg";
import heartOutline from "/Heart2.svg";

// ✅ Shimmer placeholder for loading state
export const ProductCardShimmer = () => {
  return (
    <div className="relative bg-white w-full h-[360px] animate-pulse flex flex-col">
      <div className="w-60 h-52 bg-gray-200 rounded-md mb-4"></div>
      <div className="p-4 flex flex-col gap-2">
        <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        <div className="h-5 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  );
};

const ProductCard = ({ id, name, price, image }) => {
  const { addToCart } = useCart();
  const [likeOrder] = useLikeOrderMutation();
  const userId = localStorage.getItem("userId");

  // ✅ Fetch user profile for likes sync
  const { data: userProfile } = useGetUserProfileQuery(userId, {
    skip: !userId,
  });

  const [isLiked, setIsLiked] = useState(false);

  // ✅ Sync likes when profile changes
  useEffect(() => {
    if (userProfile?.likedBy) {
      setIsLiked(userProfile.likedBy.some((p) => p._id === id));
    }
  }, [userProfile, id]);

  // ✅ Optimistic Like Toggle (fast UI update, rollback on fail)
  const toggleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!userId) {
      toast.error("Please log in to like products");
      return;
    }

    const prevLiked = isLiked;
    setIsLiked(!isLiked); // 🔥 UI turant update hoga

    try {
      await likeOrder({ productId: id }).unwrap();
      // 🔔 Global event so liked page bhi update ho
      window.dispatchEvent(new Event("likedUpdated"));
      toast.success(`Product ${!prevLiked ? "liked" : "unliked"} successfully`);
      // ❌ Refetch hata diya — double toggle/animation avoid karne ke liye
    } catch (err) {
      console.error("Like toggle failed:", err);
      setIsLiked(prevLiked); // ❌ rollback only if API fails
      toast.error("Error toggling like");
    }
  };

  return (
    <Link to={`/product-details/${id}`} className="block">
      <div className="relative bg-white w-full h-[300px] transition cursor-pointer flex flex-col overflow-y-auto scrollbar-hide rounded-md">
        {/* Product Image */}
        <div className="w-full h-52 overflow-hidden rounded-t-md">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover"
            onError={(e) => (e.target.src = "/default-product-image.png")}
          />
        </div>

        {/* Product Info */}
        <div className="p-4 flex flex-col gap-2">
          <h2 className="text-lg font-normal truncate">{name}</h2>
          <div className="flex justify-between items-center">
            <p className="text-gray-600">Rs. {price}</p>
            <button
              onClick={toggleLike}
              className="focus:outline-none"
              aria-label={isLiked ? "Unlike product" : "Like product"}
            >
              <img
                src={isLiked ? heartFilled : heartOutline}
                alt={isLiked ? "Unlike" : "Like"}
                className="w-6 h-6"
              />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default React.memo(ProductCard);
