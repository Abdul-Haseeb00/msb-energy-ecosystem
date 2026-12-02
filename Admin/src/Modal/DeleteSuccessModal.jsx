import React from "react";
import { CheckCircle, X } from "lucide-react";

const DeleteSuccessModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Matching Glassmorphism Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card - Matching shape and animation */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all animate-in fade-in zoom-in duration-200">
        
        {/* Subtle Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-10 text-center">
          {/* Animated Success Icon - Matching the weight of the warning icon */}
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-50 mb-6 relative">
            <div className="relative z-10">
               <CheckCircle className="h-12 w-12 text-green-500" />
               {/* Slow Green Pulse */}
               <span className="absolute inset-0 rounded-full h-12 w-12 bg-green-500 animate-pulse opacity-20"></span>
            </div>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Deletion Successful
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed px-4">
            The product has been permanently removed from your inventory and database.
          </p>
        </div>

        {/* Action Button - A satisfying 'Acceptance' button */}
        <div className="flex p-6 bg-gray-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="flex-1 text-center px-4 py-3 text-sm font-medium text-white bg-green-500 rounded-xl hover:bg-green-600 shadow-lg shadow-green-200 transition-all active:scale-95"
          >
            Okay, thanks
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteSuccessModal;