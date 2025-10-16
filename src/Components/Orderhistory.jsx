// import React, { useState } from "react";
// import { Trash2, Plus, CheckCircle } from "lucide-react";
// import { Link } from "react-router-dom";

// import Navbar from "./Navbar";
// import {
//   useGetUserProfileQuery,
//   useAddAddressMutation,
//   useDeleteAddressMutation,
// } from "../Redux/api/addressApiSlice";
// import {
//   useGetPlacedOrdersQuery,
// } from "../Redux/api/productApiSlice";
// import { useGetReferralQuery } from "../Redux/api/ReferralApi";
// import { IoLocationOutline } from "react-icons/io5";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import ReferralPage from "./Referal";
// import { useLogoutUserMutation } from "../Redux/api/authSlice";

// // Shimmer Skeleton for Sidebar
// const SidebarShimmer = () => (
//   <div className="space-y-4 animate-pulse">
//     <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
//     <div className="h-4 w-1/2 bg-gray-200 rounded mt-2"></div>
//     <div className="h-32 bg-gray-200 rounded mt-4"></div>
//     <div className="h-10 w-24 bg-gray-200 rounded mt-2"></div>
//   </div>
// );

// // Shimmer Skeleton for Orders
// const OrdersShimmer = () => (
//   <div className="space-y-4 animate-pulse">
//     {Array.from({ length: 3 }).map((_, idx) => (
//       <div key={idx} className="bg-gray-200 rounded-md p-4 flex flex-col gap-2">
//         <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
//         <div className="h-4 w-1/3 bg-gray-300 rounded"></div>
//         <div className="flex gap-4 mt-2">
//           <div className="h-16 w-16 bg-gray-300 rounded"></div>
//           <div className="flex flex-col gap-1 flex-1">
//             <div className="h-3 w-3/4 bg-gray-300 rounded"></div>
//             <div className="h-3 w-1/2 bg-gray-300 rounded"></div>
//             <div className="h-3 w-1/4 bg-gray-300 rounded"></div>
//           </div>
//         </div>
//       </div>
//     ))}
//   </div>
// );

// const Orderhistory = () => {
//   const [logout] = useLogoutUserMutation();
//   const { data: userProfile, isLoading: addressLoading, refetch } = useGetUserProfileQuery();
//   const userId = userProfile?._id;

//   const { data: referralData } = useGetReferralQuery(userId);

//   const [addAddress] = useAddAddressMutation();
//   const [deleteAddress] = useDeleteAddressMutation();

//   const [showModal, setShowModal] = useState(false);
//   const [loadingAddress, setLoadingAddress] = useState(false);
//   const [showLocationPopup, setShowLocationPopup] = useState(false);
//   const [selectedAddressId, setSelectedAddressId] = useState("");
//   const [showPersonalInfo, setShowPersonalInfo] = useState(false);
//   const [showReferralInfo, setShowReferralInfo] = useState(false);

//   const [addressData, setAddressData] = useState({
//     homeOrFlat: "",
//     areaOrLocality: "",
//     pincode: "",
//     landmark: "",
//     latitude: "",
//     longitude: "",
//   });

//   const [currentPage, setCurrentPage] = useState(1);
//   const ordersPerPage = 5;

//   const {
//     data: placedOrdersResponse,
//     isLoading,
//     isError,
//   } = useGetPlacedOrdersQuery();

// const orders = Array.isArray(placedOrdersResponse?.data) ? placedOrdersResponse.data.slice().reverse() : [];

//   const filteredOrders = orders;

//   const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
//   const indexOfLastOrder = currentPage * ordersPerPage;
//   const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
//   const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);

//   const handlePageChange = (page) => {
//     if (page < 1 || page > totalPages) return;
//     setCurrentPage(page);
//   };

