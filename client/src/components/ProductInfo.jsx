import React, { useState } from "react";
import { Star, StarHalf, Minus, Plus } from "lucide-react";

const ProductInfo = ({
  title,
  rating,
  price,
  originalPrice,
  discount,
  description,
  onAddToCart,
}) => {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState("Large");
  const [quantity, setQuantity] = useState(1);

  const colors = ["bg-[#4F4631]", "bg-[#314F4A]", "bg-[#31344F]"];
  const sizes = ["Small", "Medium", "Large", "X-Large"];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-4xl font-black uppercase mb-2">{title}</h1>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(Math.floor(rating))].map((_, i) => (
              <Star key={i} size={20} fill="currentColor" />
            ))}
            {rating % 1 !== 0 && <StarHalf size={20} fill="currentColor" />}
          </div>
          <span className="text-sm text-gray-500">{rating}/5</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-bold text-3xl">${price}</span>
          {originalPrice && (
            <span className="text-gray-300 line-through font-bold text-3xl">
              ${originalPrice}
            </span>
          )}
          {discount && (
            <span className="bg-red-100 text-red-500 text-sm font-medium px-3 py-1 rounded-full">
              -{discount}%
            </span>
          )}
        </div>
      </div>

      <p className="text-gray-600 leading-relaxed">{description}</p>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-gray-500 text-sm mb-4">Select Colors</h3>
        <div className="flex gap-3">
          {colors.map((color, index) => (
            <button
              key={index}
              className={`w-9 h-9 rounded-full ${color} flex items-center justify-center transition-transform hover:scale-110`}
              onClick={() => setSelectedColor(index)}
            >
              {selectedColor === index && (
                <span className="text-white text-lg">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-gray-500 text-sm mb-4">Choose Size</h3>
        <div className="flex flex-wrap gap-3">
          {sizes.map((size) => (
            <button
              key={size}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                selectedSize === size
                  ? "bg-black text-white"
                  : "bg-[#F0EEED] text-gray-600 hover:bg-gray-200"
              }`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6 flex gap-4">
        <div className="flex items-center bg-[#F0EEED] rounded-full px-4 py-3 gap-4">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-1 hover:text-black text-gray-600"
          >
            <Minus size={20} />
          </button>
          <span className="font-medium w-4 text-center">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="p-1 hover:text-black text-gray-600"
          >
            <Plus size={20} />
          </button>
        </div>
        <button
          onClick={() =>
            onAddToCart(selectedSize, colors[selectedColor], quantity)
          }
          className="flex-1 bg-black text-white rounded-full font-medium py-3 hover:bg-gray-800 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;
