import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import ProductCard from "../Components/ProductCard";
import { useAllProductsQuery, useLikeOrderMutation } from "../Redux/api/productApiSlice";
import { useLocation } from "react-router-dom";

const ShimmerCard = () => (
  <div className="animate-pulse bg-gray-200 rounded-xl shadow-md p-4">
    <div className="w-full h-40 bg-gray-300 rounded-lg mb-4"></div>
    <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
  </div>
);

const normalize = (str) => str?.toLowerCase().replace(/[^a-z0-9]/g, "") || "";

const ProductPage = () => {
  const { data: apiResponse, isLoading, error, refetch } = useAllProductsQuery();
  // console.log("data",apiResponse);
  
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(10000);
  const [likedProducts, setLikedProducts] = useState([]);
  const [likeProduct, { isLoading: isLiking }] = useLikeOrderMutation();

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search")?.toLowerCase() || "";
  const urlCategory = normalize(searchParams.get("category")) || "";

  const getFirstValidImage = (images = []) => {
    const valid = images.find((img) => img && img !== "null" && img.trim() !== "");
    return valid || "/fallback.png";
  };

  useEffect(() => {
    if (!apiResponse?.data) return;

    const normalizeCategory = (str) =>
      str?.toLowerCase().replace(/[^a-z0-9]/g, "") || "";

    const activeCategory = urlCategory || normalize(selectedCategory);

    const allProducts = apiResponse.data.flatMap((cat) =>
      cat.product_array.map((product) => ({
        id: product._id,
        name: product.product_name,
        price: product.product_price,
        image: getFirstValidImage(product.product_images),
        category: cat.product_catagory,
        type: product.product_type,
        fabric: product.product_fabric,
      }))
    );

    const filtered = allProducts.filter((product) => {
      const matchesCategory = activeCategory
        ? normalizeCategory(product.category) === activeCategory ||
          normalizeCategory(product.type) === activeCategory
        : true;

      // ✅ Handle both mobile (object) and desktop (number) price filters
      let matchesPrice = true;
      if (selectedPrice) {
        if (typeof selectedPrice === "object" && selectedPrice.min !== undefined) {
          matchesPrice =
            product.price >= selectedPrice.min &&
            product.price <= selectedPrice.max;
        } else if (typeof selectedPrice === "number") {
          matchesPrice = product.price <= selectedPrice;
        }
      }

      const matchesSearch =
        !searchQuery ||
        product.name?.toLowerCase().includes(searchQuery) ||
        product.type?.toLowerCase().includes(searchQuery) ||
        product.fabric?.toLowerCase().includes(searchQuery);

      return matchesCategory && matchesPrice && matchesSearch;
    });

    setFilteredProducts(
      filtered.map((p) => ({
        ...p,
        price: `₹${p.price?.toLocaleString("en-IN") || "0"}`,
      }))
    );
  }, [apiResponse, selectedCategory, selectedPrice, searchQuery, urlCategory]);

  const toggleLike = async (productId) => {
    try {
      await likeProduct({ productId }).unwrap();
      setLikedProducts((prev) =>
        prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
      );
      // ✅ Refetch products after like/unlike
      refetch();
    } catch (err) {
      console.error("Error liking product:", err);
    }
  };

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white p-6">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <ShimmerCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white p-6 flex items-center justify-center text-red-500">
        Error loading products: {error.message}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-2">
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        {/* Sidebar */}
        <div className="lg:w-1/4 w-full">
          <Sidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedPrice={selectedPrice}
            setSelectedPrice={setSelectedPrice}
          />
        </div>

        {/* Products Grid */}
        <div className="flex-grow pb-10">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-2">
            {currentProducts.length > 0 ? (
              currentProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                  isLiked={likedProducts.includes(product.id)}
                  toggleLike={() => toggleLike(product.id)}
                  isLiking={isLiking}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p>No products found in this category/price range</p>
              </div>
            )}
          </div>

          {/* PAGINATION */}
          <div className="flex justify-center items-center mt-10 space-x-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`w-8 h-8 flex items-center justify-center rounded-full border ${
                currentPage === 1
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-white text-black hover:bg-gray-100"
              }`}
            >
              &lt;
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 flex items-center justify-center rounded-full border ${
                  currentPage === i + 1
                    ? "bg-blue-500 text-white"
                    : "bg-white text-black hover:bg-gray-100"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`w-8 h-8 flex items-center justify-center rounded-full border ${
                currentPage === totalPages
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-white text-black hover:bg-gray-100"
              }`}
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
