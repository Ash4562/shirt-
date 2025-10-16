import React, { useState } from "react";
import { Pencil } from "lucide-react";

const ProfileModal = ({ onClose }) => {
  const [profile, setProfile] = useState({
    name: "John Doe",
    contact: "8577457878",
    email: "Johndoe@Gmail.Com",
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-[90%] max-w-md rounded-lg shadow-lg p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Personal Information
        </h2>

        {/* Name */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Name</label>
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <Pencil className="w-4 h-4 text-gray-500 cursor-pointer" />
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Contact No</label>
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
            <input
              type="text"
              name="contact"
              value={profile.contact}
              onChange={handleChange}
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <Pencil className="w-4 h-4 text-gray-500 cursor-pointer" />
          </div>
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Email</label>
          <div className="flex items-center border rounded-lg px-3 py-2">
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="flex-1 bg-transparent outline-none text-sm"
            />
            <Pencil className="w-4 h-4 text-gray-500 cursor-pointer" />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded text-sm"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              alert("Profile Updated!");
              onClose();
            }}
            className="px-4 py-2 bg-black text-white rounded text-sm"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
