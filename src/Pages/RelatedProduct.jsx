import React, { useRef } from "react";
import { TbArrowLeftDashed, TbArrowRightDashed } from "react-icons/tb";
import { useAllProductsQuery } from "../Redux/api/productApiSlice"; 
import { useNavigate } from "react-router-dom"; 

const NewArrivalsPage = () => {
  const scrollRef = useRef(null);
  const navigate = useNavigate(); 
  const { data: products, isLoading, isError } = useAllProductsQuery();
  
  // console.log("related products", products);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -150, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 150, behavior: "smooth" });
  };

  const handleShopNow = (productId) => {
    navigate(`/product-details/${productId}`); 
  };

  return (
    <div className="ml-2 py-10 font-sans">
      {/* Header with buttons */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Related Products</h2>
        <div className="flex gap-2">
          <button
            onClick={scrollLeft}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"
          >
            <TbArrowLeftDashed className="w-5 h-5" />
          </button>
          <button
            onClick={scrollRight}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"
          >
            <TbArrowRightDashed className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Product Scroll */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-scroll scroll-smooth scrollbar-hide snap-x snap-mandatory"
        >
          {isLoading ? (
            <p>Loading products...</p>
          ) : isError ? (
            <p className="text-red-500">Failed to load products.</p>
          ) : (
            [...products?.data]?.reverse()?.map((category) =>
              category.product_array?.map((product) => (
                <div
                  key={product._id}
                  className="relative group snap-start min-w-[90%] sm:min-w-[48%] lg:min-w-[32%] overflow-hidden bg-gray-100"
                >
                  <img
                    src={product?.product_images?.[0]}
                    alt={product?.product_name || "New Arrival"}
                    className="w-[600px] h-[400px] object-cover transform transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
                    <div className="absolute bottom-0 right-0 transform translate-x-10 translate-y-10 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                      <button
                        onClick={() => handleShopNow(product._id)} // ✅ correct id now
                        className="bg-black text-white px-4 py-2 text-lg font-semibold hover:bg-gray-200 hover:text-black transition"
                      >
                        Shop Now
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default NewArrivalsPage;