//   const handleAllowLocation = () => {
//     if (navigator.geolocation) {
//       setLoadingAddress(true);
//       navigator.geolocation.getCurrentPosition(
//         async (position) => {
//           const { latitude, longitude } = position.coords;
//           try {
//             const response = await fetch(
//               `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
//             );
//             const data = await response.json();
//             if (data?.display_name) {
//               setAddressData((prev) => ({
//                 ...prev,
//                 areaOrLocality: data.display_name,
//                 latitude,
//                 longitude,
//               }));
//             }
//           } catch (error) {
//             console.error("Error fetching address:", error);
//           }
//           setLoadingAddress(false);
//           setShowLocationPopup(false);
//         },
//         () => {
//           setLoadingAddress(false);
//           setShowLocationPopup(false);
//         }
//       );
//     }
//   };

//   const handleLogout = async () => {
//     try {
//       await logout().unwrap();
//       toast.success("Logged out successfully!");
//       localStorage.removeItem("token");
//       localStorage.removeItem("userId");
//       localStorage.removeItem("hasSpun");
//       localStorage.removeItem("spinPrize");
//       window.location.href = "/";
//     } catch (err) {
//       console.error("Logout error:", err);
//       toast.error(err?.data?.message || "Failed to logout");
//     }
//   };

//   const handleOpenModal = () => {
//     setShowModal(true);
//     setShowLocationPopup(true);
//   };

//   const handleSaveAddress = async () => {
//     try {
//       const res = await addAddress({ address: addressData }).unwrap();
//       const addressList = res?.Address || res?.data?.Address || [];
//       const lastAddress = addressList[addressList.length - 1];
//       const addressId = lastAddress?._id;
//       if (addressId || res?.message?.toLowerCase().includes("success")) {
//         toast.success("✅ Address saved successfully!");
//         if (addressId) setSelectedAddressId(addressId);
//         setShowModal(false);
//         setShowLocationPopup(false);
//         await refetch();
//         setAddressData({
//           homeOrFlat: "",
//           areaOrLocality: "",
//           pincode: "",
//           landmark: "",
//           latitude: "",
//           longitude: "",
//         });
//       } else {
//         toast.error("Failed to save address, please try again.");
//       }
//     } catch (error) {
//       console.error("Error saving address:", error);
//       toast.error("Failed to save address");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this address?")) {
//       try {
//         await deleteAddress(id).unwrap();
//         toast.success("Address deleted");
//         await refetch();
//       } catch {
//         toast.error("Failed to delete");
//       }
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <ToastContainer />

//       <div className="flex flex-col md:flex-row gap-6 md:px-20 px-4 py-10 mt-16">
//         {/* LEFT SIDEBAR */}
//         <div className="w-full md:w-1/3 flex flex-col justify-between bg-gray-100 p-4">
//           <div className="space-y-6">
//             <h2 className="text-2xl font-tanpearl">My Account</h2>
//             <hr />

//             <p
//               className="cursor-pointer hover:underline"
//               onClick={() => {
//                 setShowPersonalInfo(true);
//                 setShowReferralInfo(false);
//               }}
//             >
//               Personal Information
//             </p>

//             <div
//               className="font-sans mt-4 cursor-pointer hover:underline"
//               onClick={() => {
//                 setShowReferralInfo(true);
//                 setShowPersonalInfo(false);
//               }}
//             >
//               Refer and Earn Info
//             </div>

//             {/* Address Section */}
//             <p className="text-md mb-2 mt-4 h-5 font-sans">Address</p>
//             {addressLoading ? (
//               <SidebarShimmer />
//             ) : (
//               <div className="space-y-4">
//                 {userProfile?.Address?.length > 0 ? (
//                   userProfile.Address.map((addr) => (
//                     <div
//                       key={addr._id}
//                       className={`border rounded-md p-3 flex justify-between items-center cursor-pointer ${
//                         selectedAddressId === addr._id
//                           ? "bg-green-100 border-green-500"
//                           : "bg-white"
//                       }`}
//                       onClick={() => setSelectedAddressId(addr._id)}
//                     >
//                       <div className="flex items-start gap-2">
//                         <IoLocationOutline className="text-xl text-gray-600" />
//                         <p className="text-sm">{addr.areaOrLocality}</p>
//                       </div>
//                       <div className="flex items-center gap-3">
//                         {selectedAddressId === addr._id && (
//                           <CheckCircle className="w-4 h-4 text-green-600" />
//                         )}
//                         <Trash2
//                           className="w-4 h-4 text-red-600 cursor-pointer"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleDelete(addr._id);
//                           }}
//                         />
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <p>No address saved yet.</p>
//                 )}
//               </div>
//             )}

