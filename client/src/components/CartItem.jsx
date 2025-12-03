import React from "react";
import { Trash2, Minus, Plus } from "lucide-react";

const CartItem = ({
  image,
  title,
  size,
  color,
  price,
  quantity,
  onRemove,
  onUpdateQuantity,
}) => {
  return (
    <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
      <div className="w-24 h-24 bg-[#F0EEED] rounded-lg overflow-hidden flex-shrink-0">
        <img src={image} alt={title} className="w-full h-full object-contain" />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-base md:text-lg mb-1">{title}</h3>
            <p className="text-sm text-gray-500">
              Size: <span className="text-gray-500">{size}</span>
            </p>
            <p className="text-sm text-gray-500">
              Color: <span className="text-gray-500">{color}</span>
            </p>
          </div>
          <button
            onClick={onRemove}
            className="text-red-500 hover:text-red-600 p-1"
          >
            <Trash2 size={20} />
          </button>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-bold text-xl">${price}</span>
          <div className="flex items-center bg-[#F0EEED] rounded-full px-3 py-1">
            <button
              onClick={() => onUpdateQuantity(quantity - 1)}
              className="p-1 hover:text-gray-600"
            >
              <Minus size={16} />
            </button>
            <span className="mx-4 font-medium">{quantity}</span>
            <button
              onClick={() => onUpdateQuantity(quantity + 1)}
              className="p-1 hover:text-gray-600"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
