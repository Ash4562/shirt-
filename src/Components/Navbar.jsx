import React, { useEffect, useRef, useState } from "react";
import { data, Link, useLocation, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Home, Menu, X } from "lucide-react";
import logo from "/Logo.png";
import ContactModal from "../Components/ContactUs";
import { useCart } from "../context/CartContext";
import { IoWalletOutline } from "react-icons/io5";
import { useGetUserProfileQuery } from "../Redux/api/addressApiSlice";
import { useAllProductsQuery } from "../Redux/api/productApiSlice";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const { data: userData, isLoading } = useGetUserProfileQuery();

  const [searchTerm, setSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);
  const { data: allProducts, isLoading: isProductsLoading } =
    useAllProductsQuery();
  console.log("prodyct", allProducts);

  const { userId } = useCart(); 
  const searchRef = useRef(null);


  const highlightText = (text, highlight) => {
    if (!text) return null;
    const regex = new RegExp(`(${highlight})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, index) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={index} className="bg-yellow-200 font-semibold">
          {part}
        </span>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []); 


  // Add this useEffect somewhere near your other useEffects

useEffect(() => {
  const handleClickOutside = (event) => {
    if (searchRef.current && !searchRef.current.contains(event.target)) {
      setShowResults(false);        // Close desktop dropdown
      setShowMobileSearch(false);   // Close mobile search
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);


  const location = useLocation();
  const currentCategory = location.pathname.startsWith("/product/")
    ? location.pathname.split("/")[2]
    : "";

  const handleProductClick = () => {
    if (searchTerm.trim()) {
      navigate(
        currentCategory
          ? `/product/${currentCategory}?search=${encodeURIComponent(
              searchTerm
            )}`
          : `/product?search=${encodeURIComponent(searchTerm)}`
      );
      setSearchTerm("");
      setShowResults(false);
    }
  };

  // Flatten all products from all categories
  const flattenedProducts =
    allProducts?.data?.reduce((acc, category) => {
      if (category?.product_array) {
        const products = category.product_array.map((p) => ({
          ...p,
          categoryName: category.product_catagory,
        }));
        return [...acc, ...products];
      }
      return acc;
    }, []) || [];

  // Flipkart-style search: match all words in product name, category/type only if explicitly searched
  const filteredProducts = searchTerm
    ? flattenedProducts.filter((product) => {
        const searchWords = searchTerm.toLowerCase().trim().split(" ");
        const productName = product.product_name?.toLowerCase() || "";

        // All words must exist in product name
        const matchesAllWords = searchWords.every((word) =>
          productName.includes(word)
        );

        // Show category/type only if explicitly typed
        const matchesCategoryOrType =
          searchWords.some((word) =>
            product.product_catagory?.toLowerCase().includes(word)
          ) ||
          searchWords.some((word) =>
            product.product_type?.toLowerCase().includes(word)
          );

        return matchesAllWords || matchesCategoryOrType;
      })
    : [];

  const menuLinks = (
    <div className="flex flex-col space-y-3">
      <Link
        to="/"
        className="hover:text-black flex items-center gap-1"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <Home className="w-4 h-4" />
        Home
      </Link>
      <Link
        to="/about"
        className="hover:text-black"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        About
      </Link>
      <Link
        to="/product"
        className="hover:text-black"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        Products
      </Link>
      <Link
        to="/spin"
        className="hover:text-black"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        Rewards
      </Link>

      <button
        onClick={() => {
          setIsContactOpen(true);
          setIsMobileMenuOpen(false);
        }}
        className="hover:text-black text-left"
      >
        Contact Us
      </button>
    </div>
  );

  return (
    <>
      <header
        className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        {/* Desktop Navbar */}
        <div className="hidden md:flex justify-between items-center px-10 lg:px-20 py-0 bg-white">
          <nav className="flex items-center space-x-8 text-sm text-gray-700 font-medium">
            <Link to="/" className="hover:text-black flex items-center gap-1">
              <img
                src={logo}
                alt="Logo"
                className="h-24 object-contain cursor-pointer"
              />
            </Link>
            <Link to="/about" className="hover:text-black">
              About
            </Link>
            <Link to="/product" className="hover:text-black">
              Products
            </Link>
            <button
              onClick={() => setIsContactOpen(true)}
              className="hover:text-black"
            >
              Contact Us
            </button>
            <Link
              to="/spin"
              className="hover:text-black"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Rewards
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex space-x-6 text-gray-700 rounded-xl py-3 relative">
         <div className="relative" ref={searchRef}>
  <Search
    className="w-5 h-5 hover:text-black cursor-pointer"
    onClick={() => setShowResults((prev) => !prev)}
  />
  {showResults && (
    <div className="absolute -top-6 left-[-270px] p-4 w-64 z-50  rounded-md">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleProductClick();
            setShowMobileSearch(false);
            setIsMobileMenuOpen(false);
          }
        }}
        placeholder="Search products..."
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none "
      />

      {searchTerm && (
        <div className="mt-2 max-h-60 overflow-y-auto bg-white">
          {isProductsLoading ? (
            <p className="text-sm text-gray-500">Loading...</p>
          ) : filteredProducts?.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product._id}
                onClick={handleProductClick}
                className="cursor-pointer px-2 py-1 hover:bg-gray-100 rounded text-sm"
              >
                <p>{highlightText(product.product_name, searchTerm)}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">No results found.</p>
          )}
        </div>
      )}
    </div>
  )}
</div>


            <Link to="/cart" className="relative">
              <ShoppingCart className="w-5 h-5 hover:text-black cursor-pointer" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>

            <Link to="/likedProduct">
              <img
                src="/Heart2.svg"
                className="w-5 h-5 hover:text-black cursor-pointer"
              />
            </Link>

            {userData ? (
              <Link to="/order-history">
                <img
                  src="/User.svg"
                  className="w-5 h-5 hover:text-black cursor-pointer"
                  alt="User Account"
                />
              </Link>
            ) : (
              <Link to="/sign-up">
                <img
                  src="/User.svg"
                  className="w-5 h-5 hover:text-black cursor-pointer"
                  alt="Login / Signup"
                />
              </Link>
            )}

            <div className="flex items-center gap-1">
              <Link
                to="/pointpage"
                className="flex items-center gap-1 hover:opacity-80"
              >
                <IoWalletOutline className="w-5 h-5" />
                {!isLoading && (
                  <span className="text-sm font-semibold text-gray-800">
                    {userData?.Points ?? 0}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Navbar */}
        <div
          className={`md:hidden flex items-center justify-between px-4 py-3 ${
            isMobileMenuOpen ? "hidden" : ""
          }`}
        >
          <Link to="/">
            <img src={logo} alt="Logo" className="h-16 object-contain" />
          </Link>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-md px-6 py-4 text-gray-700 text-base font-medium space-y-4">
            <div className="flex justify-end">
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>
            {menuLinks}

            {/* Mobile Search */}
            <div className="pt-4">
              {!showMobileSearch ? (
                <Search
                  className="w-5 h-5 hover:text-black cursor-pointer"
                  onClick={() => setShowMobileSearch(true)}
                />
              ) : (
                <div>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search products..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
                  />
                  {searchTerm && (
                    <div className="mt-2 max-h-40 overflow-y-auto bg-white border border-gray-300 rounded-md shadow-md">
                      {isProductsLoading ? (
                        <p className="text-sm text-gray-500 p-2">Loading...</p>
                      ) : filteredProducts?.length > 0 ? (
                        filteredProducts.map((product) => (
                          <div
                            key={product._id}
                            onClick={() => {
                              handleProductClick();
                              setShowMobileSearch(false);
                              setIsMobileMenuOpen(false);
                            }}
                            className="cursor-pointer px-3 py-2 hover:bg-gray-100 text-sm"
                          >
                            <p>
                              {highlightText(product.product_name, searchTerm)}
                            </p>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500 p-2">
                          No results found.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div
              className="flex justify-start gap-6 pt-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Link to="/cart" className="relative">
                <ShoppingCart className="w-5 h-5 hover:text-black cursor-pointer" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </Link>
              <Link to="/likedProduct" className="relative">
                <img
                  src="/Heart2.svg"
                  className="w-5 h-5 hover:text-black cursor-pointer"
                  alt="Liked Products"
                />
              </Link>
              {userId ? (
                <Link to="/order-history">
                  <img
                    src="/User.svg"
                    className="w-5 h-5 hover:text-black cursor-pointer"
                    alt="User Account"
                  />
                </Link>
              ) : (
                <Link to="/sign-up">
                  <img
                    src="/User.svg"
                    className="w-5 h-5 hover:text-black cursor-pointer"
                    alt="Login / Signup"
                  />
                </Link>
              )}

              <div className="flex items-center gap-1">
                <IoWalletOutline className="w-5 h-5" />
                {!isLoading && (
                  <span className="text-sm font-semibold text-gray-800">
                    {userData?.Points ?? 0}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
};

export default Navbar;


//use enter key handling for search input
