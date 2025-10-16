import React, { useState } from "react";
import { useAddAddressMutation } from "../Redux/api/addressApiSlice";

const AddAddressModal = ({ onClose }) => {
  const [address, setAddress] = useState({
    name: "",
    contact: "",
    street: "",
    area: "",
    city: "",
    country: "",
    pincode: "",
  });

  const [addAddress, { isLoading }] = useAddAddressMutation();

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!address.name || !address.contact || !address.pincode) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        alert("User not logged in!");
        return;
      }

      await addAddress({ userId, address }).unwrap();
      onClose();
    } catch (err) {
      alert(err?.data?.message || "Failed to add address");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-[90%] max-w-md rounded-lg shadow-lg p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-4">
          Add Address
        </h2>

        <div className="space-y-3">
          {["name","contact","street","area","city","country","pincode"].map((field) => (
            <input
              key={field}
              type="text"
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={address[field]}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded text-sm">
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="px-4 py-2 bg-[#0B0B2D] text-white rounded-full text-sm"
          >
            {isLoading ? "Saving..." : "Add Address"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAddressModal;
