import React from "react";
import { Star, StarHalf } from "lucide-react";

import { Link } from "react-router-dom";

const ProductCard = ({
  id,
  image,
  name,
  title,
  rating,
  price,
  originalPrice,
  discount,
}) => {
  return (
    <Link to={`/products/${id}`} className="cursor-pointer group block">
      <div className="bg-[#F0EEED] rounded-2xl p-4 mb-4 relative overflow-hidden">
        <img
          src={image}
          alt={name || title}
          className="w-full h-64 object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <h3 className="font-bold text-lg mb-1">{name || title}</h3>
      <div className="flex items-center gap-2 mb-2">
        <div className="flex text-black mb-2">
          {[...Array(Math.floor(rating))].map((_, i) => (
            <Star key={i} size={16} fill="currentColor" />
          ))}
          {rating % 1 !== 0 && <StarHalf size={16} fill="currentColor" />}
        </div>
        <span className="text-sm text-gray-500">{rating}/5</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-bold text-xl">${price}</span>
        {originalPrice && (
          <span className="text-gray-400 line-through font-bold">
            ${originalPrice}
          </span>
        )}
        {discount && (
          <span className="bg-red-100 text-red-500 text-xs font-medium px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
