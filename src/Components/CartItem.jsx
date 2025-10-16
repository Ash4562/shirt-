// import React from "react";
// import { FaRegTrashCan } from "react-icons/fa6";
// import { useCart } from "../context/CartContext";

// const CartItems = ({ updateSize }) => {
//   const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

//   if (cartItems.length === 0)
//     return (
//       <div className="text-center py-12">
//         <p className="text-lg mb-4">Your cart is empty</p>
//         <a href="/product" className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800">
//           Continue Shopping
//         </a>
//       </div>
//     );

//   return (
//     <div className="space-y-6">
//       {cartItems.map((item) => (
//         <div key={item.id} className="flex flex-col md:flex-row items-center gap-4 bg-white p-4">
//           <img src={item.image} alt={item.name} className="w-36 h-36 object-cover" />
//           <div className="flex-1">
//             <h3 className="font-semibold text-lg">{item.name}</h3>
//             <p className="text-gray-600">{item.price}</p>

//             <div className="mt-2 flex items-center gap-4">
//               <select
//                 value={item.size}
//                 onChange={(e) => updateSize(item.id, e.target.value)}
//                 className="border border-black px-2 py-1 text-sm bg-white"
//               >
//                 {["S", "M", "L", "XL", "XXL"].map((size) => (
//                   <option key={size} value={size}>
//                     Size: {size}
//                   </option>
//                 ))}
//               </select>

//               <div className="border border-black flex items-center">
//                 <button
//                   onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
//                   className="px-3 py-1"
//                 >
//                   −
//                 </button>
//                 <span className="px-4 py-1">{item.quantity}</span>
//                 <button
//                   onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                   className="px-3 py-1"
//                 >
//                   +
//                 </button>
//               </div>
//             </div>

//             <button
//               onClick={() => removeFromCart(item.id)}
//               className="mt-2 text-sm text-gray-600 hover:underline flex gap-2"
//             >
//               <FaRegTrashCan className="mt-1" /> Remove
//             </button>
//           </div>
//         </div>
//       ))}
//       <button
//         onClick={clearCart}
//         className="text-red-500 text-sm mt-4 hover:underline"
//       >
//         Clear Cart
//       </button>
//     </div>
//   );
// };

// export default CartItems;
