// import React, { useState, useEffect, useRef } from "react";
// import { IoLocationOutline } from "react-icons/io5";
// import { CheckCircle } from "lucide-react";

// const AddressSection = ({
//   userProfile,
//   selectedAddressId,
//   setSelectedAddressId,
//   showModal,
//   setShowModal,
//   handleSaveAddress,
//   loadingAddress,
//   cartItems,
// }) => {
//   const [showAllAddresses, setShowAllAddresses] = useState(false);
//   const [showLocationPopup, setShowLocationPopup] = useState(false);
//   const [addressData, setAddressData] = useState({
//     homeOrFlat: "",
//     areaOrLocality: "",
//     pincode: "",
//     landmark: "",
//     latitude: "",
//     longitude: "",
//   });

//   useEffect(() => {
//     if (userProfile?.Address?.length > 0 && !selectedAddressId) {
//       setSelectedAddressId(userProfile.Address[0]._id);
//     }
//   }, [userProfile, selectedAddressId]);

//   const handleSelectAddress = (id) => {
//     setSelectedAddressId(id);
//   };

//   const fetchCurrentAddress = () => {
//     setShowLocationPopup(true);
//   };

//   const handleOpenModal = () => {
//     setShowModal(true);
//     fetchCurrentAddress();
//   };

//   const handleDenyLocation = () => setShowLocationPopup(false);

//   const handleAllowLocation = () => {
//     setShowLocationPopup(false);
//     if (!navigator.geolocation) {
//       alert("Geolocation not supported!");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(async (position) => {
//       const latitude = position.coords.latitude.toFixed(6);
//       const longitude = position.coords.longitude.toFixed(6);

//       try {
//         const res = await fetch(
//           `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
//         );
//         const data = await res.json();

//         setAddressData((prev) => ({
//           ...prev,
//           homeOrFlat: data.name || "",
//           areaOrLocality: data.address.suburb || data.address.neighbourhood || "",
//           pincode: data.address.postcode || "",
//           latitude,
//           longitude,
//         }));
//       } catch (err) {
//         console.error("Failed to fetch address:", err);
//       }
//     });
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl border">
//       <h2 className="text-xl font-bold mb-4">Select Delivery Address</h2>

//       {loadingAddress ? (
//         <p>Loading addresses...</p>
//       ) : (
//         <div className="space-y-4">
//           {userProfile?.Address?.slice(0, showAllAddresses ? undefined : 2).map((addr) => (
//             <div
//               key={addr._id}
//               className={`p-4 border rounded cursor-pointer ${
//                 selectedAddressId === addr._id ? "border-green-600 bg-green-50" : "border-gray-200"
//               }`}
//               onClick={() => handleSelectAddress(addr._id)}
//             >
//               <p>{addr.homeOrFlat}, {addr.areaOrLocality}</p>
//               <p>Pincode: {addr.pincode}</p>
//               {selectedAddressId === addr._id && <CheckCircle className="text-green-600 mt-2" />}
//             </div>
//           ))}

//           {userProfile?.Address?.length > 2 && (
//             <button
//               onClick={() => setShowAllAddresses(!showAllAddresses)}
//               className="text-sm text-blue-600 hover:underline"
//             >
//               {showAllAddresses ? "Show Less" : "Show More"}
//             </button>
//           )}

//           <button
//             onClick={handleOpenModal}
//             className="mt-4 px-4 py-2 bg-black text-white rounded flex items-center gap-2"
//           >
//             <IoLocationOutline /> Add New Address
//           </button>
//         </div>
//       )}

//       {/* Location Permission Popup */}
//       {showLocationPopup && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
//           <div className="bg-white p-6 rounded-xl w-96">
//             <h3 className="text-lg font-semibold mb-2">Allow Location Access</h3>
//             <p className="mb-4">Please allow location to fetch your current address.</p>
//             <div className="flex justify-end gap-4">
//               <button
//                 onClick={handleDenyLocation}
//                 className="px-4 py-2 border rounded"
//               >
//                 Deny
//               </button>
//               <button
//                 onClick={handleAllowLocation}
//                 className="px-4 py-2 bg-black text-white rounded"
//               >
//                 Allow
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AddressSection;
