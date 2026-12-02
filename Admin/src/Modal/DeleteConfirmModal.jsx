import React from "react";
import { Trash2, AlertTriangle, X } from "lucide-react";

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, itemName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with a blur for that premium feel */}
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8 text-center">
          {/* Animated Warning Icon */}
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-red-50 mb-6 group">
            <div className="relative">
               <AlertTriangle className="h-10 w-10 text-red-500" />
               {/* Pulse effect */}
               <span className="absolute inset-0 rounded-full h-10 w-10 bg-red-500 animate-ping opacity-20"></span>
            </div>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Confirm Deletion
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Are you sure you want to delete <span className="font-semibold text-gray-800">"{itemName}"</span>? 
            This action is permanent and will remove all associated stock data from the database.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 p-6 bg-gray-50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-100 transition-all active:scale-95"
          >
            No, keep it
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-red-500 rounded-xl hover:bg-red-600 shadow-lg shadow-red-200 transition-all active:scale-95"
          >
            <Trash2 size={16} />
            Yes, delete product
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;