//             {/* Add Address */}
//             <div
//               onClick={handleOpenModal}
//               className="mt-4 flex items-center gap-1 text-green-600 text-sm cursor-pointer"
//             >
//               <Plus className="w-4 h-4" /> Add Address
//             </div>

//             {/* Logout Button */}
//             {localStorage.getItem("token") && (
//               <button
//                 onClick={handleLogout}
//                 className="bg-gray-600 text-white px-3 py-2 rounded w-full mt-6"
//               >
//                 Logout
//               </button>
//             )}
//           </div>
//         </div>

//         {/* RIGHT SECTION */}
//         <div className="w-full md:w-2/3 lg:w-3/4 space-y-6">
//           {showReferralInfo ? (
//             <ReferralPage referralData={referralData} />
//           ) : isLoading ? (
//             <OrdersShimmer />
//           ) : isError ? (
//             <p className="text-black">Order Not Found</p>
//           ) : currentOrders?.length > 0 ? (
//             <>
//               {currentOrders.map((order) =>
//                 order.products?.map((prod, idx) => {
//                   const product = prod?.productData;
//                   const displayStatus = order.payment_Status || order.status || "Pending";

//                   return (
//                     <Link
//                       to={`/product-details/${product?._id}`}
//                       key={`${order._id}-${idx}`}
//                       className="block"
//                     >
//                       <div className="bg-gray-50 border rounded-md p-4 mb-4 flex flex-col gap-4 hover:shadow-lg transition-shadow">
//                         {/* Order Info */}
//                         <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm mb-3 gap-2">
//                           <span className="font-medium text-gray-800">
//                             Order ID: {order._id}
//                           </span>
//                           <span
//                             className={`px-2 py-1 rounded text-xs font-semibold w-fit ${
//                               displayStatus.toLowerCase() === "completed"
//                                 ? "bg-green-100 text-green-700"
//                                 : displayStatus.toLowerCase() === "failed"
//                                 ? "bg-red-100 text-red-700"
//                                 : "bg-gray-100 text-gray-700"
//                             }`}
//                           >
//                             {displayStatus}
//                           </span>
//                         </div>

//                         {/* Product Info */}
//                         <div className="flex items-center gap-3">
//                           <img
//                             src={product?.product_images?.[0]}
//                             alt={product?.product_name}
//                             className="w-20 h-20 object-cover rounded-md border"
//                           />
//                           <div>
//                             <p className="font-semibold text-gray-800 text-sm">
//                               {product?.product_name}
//                             </p>
//                             <p className="text-xs text-gray-500">
//                               {product?.product_type} | ₹{product?.product_price}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Address */}
//                         <div className="text-xs text-gray-600">
//                           {order.Address?.homeOrFlat}, {order.Address?.areaOrLocality},{" "}
//                           {order.Address?.pincode}
//                         </div>

//                         {/* Order Details */}
//                         <div className="text-sm text-gray-700 space-y-1">
//                           {/* <p>Amount: ₹{order.totalAmount}</p> */}
//                           <p>Amount: ₹{product?.product_price}</p>
//                           <p>Size: {prod.Size}</p>
//                           <p>Quantity: {prod.quantity}</p>
//                           <p>
//                             Created At: {new Date(order.createdAt).toLocaleString()}
//                           </p>
//                         </div>
//                       </div>
//                     </Link>
//                   );
//                 })
//               )}

//               {/* Pagination Controls */}
//               {totalPages > 1 && (
//                 <div className="flex justify-center items-center gap-2 mt-4">
//                   <button
//                     onClick={() => handlePageChange(currentPage - 1)}
//                     disabled={currentPage === 1}
//                     className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//                   >
//                     Prev
//                   </button>

