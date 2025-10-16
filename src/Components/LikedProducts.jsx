import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGetUserProfileQuery } from "../Redux/api/addressApiSlice";
import { useLikeOrderMutation } from "../Redux/api/productApiSlice";
import { GoHeartFill } from "react-icons/go";

const LikedProductsPage = () => {
  const userId = localStorage.getItem("userId"); // check logged-in user
  const navigate = useNavigate();

  const { data, isLoading, isError, refetch } = useGetUserProfileQuery(userId, {
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
  });

  const [likeOrder] = useLikeOrderMutation();
  const [likedProducts, setLikedProducts] = useState([]);

  // Load liked products initially and whenever data changes
  useEffect(() => {
    if (userId && data?.likedBy) {
      setLikedProducts(data.likedBy);
    } else {
      setLikedProducts([]); // clear likes if not logged in
    }
  }, [data, userId]);

  // Listen for likes/unlikes from other pages
  useEffect(() => {
    const handleLikedUpdate = () => {
      refetch().then((res) => {
        if (res.data?.likedBy) setLikedProducts(res.data.likedBy);
      });
    };

    window.addEventListener("likedUpdated", handleLikedUpdate);
    return () => window.removeEventListener("likedUpdated", handleLikedUpdate);
  }, [refetch]);

  const handleUnlike = async (productId) => {
    try {
      await likeOrder({ productId }).unwrap();
      // Update local state immediately
      setLikedProducts((prev) => prev.filter((p) => p._id !== productId));
      // Notify other components
      window.dispatchEvent(new Event("likedUpdated"));
    } catch (error) {
      console.error("Error unliking product:", error);
    }
  };

  const handleAddAndNavigate = (product) => {
    // Navigate to product page
    navigate(`/product-details/${product._id}`);
  };

  if (!userId) {
    return (
      <div className="text-center py-10">
        Please log in to see your liked products.
      </div>
    );
  }

  if (isLoading) {
    return <div className="text-center py-10">Loading liked products...</div>;
  }

  if (isError) {
    return <div className="text-center py-10 text-red-500">Failed to load liked products.</div>;
  }

  return (
    <div className="min-h-screen bg-white px-4 sm:px-6 lg:px-24 py-32">
      <h2 className="text-2xl font-semibold mb-6">Your Liked Products</h2>

      {likedProducts.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          You haven't liked any products yet.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {likedProducts.map((product) => (
            <div
              key={product._id}
              className="flex flex-col shadow-sm rounded p-2 hover:shadow-md transition-shadow"
            >
              <img
                src={product.product_images?.[0] || "/default-product-image.png"}
                alt={product.product_name}
                className="w-full h-64 sm:h-72 object-cover rounded-md mb-2 cursor-pointer"
                onClick={() => handleAddAndNavigate(product)}
              />
              <div className="flex justify-between items-start">
                <div>
                  <div
                    className="text-sm text-gray-800 line-clamp-1"
                    title={product.product_name}
                  >
                    {product.product_name}
                  </div>
                  <div className="text-sm text-gray-600">
                    Rs. {product.product_price}
                  </div>
                </div>
                <button onClick={() => handleUnlike(product._id)}>
                  <GoHeartFill className="text-red-500 text-lg mt-1 hover:text-red-400 transition-colors" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LikedProductsPage;
