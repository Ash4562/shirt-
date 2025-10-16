import { Suspense, lazy, useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Footer from "../Components/Footer";
import ProtectedRoute from "../Routes/ProtectedRoutes";
import Intro from "../Components/Intro";
import PointsPage from "../Components/Pointspage";
import ContactModal from "../Components/ContactUs";
import Termscondition from "../Components/Terms&Condition";
import LuxuryBanner from "../Components/LuxuryBanner";
// import OrderSuccessPage from "../Pages/Ordersuccespage";

// Lazy loaded components
const Hero = lazy(() => import("../Pages/Hero"));
const Categories = lazy(() => import("../Pages/categories"));
const CollectionsPage = lazy(() => import("../Pages/CollectionPage"));
const NewArrivalsPage = lazy(() => import("../Pages/NewArrivals"));
// const TestimonialSlider = lazy(() => import("../Pages/Testimonals"));
// const ExclusiveOffers = lazy(() => import("../Pages/ExclusiveOffer"));
const About = lazy(() => import("../Pages/About"));
const Product = lazy(() => import("../Pages/Product"));
const Login = lazy(() => import("../Pages/Login"));
const SignUp = lazy(() => import("../Pages/Signup"));
const ProductDetails = lazy(() => import("../Components/ProductDetails"));
// const MyAccount = lazy(() => import("../Components/OrderHistory"));
const Cart = lazy(() => import("../Pages/CartPage"));
const LikedProduct = lazy(() => import("../Components/LikedProducts"));
const Navbar = lazy(() => import("../Components/Navbar"));
const Orders = lazy(() => import("../Components/Orders"));
const ScrollToTop = lazy(() => import("../Components/ScrollToTop"));
const Spin = lazy(() => import("../Pages/Spin"));
const Terms = lazy(() => import("../Components/PrivacyPolicy"));
const PaymentStatus = lazy(() => import("../Pages/PaymentStatus"));
const OrderHistory = lazy(() => import("../Components/Orderhistory"));




// ✅ HomePage component
function HomePage() {
  // const token = localStorage.getItem("token");
  // if (!token) return null;

  return (
    <div className="space-y-10 ">
      <section id="hero"><Hero /></section>
      <section id="categories"><Categories /></section>
      <section id="collections"><CollectionsPage /></section>
        <section id="banner"><LuxuryBanner /></section>

      <section id="new-arrivals"><NewArrivalsPage /></section>
     
     
      
      {/* <section id="testimonials"><TestimonialSlider /></section> */}
      {/* <section id="offers"><ExclusiveOffers /></section> */}
    </div>
  );
}

const AppRoutes = () => {
  const location = useLocation();
  const token = localStorage.getItem("token");

  const hideNavbarRoutes = ["/login", "/sign-up"];
  const hideFooterRoutes = ["/login", "/sign-up"];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);
  const shouldHideFooter = hideFooterRoutes.includes(location.pathname);

  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    if (location.pathname === "/") {
      const hasShownIntro = sessionStorage.getItem("hasShownIntro");
      if (!hasShownIntro) {
        setShowIntro(true);
        sessionStorage.setItem("hasShownIntro", "true");
      }
    }
  }, [token, location.pathname]);

  const handleIntroFinish = () => setShowIntro(false);

  if (showIntro) {
    return <Intro onFinish={handleIntroFinish} />;
  }

  return (
    // <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
    <>
      {!shouldHideNavbar && <Navbar />}
      <ScrollToTop />

      <Routes>

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />

        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product-details/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-history" element={<OrderHistory/>} />
        <Route path="/likedProduct" element={<LikedProduct />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/spin" element={<Spin />} />
        <Route path="/privacypolicy" element={<Terms />} />
        <Route path="/Termsandcondition" element={<Termscondition />} />
        <Route path="/pointpage" element={<PointsPage />} />
        {/* <Route path="/testimonials" element={<TestimonialSlider />} /> */}
        <Route path="/contact-us" element={<ContactModal />} />
        <Route path="/payment-success" element={<PaymentStatus />} />
       
         
      </Routes>

      {!shouldHideFooter && <Footer />}
    </>
  );
};


export default AppRoutes;