//                   {Array.from({ length: totalPages }, (_, i) => i + 1)
//                     .filter(
//                       (page) =>
//                         page === 1 ||
//                         page === totalPages ||
//                         (page >= currentPage - 2 && page <= currentPage + 2)
//                     )
//                     .map((page, idx, arr) => {
//                       const prev = arr[idx - 1];
//                       const showEllipsis = prev && page - prev > 1;

//                       return (
//                         <React.Fragment key={page}>
//                           {showEllipsis && <span className="px-2">...</span>}
//                           <button
//                             onClick={() => handlePageChange(page)}
//                             className={`px-3 py-1 rounded ${
//                               currentPage === page
//                                 ? "bg-green-600 text-white"
//                                 : "bg-gray-200"
//                             }`}
//                           >
//                             {page}
//                           </button>
//                         </React.Fragment>
//                       );
//                     })}

//                   <button
//                     onClick={() => handlePageChange(currentPage + 1)}
//                     disabled={currentPage === totalPages}
//                     className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
//                   >
//                     Next
//                   </button>
//                 </div>
//               )}
//             </>
//           ) : (
//             <p>No orders found.</p>
//           )}
//         </div>
//       </div>

//       {/* Personal Info Popup */}
//       {showPersonalInfo && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white p-5 rounded w-[90%] max-w-sm">
//             <h3 className="text-lg font-bold mb-4">Personal Information</h3>
//             <div className="space-y-4 text-sm">
//               <div>
//                 <label className="block text-gray-600 font-medium mb-1">Name</label>
//                 <div className="bg-gray-100 p-3 rounded">{userProfile?.name || "N/A"}</div>
//               </div>
//               <div>
//                 <label className="block text-gray-600 font-medium mb-1">Contact No</label>
//                 <div className="bg-gray-100 p-3 rounded">{userProfile?.contact || "N/A"}</div>
//               </div>
//               <div>
//                 <label className="block text-gray-600 font-medium mb-1">Email</label>
//                 <div className="bg-gray-100 p-3 rounded">{userProfile?.email || "N/A"}</div>
//               </div>
//             </div>
//             <div className="flex justify-end mt-4">
//               <button
//                 className="px-4 py-2 bg-black text-white rounded text-sm"
//                 onClick={() => setShowPersonalInfo(false)}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Address Modal */}
//       {showModal && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white p-5 rounded w-[90%] max-w-md relative">
//             <h3 className="font-bold mb-3">Add Address</h3>
//             {loadingAddress && <p className="text-sm">Fetching location...</p>}
//             <div className="max-h-60 overflow-y-auto pr-1">
//               {[
//                 ["Flat / Home", "homeOrFlat"],
//                 ["Area / Locality", "areaOrLocality"],
//                 ["Pincode", "pincode"],
//                 ["Landmark", "landmark"],
//                 ["Latitude", "latitude"],
//                 ["Longitude", "longitude"],
//               ].map(([label, name]) => (
//                 <div key={name} className="mb-2">
//                   <label className="text-xs">{label}</label>
//                   <input
//                     name={name}
//                     type="text"
//                     value={addressData[name] || ""}
//                     onChange={(e) =>
//                       setAddressData((prev) => ({ ...prev, [name]: e.target.value }))
//                     }
//                     className="w-full border px-2 py-1 rounded text-sm bg-white"
//                   />
//                 </div>
//               ))}
//             </div>
//             <div className="flex justify-end gap-2 mt-3">
//               <button className="px-3 py-1 bg-gray-300 rounded text-sm" onClick={() => setShowModal(false)}>
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSaveAddress}
//                 className="px-3 py-1 bg-black text-white rounded text-sm"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Location Permission Popup */}
//       {showLocationPopup && (
//         <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
//           <div className="bg-white p-5 rounded w-[90%] max-w-sm text-center">
//             <h3 className="text-lg font-bold mb-3">Enable Location Access?</h3>
//             <p className="text-sm text-gray-600 mb-4">
//               We need your location to auto-fill your address.
//             </p>
//             <div className="flex justify-center gap-3">
//               <button
//                 className="px-4 py-2 bg-gray-300 rounded text-sm"
//                 onClick={() => setShowLocationPopup(false)}
//               >
//                 Deny
//               </button>
//               <button
//                 className="px-4 py-2 bg-green-600 text-white rounded text-sm"
//                 onClick={handleAllowLocation}
//               >
//                 Allow
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Orderhistory;
import React, { useState } from "react";
import { Trash2, Plus, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "./Navbar";
import {
  useGetUserProfileQuery,
  useAddAddressMutation,
  useDeleteAddressMutation,
} from "../Redux/api/addressApiSlice";
import { useGetPlacedOrdersQuery } from "../Redux/api/productApiSlice";
import { useGetReferralQuery } from "../Redux/api/ReferralApi";
import { IoLocationOutline } from "react-icons/io5";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ReferralPage from "./Referal";
import { useLogoutUserMutation } from "../Redux/api/authSlice";

// Shimmer Skeleton for Sidebar
const SidebarShimmer = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-6 w-3/4 bg-gray-200 rounded"></div>
    <div className="h-4 w-1/2 bg-gray-200 rounded mt-2"></div>
    <div className="h-32 bg-gray-200 rounded mt-4"></div>
    <div className="h-10 w-24 bg-gray-200 rounded mt-2"></div>
  </div>
);

