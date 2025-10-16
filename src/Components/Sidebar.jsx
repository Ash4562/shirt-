import React, { useState } from "react";
import { useAllProductsQuery } from "../Redux/api/productApiSlice";
import { ChevronDown, ChevronUp } from "lucide-react";

const priceRanges = [
  { label: "Rs. 299 and Below", min: 0, max: 299 },
  { label: "Rs. 300 - Rs. 499", min: 300, max: 499 },
  { label: "Rs. 500 - Rs. 699", min: 500, max: 699 },
  { label: "Rs. 700 - Rs. 999", min: 700, max: 999 },
  { label: "Rs. 1000 and Above", min: 1000, max: Infinity },
];

const Sidebar = ({
  selectedCategory,
  setSelectedCategory,
  selectedPrice,
  setSelectedPrice,
}) => {
  const { data, isLoading, isError } = useAllProductsQuery();

  // ✅ Unique categories only
  const categories = [
    ...new Set(
      data?.data
        ?.filter((item) => item.product_array?.length > 0)
        .map((item) => item.product_catagory) || []
    ),
  ];

  const [openDropdown, setOpenDropdown] = useState(null);
  const [tempPrice, setTempPrice] = useState(null); 

  const toggleDropdown = (name) =>
    setOpenDropdown((prev) => (prev === name ? null : name));

const applyPriceFilter = () => {
  if (tempPrice) {
    setSelectedPrice(tempPrice.max); 
  }
  setOpenDropdown(null);
};


  const clearPriceFilter = () => {
    setTempPrice(null);
    setSelectedPrice(null);
  };

  //  Helper for showing price safely
  const formatPrice = (price) => {
    if (!price) return "0";
    if (typeof price === "object") return price.label;
    return price;
  };

  return (
    <>
      {/* MOBILE SIDEBAR */}
      <div className="bg-black md:hidden sticky top-0 text-white px-2 py-3 flex w-full gap-2 items-center justify-center z-10">
        {/* Categories */}
        <div className="relative w-full max-w-[150px]">
          <button
            onClick={() => toggleDropdown("categories")}
            className="flex justify-between items-center text-sm font-semibold bg-white text-black px-4 py-2 w-full rounded"
          >
            Categories{" "}
            {openDropdown === "categories" ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </button>
          {openDropdown === "categories" && (
            <ul className="absolute mt-1 w-full bg-white text-black shadow-md z-50 rounded max-h-60 overflow-y-auto text-sm">
              {categories.map((category, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      setSelectedCategory(category);
                      setOpenDropdown(null);
                    }}
                    className={`block w-full text-left px-3 py-2 hover:bg-gray-100 ${
                      selectedCategory === category
                        ? "text-blue-600 font-semibold"
                        : ""
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Price Filter (MOBILE ONLY) */}
        <div className="relative w-full max-w-[150px]">
          <button
            onClick={() => toggleDropdown("price")}
            className="flex justify-between items-center text-sm font-semibold bg-white text-black px-4 py-2 w-full rounded"
          >
            Price{" "}
            {openDropdown === "price" ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} />
            )}
          </button>
          {openDropdown === "price" && (
            <div className="absolute mt-1  bg-white text-black shadow-md z-50 rounded p-3 space-y-2 w-44">
              {/* Price Options */}
              {priceRanges.map((range, i) => (
                <label
                  key={i}
                  className="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    name="price"
                    checked={tempPrice?.label === range.label}
                    onChange={() => setTempPrice(range)}
                  />
                  {range.label}
                </label>
              ))}

              {/* Buttons */}
              <div className="flex gap-2 mt-3">
                <button
                  onClick={clearPriceFilter}
                  className="flex-1 bg-gray-200 text-black py-1 rounded"
                >
                  Clear
                </button>
                <button
                  onClick={applyPriceFilter}
                  className="flex-1 bg-blue-600 text-white py-1 rounded"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP SIDEBAR */}
      <div className="hidden md:block bg-black text-white w-full h-full md:w-64 p-6 font-sans space-y-8">
        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold mb-4">CATEGORIES</h3>
          {isLoading && <p className="text-gray-400 text-sm">Loading...</p>}
          {isError && (
            <p className="text-red-400 text-sm">Error loading categories</p>
          )}
          {!isLoading && !isError && (
            <ul className="space-y-2 text-sm">
              {categories.map((category, i) => (
                <li key={i}>
                  <button
                    onClick={() => setSelectedCategory(category)}
                    className={`text-left w-full hover:text-blue-400 ${
                      selectedCategory === category
                        ? "text-blue-400 underline"
                        : "text-gray-400"
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Price Filter (SLIDER) */}
        <div>
          <p className="text-sm mb-2 text-white">Price</p>
          <input
            type="range"
            min="0"
            max="10000"
            value={typeof selectedPrice === "number" ? selectedPrice : 0}
            onChange={(e) => setSelectedPrice(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-400 mt-1">
            <span>0</span>
            <span>{formatPrice(selectedPrice)}</span>
            <span>10000</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
