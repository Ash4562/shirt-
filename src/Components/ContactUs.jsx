import React, { useState } from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import contactImage from "/contact.jpg";
import { useContactUsMutation } from "../Redux/api/addressApiSlice";

const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    address: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [contactUs, { isLoading }] = useContactUsMutation();

  // 🔍 Validation function
  const validate = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    } else if (formData.name.length < 3) {
      newErrors.name = "Name must be at least 3 characters.";
    } else if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = "Name can only contain letters and spaces.";
    }

    // Email validation
    if (!formData.contact.trim()) {
      newErrors.contact = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
      if (!emailRegex.test(formData.contact)) {
        newErrors.contact = "Invalid email address.";
      }
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    } else if (formData.address.length < 10) {
      newErrors.address = "Address must be at least 10 characters.";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
    } else if (formData.message.length < 5) {
      newErrors.message = "Message must be at least 5 characters.";
    } else if (formData.message.split(" ").length > 100) {
      newErrors.message = "Message should not exceed 100 words.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" })); // Clear error for this field
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await contactUs(formData).unwrap();
      alert("Message sent successfully!");
      onClose();
      setFormData({ name: "", contact: "", address: "", message: "" });
    } catch (error) {
      alert("Failed to send message. Please try again.");
      console.error(error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-lg md:w-full w-96 h-[800px] md:h-[550px] max-w-4xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-2xl"
        >
          &times;
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Left Image */}
          <div className="w-full md:w-1/2 mt-24 md:mt-0">
            <img
              src={contactImage}
              alt="Contact"
              className="w-full h-[200px] md:h-[500px] object-cover rounded-lg"
            />
          </div>

          {/* Form */}
          <div className="w-full md:w-1/2 p-6">
            <h2 className="text-3xl font-tanpearl mb-8">Contact Us</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full border-b ${
                    errors.name ? "border-red-500" : "border-gray-400"
                  } focus:border-black focus:outline-none pb-2`}
                  required
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="contact"
                  placeholder="E-mail"
                  value={formData.contact}
                  onChange={handleChange}
                  className={`w-full border-b ${
                    errors.contact ? "border-red-500" : "border-gray-400"
                  } focus:border-black focus:outline-none pb-2`}
                  required
                />
                {errors.contact && (
                  <p className="text-red-500 text-sm mt-1">{errors.contact}</p>
                )}
              </div>

              {/* Address */}
              <div>
                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                  className={`w-full border-b ${
                    errors.address ? "border-red-500" : "border-gray-400"
                  } focus:border-black focus:outline-none pb-2`}
                  required
                />
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">{errors.address}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full border-b ${
                    errors.message ? "border-red-500" : "border-gray-400"
                  } focus:border-black focus:outline-none pb-2`}
                  rows="3"
                  required
                />
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="bg-black text-white px-6 py-2 ml-16 md:ml-0 rounded-full hover:bg-gray-800 transition"
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : "Contact Us"}
              </button>
            </form>

            {/* Social Links */}
            {/* Social Links */}
            <div className="flex space-x-6 mt-8 text-gray-700 ml-16 md:ml-0">
              <a href="#" aria-label="Facebook">
                <Facebook />
              </a>
              <a
                href="https://www.instagram.com/luxivo_camiseta?igsh=MTg2NmtwNHB2MXp5aw%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