// Shimmer Skeleton for Orders
const OrdersShimmer = () => (
  <div className="space-y-4 animate-pulse">
    {Array.from({ length: 3 }).map((_, idx) => (
      <div key={idx} className="bg-gray-200 rounded-md p-4 flex flex-col gap-2">
        <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
        <div className="h-4 w-1/3 bg-gray-300 rounded"></div>
        <div className="flex gap-4 mt-2">
          <div className="h-16 w-16 bg-gray-300 rounded"></div>
          <div className="flex flex-col gap-1 flex-1">
            <div className="h-3 w-3/4 bg-gray-300 rounded"></div>
            <div className="h-3 w-1/2 bg-gray-300 rounded"></div>
            <div className="h-3 w-1/4 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const Orderhistory = () => {
  const [logout] = useLogoutUserMutation();
  const {
    data: userProfile,
    isLoading: addressLoading,
    refetch,
  } = useGetUserProfileQuery();
  console.log("User Profile:", userProfile);
  const userId = userProfile?._id;

  const { data: referralData } = useGetReferralQuery(userId);

  const [addAddress] = useAddAddressMutation();
  const [deleteAddress] = useDeleteAddressMutation();

  const [showModal, setShowModal] = useState(false);
  const [loadingAddress, setLoadingAddress] = useState(false);
  const [showLocationPopup, setShowLocationPopup] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [showPersonalInfo, setShowPersonalInfo] = useState(false);
  const [showReferralInfo, setShowReferralInfo] = useState(false);

  const [addressData, setAddressData] = useState({
    homeOrFlat: "",
    areaOrLocality: "",
    pincode: "",
    landmark: "",
    latitude: "",
    longitude: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;

  const {
    data: placedOrdersResponse,
    isLoading,
    isError,
  } = useGetPlacedOrdersQuery();

  const orders = Array.isArray(placedOrdersResponse?.data)
    ? placedOrdersResponse.data.slice().reverse()
    : [];

  // FILTER OUT PENDING ORDERS
  const filteredOrders = orders.filter((order) => {
    const displayStatus = order.payment_Status || order.status;
    return displayStatus?.toLowerCase() !== "pending";
  });

  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(
    indexOfFirstOrder,
    indexOfLastOrder
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

const handleAllowLocation = async () => {
  setShowLocationPopup(false);
  setLoadingAddress(true);

  if (!navigator.geolocation) {
    toast.error("Geolocation not supported by your browser!");
    setLoadingAddress(false);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      try {
        const res = await fetch(
          `https://api.allorigins.win/raw?url=${encodeURIComponent(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          )}`
        );

        if (!res.ok) throw new Error("Failed to fetch location data");

        const data = await res.json();
        const a = data.address || {};

        const areaOrLocality =
          [a.road, a.neighbourhood, a.suburb, a.locality, a.village, a.town]
            .filter(Boolean)
            .join(", ") || "";

        const city = a.city || a.town || a.state || "";
        const pincode = a.postcode || "";

        setAddressData((prev) => ({
          ...prev,
          areaOrLocality: areaOrLocality ? `${areaOrLocality}, ${city}` : city,
          city,
          pincode,
          latitude,
          longitude,
        }));

        toast.success("Location fetched successfully!");
      } catch (error) {
        console.error("Reverse geocoding failed:", error);
        toast.error(
          "Unable to fetch your location automatically. Please enter your address manually."
        );
      } finally {
        setLoadingAddress(false);
      }
    },
    (error) => {
      console.error("Geolocation error:", error);
      toast.error(
        "We could not access your location. Please enter your address manually."
      );
      setLoadingAddress(false);
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
};


  const handleLogout = async () => {
    try {
      await logout().unwrap();
      toast.success("Logged out successfully!");
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
      localStorage.removeItem("hasSpun");
      localStorage.removeItem("spinPrize");
      window.location.href = "/";
    } catch (err) {
      console.error("Logout error:", err);
      toast.error(err?.data?.message || "Failed to logout");
    }
  };

  const handleOpenModal = () => {
    setShowModal(true);
    setShowLocationPopup(true);
  };

  // ✅ Add async here
  const handleSaveAddress = async () => {
    try {
      const payload = { userId, ...addressData };
      const res = await addAddress(payload).unwrap();

      let newAddress = null;
      if (res?.Address?.length > 0) {
        newAddress = res.Address[res.Address.length - 1];
      } else if (res?.data?.Address?.length > 0) {
        newAddress = res.data.Address[res.data.Address.length - 1];
      }

      const isSuccess =
        newAddress ||
        (res?.message && res.message.toLowerCase().includes("success"));

      if (isSuccess) {
        if (!newAddress) {
          newAddress = { ...addressData, _id: Date.now().toString() };
        }

        refetch();
        toast.success("✅ Address saved successfully!", { duration: 1000 }); // 1 sec

        setShowModal(false);
        setShowLocationPopup(false);

        setAddressData({
          homeOrFlat: "",
          areaOrLocality: "",
          pincode: "",
          landmark: "",
          latitude: "",
          longitude: "",
        });

        setUserProfile((prev) => ({
          ...prev,
          Address: [...(prev.Address || []), newAddress],
        }));

        setSelectedAddressId(newAddress._id);

        console.log("Saved address:", newAddress);
      } else {
        toast.error("Failed to save address, please try again.");
      }
    } catch (error) {
      console.error("Error saving address:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this address?")) {
      try {
        await deleteAddress(id).unwrap();
        toast.success("Address deleted");
        await refetch();
      } catch {
        toast.error("Failed to delete");
      }
    }
  };

  return (
    <>
      <Navbar />
      <ToastContainer />

      <div className="flex flex-col md:flex-row gap-6 md:px-20 px-4 py-10 mt-16">
        {/* LEFT SIDEBAR */}
        <div className="w-full md:w-1/3 flex flex-col justify-between bg-gray-100 p-4">
          <div className="space-y-6">
            <h2 className="text-2xl font-tanpearl">My Account</h2>
            <hr />

            <p
              className="cursor-pointer hover:underline"
              onClick={() => {
                setShowPersonalInfo(true);
                setShowReferralInfo(false);
              }}
            >
              Personal Information
            </p>

            <div
              className="font-sans mt-4 cursor-pointer hover:underline"
              onClick={() => {
                setShowReferralInfo(true);
                setShowPersonalInfo(false);
              }}
            >
              Refer and Earn Info
            </div>

            {/* Address Section */}
            <p className="text-md mb-2 mt-4 h-5 font-sans">Address</p>
            {addressLoading ? (
              <SidebarShimmer />
            ) : (
              <div className="space-y-4">
                {userProfile?.Address?.length > 0 ? (
                  userProfile.Address.map((addr) => (
                    <div
                      key={addr._id}
                      className={`border rounded-md p-3 flex justify-between items-center cursor-pointer ${
                        selectedAddressId === addr._id
                          ? "bg-green-100 border-green-500"
                          : "bg-white"
                      }`}
                      onClick={() => setSelectedAddressId(addr._id)}
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <IoLocationOutline className="text-xl text-gray-600" />
                          <p className="text-sm font-medium">
                            {addr.homeOrFlat}, {addr.areaOrLocality}
                          </p>
                        </div>
                        <p className="text-xs text-gray-500">
                          {addr.district ? addr.district + ", " : ""}
                          {/* {addr.pincode} */}
                          {addr.landmark ? " | " + addr.landmark : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {selectedAddressId === addr._id && (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        )}
                        <Trash2
                          className="w-4 h-4 text-red-600 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(addr._id);
                          }}
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <p>No address saved yet.</p>
                )}
              </div>
            )}

            {/* Add Address */}
            <div
              onClick={handleOpenModal}
              className="mt-4 flex items-center gap-1 text-green-600 text-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add Address
            </div>

            {/* Logout Button */}
            {localStorage.getItem("token") && (
              <button
                onClick={handleLogout}
                className="bg-gray-600 text-white px-3 py-2 rounded w-full mt-6"
              >
                Logout
              </button>
            )}
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="w-full md:w-2/3 lg:w-3/4 space-y-6">
          {showReferralInfo ? (
            <ReferralPage referralData={referralData} />
          ) : isLoading ? (
            <OrdersShimmer />
          ) : isError ? (
            <p className="text-black">Order Not Found</p>
          ) : currentOrders?.length > 0 ? (
            <>
              {currentOrders.map((order) =>
                order.products?.map((prod, idx) => {
                  const product = prod?.productData;
                  const displayStatus = order.payment_Status || order.status;
                  const actualPrice = product?.product_price;
                  const totalAmount = actualPrice * prod.quantity; // total for that product

                  return (
                    <Link
                      to={`/product-details/${product?._id}`}
                      key={`${order._id}-${idx}`}
                      className="block"
                    >
                      <div className="bg-gray-50 border rounded-md p-4 mb-4 flex flex-col gap-4 transition-shadow hover:shadow-md">
                        {/* Order Info */}
                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm mb-3 gap-2">
                          <span className="font-medium text-gray-800">
                            Order ID: {order._id}
                          </span>

                          <span
                            className={`px-2 py-1 rounded text-xs font-semibold w-fit ${
                              displayStatus?.toLowerCase() === "completed"
                                ? "bg-green-100 text-green-700"
                                : displayStatus?.toLowerCase() === "failed"
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {displayStatus}
                          </span>
                        </div>

                        {/* Product Info */}
                        <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
                          <img
                            src={product?.product_images?.[0]}
                            alt={product?.product_name}
                            className="w-20 h-20 object-cover rounded-md border flex-shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-semibold text-gray-800 text-sm whitespace-normal break-words">
                              {product?.product_name}
                            </p>
                            <p className="text-xs text-gray-500 whitespace-normal break-words">
                              {product?.product_type}
                            </p>
                            {/* ✅ Show actual product price (not multiplied) */}
                            <p className="text-sm font-semibold text-gray-800">
                              ₹{actualPrice}{" "}
                              <span className="text-xs text-gray-500"></span>
                            </p>
                          </div>
                        </div>

                        {/* Address */}
                        <div className="text-xs text-gray-600 break-words">
                          {order.Address?.homeOrFlat},{" "}
                          {order.Address?.areaOrLocality},{" "}
                          {order.Address?.pincode}
                        </div>

                        {/* ✅ Order Details (Only one Total Amount) */}
                        <div className="text-sm text-gray-700 space-y-1">
                          <p>
                            <span className="font-medium">Quantity:</span>{" "}
                            {prod.quantity}
                          </p>
                          <p>
                            <span className="font-medium">Size:</span>{" "}
                            {prod.Size}
                          </p>
                          <p>
                            <span className="font-medium">Total Amount:</span> ₹
                            {totalAmount}
                          </p>
                          <p>
                            <span className="font-medium">Created At:</span>{" "}
                            {new Date(order.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })
              )}

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-4 flex-wrap">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                  >
                    Prev
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(
                      (page) =>
                        page === 1 ||
                        page === totalPages ||
                        (page >= currentPage - 2 && page <= currentPage + 2)
                    )
                    .map((page, idx, arr) => {
                      const prev = arr[idx - 1];
                      const showEllipsis = prev && page - prev > 1;

                      return (
                        <React.Fragment key={page}>
                          {showEllipsis && <span className="px-2">...</span>}
                          <button
                            onClick={() => handlePageChange(page)}
                            className={`px-3 py-1 rounded ${
                              currentPage === page
                                ? "bg-green-600 text-white"
                                : "bg-gray-200"
                            }`}
                          >
                            {page}
                          </button>
                        </React.Fragment>
                      );
                    })}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <p>No orders found.</p>
          )}
        </div>
      </div>

      {/* Personal Info Popup */}
      {showPersonalInfo && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-5 rounded w-[90%] max-w-sm">
            <h3 className="text-lg font-bold mb-4">Personal Information</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="block text-gray-600 font-medium mb-1">
                  Name
                </label>
                <div className="bg-gray-100 p-3 rounded">
                  {userProfile?.name || "N/A"}
                </div>
              </div>
              <div>
                <label className="block text-gray-600 font-medium mb-1">
                  Contact No
                </label>
                <div className="bg-gray-100 p-3 rounded">
                  {userProfile?.contact || "N/A"}
                </div>
              </div>
              <div>
                <label className="block text-gray-600 font-medium mb-1">
                  Email
                </label>
                <div className="bg-gray-100 p-3 rounded">
                  {userProfile?.email || "N/A"}
                </div>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <button
                className="px-4 py-2 bg-black text-white rounded text-sm"
                onClick={() => setShowPersonalInfo(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Address Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div
            className="bg-white rounded-lg w-[90%] max-w-md relative p-5 overflow-y-auto max-h-[90vh]"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            <h3 className="font-bold mb-3 text-lg">Add Address</h3>

            {loadingAddress && (
              <p className="text-sm text-gray-500">Fetching location...</p>
            )}

            {[
              ["Flat / Home", "homeOrFlat"],
              ["Area / Locality", "areaOrLocality"],
              ["Pincode", "pincode"],
              ["Landmark (optional)", "landmark"],
            ].map(([label, name]) => (
              <div key={name} className="mb-3">
                <label className="block text-xs font-medium mb-1">
                  {label}
                </label>
                <input
                  name={name}
                  type={name === "pincode" ? "number" : "text"}
                  inputMode={name === "pincode" ? "numeric" : "text"}
                  pattern={name === "pincode" ? "[0-9]*" : undefined}
                  value={addressData[name] || ""}
                  onChange={(e) =>
                    setAddressData((prev) => ({
                      ...prev,
                      [name]: e.target.value,
                    }))
                  }
                  className="w-full border px-3 py-2 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            ))}

            <div className="flex justify-end gap-3 mt-4">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-md text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  // explicitly blur active input to close mobile keyboard
                  if (document.activeElement) document.activeElement.blur();
                  handleSaveAddress();
                }}
                disabled={
                  !addressData.homeOrFlat ||
                  !addressData.areaOrLocality ||
                  !/^\d{6}$/.test(addressData.pincode || "")
                }
                className={`px-4 py-2 rounded-md text-sm ${
                  !addressData.homeOrFlat ||
                  !addressData.areaOrLocality ||
                  !/^\d{6}$/.test(addressData.pincode || "")
                    ? "bg-gray-400 text-gray-200"
                    : "bg-black text-white"
                }`}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Location Permission Popup */}
      {showLocationPopup && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white p-5 rounded w-[90%] max-w-sm text-center">
            <h3 className="text-lg font-bold mb-3">Enable Location Access?</h3>
            <p className="text-sm text-gray-600 mb-4">
              We need your location to auto-fill your address.
            </p>
            <div className="flex justify-center gap-3">
              <button
                className="px-4 py-2 bg-gray-300 rounded text-sm"
                onClick={() => setShowLocationPopup(false)}
              >
                Deny
              </button>
              <button
                className="px-4 py-2 bg-green-600 text-white rounded text-sm"
                onClick={handleAllowLocation}
              >
                Allow
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Orderhistory;
