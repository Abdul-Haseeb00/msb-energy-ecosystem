import { X } from "lucide-react";

const ToggleVisibilityModal = ({ product, onClose, onConfirm }) => {
  const nextState = !product.isActive;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm mx-4 p-6 relative text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          {nextState ? "Enable" : "Disable"} Product?
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Are you sure you want to {nextState ? "show" : "hide"}{" "}
          <strong>{product.name}</strong> to customers?
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onClose}
            className="px-5 py-2 border border-gray-200 rounded-lg text-sm font-semibold text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(product._id, nextState)}
            className={`px-5 py-2 rounded-lg text-sm font-semibold text-white ${
              nextState ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {nextState ? "Enable" : "Disable"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ToggleVisibilityModal;