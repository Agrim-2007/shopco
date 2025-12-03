import React from "react";
import { Star, StarHalf } from "lucide-react";

import ProductCard from "./ProductCard";

const ProductSection = ({ title, products }) => {
  return (
    <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto border-b border-gray-100">
      <h2 className="text-3xl md:text-5xl font-black text-center mb-12 uppercase">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
      <div className="text-center mt-12">
        <button className="px-16 py-3 border border-gray-200 rounded-full font-medium hover:bg-black hover:text-white transition-colors">
          View All
        </button>
      </div>
    </section>
  );
};

export default ProductSection;
