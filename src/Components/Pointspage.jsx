import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useGetReferralQuery } from "../Redux/api/ReferralApi";
import { toast } from "react-toastify";

const PointsPage = () => {
  const [activeTab, setActiveTab] = useState("earned");
  const [showRedeem, setShowRedeem] = useState(false);
  const [redeemPoints, setRedeemPoints] = useState("");

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const points = parseInt(searchParams.get("points")) || 0;

  const { data, isLoading, isError } = useGetReferralQuery();

  const handleRedeemClick = () => {
    if (points > 0) {
      setShowRedeem(true);
    } else {
      toast.error("You don't have enough points to redeem.");
    }
  };

const handleConfirmRedeem = () => {
  const numPoints = parseInt(redeemPoints) || 0;

  if (numPoints <= 0) {
    toast.error("Enter a valid number of points.");
    return;
  }
  if (numPoints > points) {
    toast.error("You cannot redeem more points than you have.");
    return;
  }

  // TODO: API call to redeem points here
  toast.success(`Successfully redeemed ${numPoints} points 🎉`);

  // Update points locally
  searchParams.set("points", points - numPoints);
  window.history.replaceState({}, "", `${location.pathname}?${searchParams}`);

  setShowRedeem(false);
  setRedeemPoints("");
};

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-6xl">
        {/* Top Card */}
        <div className="bg-black p-6 rounded-2xl text-white shadow-lg flex justify-between items-center">
          <div>
            <p className="text-sm opacity-80">Available Points</p>
            <h1 className="text-4xl font-bold">{points}</h1>
          </div>
          <button
            onClick={handleRedeemClick}
            disabled={points === 0}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              points > 0
                ? "bg-white text-black hover:bg-gray-100"
                : "bg-white text-black cursor-not-allowed"
            }`}
          >
            Use Points
          </button>
        </div>

        {/* Redeem Section */}
        {showRedeem && (
          <div className="bg-white mt-4 p-4 rounded-xl shadow border">
            <h3 className="font-semibold mb-2">Redeem Your Points</h3>
            <input
              type="number"
              value={redeemPoints}
              onChange={(e) => setRedeemPoints(e.target.value)}
              placeholder="Enter points to redeem"
              className="border px-3 py-2 rounded w-full mb-3"
              max={points}
            />
            <p className="text-sm text-gray-500 mb-3">
              You have <strong>{points}</strong> points available.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleConfirmRedeem}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Confirm
              </button>
              <button
                onClick={() => setShowRedeem(false)}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white p-4 rounded-2xl mt-4">
          <div className="flex border-b border-gray-200 mb-4">
            <button
              onClick={() => setActiveTab("earned")}
              className={`flex-1 py-2 font-semibold ${
                activeTab === "earned"
                  ? "border-b-2 border-black text-black pb-2"
                  : "text-gray-500"
              }`}
            >
              Points Earned
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`flex-1 py-2 font-semibold ${
                activeTab === "orders"
                  ? "border-b-2 border-black text-black pb-2"
                  : "text-gray-500"
              }`}
            >
              Order History
            </button>
          </div>

          {/* Loading & Error */}
          {isLoading && <p className="text-center text-gray-500">Loading...</p>}
          {isError && (
            <p className="text-center text-red-500">
              Failed to load referral data.
            </p>
          )}

          {/* Tab Content */}
          {!isLoading && !isError && (
            <>
              {activeTab === "earned" && (
                <div>
                  {data?.referrals?.length > 0 ? (
                    data.referrals.map((ref, idx) => (
                      <div
                        key={idx}
                        className="flex items-center mb-4 border-b pb-2"
                      >
                        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700">
                          {ref.name?.[0]?.toUpperCase() || "U"}
                        </div>
                        <div className="ml-3">
                          <p className="font-semibold">{ref.name}</p>
                          <p className="text-sm text-gray-500">
                            Earned {ref.points} points
                          </p>
                        </div>
                        <span className="ml-auto text-green-500 font-bold">
                          +{ref.points}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500">
                      No referral points earned yet.
                    </p>
                  )}
                </div>
              )}

              {activeTab === "orders" && (
                <div>
                  {data?.orders?.length > 0 ? (
                    data.orders.map((order, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between mb-4 border-b pb-2"
                      >
                        <p className="font-semibold">Order #{order.id}</p>
                        <span className="text-red-500 font-bold">
                          -{order.pointsUsed}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500">
                      No orders found.
                    </p>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PointsPage;
