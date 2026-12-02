import React, { useState } from "react";
import { Heart } from "lucide-react";
import { useAuth } from "../../context/authContext";
import { addToWishlist, removeFromWishlist } from "../../API/wishlistAPI";

const WishlistButton = ({ productId, isInitiallyInWishlist = false }) => {
  const { isAuthenticated } = useAuth();
  const [inWishlist, setInWishlist] = useState(isInitiallyInWishlist);
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    if (!isAuthenticated) {
      alert("Please login to add items to wishlist");
      return;
    }
    setLoading(true);
    try {
      if (inWishlist) {
        await removeFromWishlist(productId);
        setInWishlist(false);
      } else {
        await addToWishlist(productId);
        setInWishlist(true);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Action failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`p-2 rounded-full transition ${
        inWishlist
          ? "bg-red-500 text-white"
          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
    >
      <Heart size={20} fill={inWishlist ? "white" : "none"} />
    </button>
  );
};

export default WishlistButton;