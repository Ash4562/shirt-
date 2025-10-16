// src/components/AddressComponent.jsx
import React, { useState, useEffect } from "react";
import { IoLocationOutline } from "react-icons/io5";
import { CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import {
  useGetUserProfileQuery,
  useAddAddressMutation,
  useDeleteAddressMutation,
} from "../Redux/api/addressApiSlice";

const AddressComponent = ({
  selectedAddressId,
  setSelectedAddressId,
  showAllAddresses,
  setShowAllAddresses,
  addressData,
  setAddressData,
  showModal,
  setShowModal,
  userId,
}) => {
  const { data: userProfile, isLoading: addrLoading, refetch } =
    useGetUserProfileQuery(userId);

  const [addAddress] = useAddAddressMutation();
  const [deleteAddress] = useDeleteAddressMutation();

  useEffect(() => {
    if (userProfile?.Address?.length > 0 && !selectedAddressId) {
      setSelectedAddressId(userProfile.Address[0]._id);
    }
  }, [userProfile, selectedAddressId, setSelectedAddressId]);

  const handleSelectAddress = (id) => {
    setSelectedAddressId(id);
    setShowAllAddresses(false);
  };

  const handleDeleteAddress = async (id) => {
    if (window.confirm("Delete this address?")) {
      try {
        await deleteAddress(id).unwrap();
        if (selectedAddressId === id) {
          setSelectedAddressId("");
        }
        refetch();
        toast.success("Address deleted successfully");
      } catch (err) {
        console.error(err);
        toast.error("Failed to delete address");
      }
    }
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    try {
      const payload = { userId, ...addressData };
      const res = await addAddress(payload).unwrap();

      if (res?.address?._id) {
        setSelectedAddressId(res.address._id);
      } else {
        await refetch();
      }

      setShowModal(false);
      toast.success("Address saved successfully");
    } catch (err) {
      console.error("Error saving address:", err);
      toast.error("Failed to save address");
    }
  };

  return (
    <div className="mt-6 border-t pt-4">
      <h3 className="font-bold mb-4">Delivery Address</h3>

      {addrLoading ? (
        <p className="text-sm text-gray-500 py-2">Loading addresses...</p>
      ) : userProfile?.Address?.length > 0 ? (
        <>
          {selectedAddressId && (
            <div className="border rounded-md p-3 bg-gray-50 mb-4">
              <div className="flex items-start gap-2 mb-2">
                <IoLocationOutline className="text-lg mt-1 text-gray-600" />
                <div>
                  <p className="font-medium">
                    {userProfile?.Address?.find(
                      (a) => a._id === selectedAddressId
                    )?.homeOrFlat}
                  </p>
                  <p className="text-sm text-gray-600">
                    {userProfile?.Address?.find(
                      (a) => a._id === selectedAddressId
                    )?.areaOrLocality}
                  </p>
                  <p className="text-sm text-gray-600">
                    Pincode:{" "}
                    {userProfile?.Address?.find(
                      (a) => a._id === selectedAddressId
                    )?.pincode}
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center mt-2">
                <button
                  onClick={() => setShowAllAddresses(!showAllAddresses)}
                  className="text-blue-600 text-sm"
                >
                  {showAllAddresses ? "Hide Addresses" : "Change Address"}
                </button>
                <button
                  onClick={() => handleDeleteAddress(selectedAddressId)}
                  className="text-red-600 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          )}

          {showAllAddresses && (
            <div className="space-y-3 mb-4">
              {userProfile.Address.map((addr) => (
                <div
                  key={addr._id}
                  className={`border rounded-md p-3 flex justify-between items-center cursor-pointer ${
                    selectedAddressId === addr._id
                      ? "bg-green-50 border-green-500"
                      : "bg-white"
                  }`}
                  onClick={() => handleSelectAddress(addr._id)}
                >
                  <div className="flex items-start gap-2">
                    <IoLocationOutline className="text-lg text-gray-600" />
                    <div>
                      <p className="text-sm font-medium">{addr.homeOrFlat}</p>
                      <p className="text-xs text-gray-500">
                        {addr.areaOrLocality}
                      </p>
                    </div>
                  </div>
                  {selectedAddressId === addr._id && (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="text-sm text-gray-500 mb-4">
          No addresses found. Please add an address.
        </p>
      )}

      {/* Add Address Button */}
      <button
        onClick={() => setShowModal(true)}
        className="flex-1 bg-black border border-black text-white rounded-full text-lg font-medium hover:bg-gray-800 flex items-center justify-center gap-2"
      >
        Add Address
      </button>

      {/* Modal for Adding Address */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-md p-6 w-full max-w-md">
            <h2 className="text-lg font-bold mb-4">Add Address</h2>
            <form onSubmit={handleSaveAddress} className="space-y-3">
              <input
                type="text"
                placeholder="Home/Flat"
                value={addressData.homeOrFlat}
                onChange={(e) =>
                  setAddressData({ ...addressData, homeOrFlat: e.target.value })
                }
                className="border px-3 py-2 w-full"
              />
              <input
                type="text"
                placeholder="Area/Locality"
                value={addressData.areaOrLocality}
                onChange={(e) =>
                  setAddressData({
                    ...addressData,
                    areaOrLocality: e.target.value,
                  })
                }
                className="border px-3 py-2 w-full"
              />
              <input
                type="text"
                placeholder="Pincode"
                value={addressData.pincode}
                onChange={(e) =>
                  setAddressData({ ...addressData, pincode: e.target.value })
                }
                className="border px-3 py-2 w-full"
              />
              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-black text-white rounded">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressComponent;
