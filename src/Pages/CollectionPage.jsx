import React, { useState, useEffect } from "react";
import { FaTshirt, FaTruck, FaArrowRight } from "react-icons/fa";
import { RiDiscountPercentFill } from "react-icons/ri";
import { IoMdLock } from "react-icons/io";
import { useAllProductsQuery, useLikeOrderMutation } from "../Redux/api/productApiSlice";
import { useGetUserProfileQuery } from "../Redux/api/addressApiSlice";
import men1 from "/Men 1.png";
import heartFilled from "/Heart1.svg";
import heartOutline from "/Heart2.svg";
import { Link, useNavigate } from "react-router-dom";

// Shimmer loader
const ShimmerCard = () => (
  <div className="group cursor-pointer">
    <div className="h-[330px] w-full bg-gray-200 animate-pulse rounded-md mb-2"></div>
    <div className="h-5 w-3/4 bg-gray-200 animate-pulse mb-1 rounded"></div>
    <div className="h-5 w-1/2 bg-gray-200 animate-pulse rounded"></div>
  </div>
);

const CollectionsPage = () => {
  const userId = localStorage.getItem("userId");
  const { data: response, isLoading, error } = useAllProductsQuery();
  const [likeOrder] = useLikeOrderMutation();
  const navigate = useNavigate();
  const { data: userProfile } = useGetUserProfileQuery(userId, { skip: !userId });
  const [likedProducts, setLikedProducts] = useState([]);

  useEffect(() => {
    if (userId && userProfile?.likedBy) {
      setLikedProducts(userProfile.likedBy.map((p) => p._id));
    } else {
      setLikedProducts([]);
    }
  }, [userProfile, userId]);

  const allProducts =
    response?.data?.reduce((acc, category) => {
      const products = category.product_array.map((product) => ({
        ...product,
        category: category.gender.toLowerCase(),
        categoryImage: category.product_catagory_image,
        id: product._id,
      }));
      return [...acc, ...products];
    }, []) || [];

  const latestThree = allProducts.slice(0, 4);

  const getFirstValidImage = (images) => {
    if (!images || images.length === 0) return men1;
    const validImage = images.find((img) => img && !img.includes("null"));
    return validImage || men1;
  };

  const toggleLike = async (product, e) => {
    e.stopPropagation();
    if (!userId) return;

    const alreadyLiked = likedProducts.includes(product.id);

    // ✅ Optimistic update (instant UI change)
    setLikedProducts((prev) =>
      alreadyLiked ? prev.filter((id) => id !== product.id) : [...prev, product.id]
    );

    try {
      await likeOrder({ productId: product.id }).unwrap();
      // ❌ Removed refetchProfile to avoid overwrite flicker
    } catch (err) {
      console.error("Error liking/unliking product:", err);
      // ❌ rollback if API fails
      setLikedProducts((prev) =>
        alreadyLiked ? [...prev, product.id] : prev.filter((id) => id !== product.id)
      );
    }
  };

  if (error) return <div className="text-center py-12 text-red-500">Error loading products</div>;

  return (
    <div className="font-sans overflow-x-hidden">
      <section className="bg-[#E3E4E63B] px-6 md:px-16 lg:px-24 lg:-mx-2 lg:ml-2 py-12 space-y-16">
       <div className="flex justify-end items-center mb-8">
  <Link 
    to="/product" 
    className="text-sm text-gray-500 hover:text-black flex items-center gap-1"
  >
    View All <FaArrowRight size={12} />
  </Link>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-4">
  {isLoading
    ? Array.from({ length: 4 }).map((_, index) => <ShimmerCard key={index} />)
    : latestThree.map((p) => (
        <div
          key={p.id}
          className="group cursor-pointer"
          onClick={() => navigate(`/product-details/${p.id}`)}
        >
          <div className="overflow-hidden group-hover:opacity-90 transition">
            <img
              src={getFirstValidImage(p.product_images)}
              alt={p.product_name}
              className="w-full h-[200px] sm:h-[250px] md:h-[300px] object-cover"
            />
          </div>
          <div className="mt-2 text-sm">
            <div className="flex justify-between items-center mt-2">
              <p className="text-black font-sans text-base font-medium truncate flex-1">
                {p.product_name}
              </p>
              <button
                onClick={(e) => toggleLike(p, e)}
                className="focus:outline-none flex-shrink-0 ml-2 w-6 h-6 flex items-center justify-center"
              >
                <img
                  src={likedProducts.includes(p.id) ? heartFilled : heartOutline}
                  alt={likedProducts.includes(p.id) ? "Unlike" : "Like"}
                  className="w-5 h-5"
                />
              </button>
            </div>
            <p className="text-black font-medium text-lg">Rs.{p.product_price}</p>
          </div>
        </div>
      ))}
</div>

      </section>

      {/* Features Section */}
      <section className="py-20 px-6 md:px-16 lg:px-24">
        <div className="border border-gray-300 p-6 md:p-10 bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 items-center text-left h-full">
            <div className="space-y-2">
              <FaTshirt className="w-8 h-8 text-black" />
              <h3 className="font-sans text-black font-medium">Premium Quality Fabric</h3>
              <p className="text-gray-500 text-sm">100% bio-washed cotton for long-lasting comfort and breathability.</p>
            </div>
            <div className="space-y-2">
              <FaTruck className="w-8 h-8 text-black" />
              <h3 className="font-sans text-black font-medium">Fast & Free Shipping</h3>
              <p className="text-gray-500 text-sm">Free delivery on orders above ₹499. Quick dispatch and reliable tracking.</p>
            </div>
            <div className="space-y-2">
              <RiDiscountPercentFill className="w-8 h-8 text-black" />
              <h3 className="font-sans text-black font-medium">Exciting Offers & Discounts</h3>
              <p className="text-gray-500 text-sm">Flat ₹100 off on your first order. Exclusive deals every week.</p>
            </div>
            <div className="space-y-2">
              <IoMdLock className="w-8 h-8 text-black" />
              <h3 className="font-sans text-black font-medium">Secure Payments</h3>
              <p className="text-gray-500 text-sm">Multiple payment options with end-to-end encryption for safety.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CollectionsPage;
