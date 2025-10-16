import React, { useRef, useState, useEffect } from "react";
import { TbArrowLeftDashed, TbArrowRightDashed } from "react-icons/tb";
import { useAllProductsQuery } from "../Redux/api/productApiSlice";
import ProductModal from "../Components/ProductModal";

const ShimmerCard = () => {
  return (
    <div className="relative  group snap-start min-w-[90%] sm:min-w-[48%] lg:min-w-[32%]  overflow-hidden bg-gray-200 animate-pulse h-[400px]   "></div>
  );
};

const NewArrivalsPage = () => {
  const scrollRef = useRef(null); 
  const { data: products, isLoading, isError } = useAllProductsQuery();
  // console.log("Newproducts", products);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const [allProducts, setAllProducts] = useState([]);
  const [categoryImages, setCategoryImages] = useState([]); // Added state for category images

useEffect(() => {
  if (products?.data) {
    // Flatten all products
    const merged = products.data.flatMap(category =>
      category.product_array.map(p => ({
        ...p,
        id: p._id,
        category: category.gender,
      }))
    );

    // Reverse to show last product first
    setAllProducts(merged.reverse());

    // Extract category images
    const catImages = products.data.map(category => ({
      category: category.gender,
      image: category.product_catagory_image,
    }));
    setCategoryImages(catImages);
    // console.log("Category Images:", catImages);
  }
}, [products]);


  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -150, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 150, behavior: "smooth" });
  };

  // console.log("newallProducts", allProducts);
  return (
<div className="px-6 md:px-16 lg:px-24 ml-2  pb-16 font-sans">

      {/* Header with buttons */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">New Arrivals</h2>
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
          {isLoading && allProducts.length === 0 ? (
            Array.from({ length: 4 }).map((_, index) => (
              <ShimmerCard key={index} />
            ))
          ) : isError && allProducts.length === 0 ? (
            <p className="text-red-500">Failed to load products.</p>
          ) : (
            allProducts.map((item) => (
              <div
                key={item.id}
                className="relative group snap-start min-w-[90%] sm:min-w-[48%] lg:min-w-[32%] overflow-hidden bg-gray-100 cursor-pointer"
                onClick={() => setSelectedProductId(item.id)}
              >
                <img
                  src={item.product_images?.[0]}
                  className="w-[600px] h-[400px] object-cover transform transition-transform duration-500 group-hover:scale-110"
                />

                {/* Hover effect */}
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
                  <div className="absolute bottom-0 right-0 transform translate-x-10 translate-y-10 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProductId(item.id);
                      }}
                      className="bg-black text-white px-4 py-2 text-lg font-semibold hover:bg-gray-200 hover:text-black transition"
                    >
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Product Modal */}
      <ProductModal
        isOpen={selectedProductId}
        onClose={() => setSelectedProductId(null)}
      />
    </div>
  );
};

export default NewArrivalsPage;
