import React from "react";
import { ArrowRight, Tag } from "lucide-react";

const OrderSummary = ({
  subtotal,
  discount,
  deliveryFee,
  total,
  onCheckout,
}) => {
  return (
    <div className="border border-gray-200 rounded-2xl p-6 h-fit">
      <h2 className="font-bold text-xl mb-6">Order Summary</h2>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span className="font-bold text-black">${subtotal}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Discount (-20%)</span>
          <span className="font-bold text-red-500">-${discount}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Delivery Fee</span>
          <span className="font-bold text-black">${deliveryFee}</span>
        </div>
        <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
          <span className="font-bold text-black">Total</span>
          <span className="font-bold text-2xl">${total}</span>
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Tag
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Add promo code"
            className="w-full bg-[#F0EEED] rounded-full py-3 pl-12 pr-4 outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>
        <button className="bg-black text-white px-6 rounded-full font-medium hover:bg-gray-800">
          Apply
        </button>
      </div>

      <button
        onClick={onCheckout}
        className="w-full bg-black text-white py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
      >
        Go to Checkout
        <ArrowRight size={20} />
      </button>
    </div>
  );
};

export default OrderSummary;
