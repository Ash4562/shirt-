import React from "react";
import { useNavigate } from "react-router-dom";
import fabricIcon from "/fireworks 1.svg"; 
import { IoIosCloseCircleOutline } from "react-icons/io";

const ProductModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
    navigate(`/product-details/${isOpen}`); 
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg max-w-sm p-6 text-center relative shadow-xl">
        <button
          className="absolute top-3 right-3 text-xl"
          onClick={handleClose}
        >
         <IoIosCloseCircleOutline />
        </button>
        <img src={fabricIcon} alt="Fireworks" className="mx-auto mb-4 w-36" />
        <h2 className="text-lg font-semibold mb-2">
          You’ve Chosen the Best Fabric!
        </h2>
        <p className="text-sm text-gray-700 mb-4">
          This t-shirt is crafted from premium-grade, 100% bio-washed cotton — soft, breathable, and made to last.
        </p>
        <div className="bg-gray-100 text-sm p-4 rounded-md text-center">
          <ul className="list-disc list-inside text-gray-800 space-y-1">
            <li>100% Bio-Washed Cotton</li>
            <li>Ultra Soft Finish</li>
            <li>Pre-Shrunk & Durable</li>
            <li>Breathable & Lightweight</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
