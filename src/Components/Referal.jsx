import React from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom"; // <-- import useNavigate

const ReferralPage = ({ referralData }) => {
  const navigate = useNavigate(); // <-- initialize
  const myReferrals = referralData?.user || [];
  const referralCode = referralData?.user?.[0]?.createRefer || "N/A";
  const referralLink = `${window.location.origin}/signup?ref=${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    toast.success("Referral code copied!");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast.success("Referral link copied!");
  };

  // Navigate to products page
  const goToProducts = () => {
    navigate("/products"); // <-- update with your route
  };

  return (
    <div className="bg-white rounded-xl p-6 w-full max-w-5xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-1">Referrals</h2>
      <p className="text-gray-500 text-sm mb-4">
        Earn points for referrals and redeem them for discounts
      </p>

      {/* Referral Code */}
      <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden mb-4">
        <span className="flex-1 px-3 py-2 font-mono text-lg font-semibold">{referralCode}</span>
        <button onClick={handleCopy} className="bg-gray-200 px-4 py-2 text-sm font-medium">Copy</button>
      </div>

      {/* Referral Link */}
      <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden mb-6">
        <input type="text" readOnly value={referralLink} className="flex-1 px-3 py-2 font-mono text-sm bg-gray-100 border-none" onClick={e => e.target.select()} />
        <button onClick={handleCopyLink} className="bg-gray-200 px-4 py-2 text-sm font-medium">Copy Link</button>
      </div>

      {/* Go to Products Button */}
      <div className="mb-6">
        {/* <button 
          onClick={goToProducts} 
          className="px-4 py-2 bg-green-600 text-white rounded font-medium hover:bg-green-700"
        >
          Go to Products
        </button> */}
      </div>

      {/* Referral Users */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {myReferrals.length > 0 ? myReferrals.map((user, idx) => (
          <div key={user._id || idx} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || "User")}&background=random`}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="font-medium">{user.name || "N/A"}</span>
            </div>
            <span className="text-gray-600">{user.Points || 0} points</span>
          </div>
        )) : (
          <p className="text-gray-500 text-sm">No referrals yet.</p>
        )}
      </div>
    </div>
  );
};

export default ReferralPage;
