import React from "react";

const Brands = () => {
  const brands = ["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"];

  return (
    <div className="bg-black py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-0">
        {brands.map((brand) => (
          <span
            key={brand}
            className="text-white text-2xl md:text-4xl font-serif tracking-widest opacity-90 hover:opacity-100 transition-opacity cursor-pointer"
            style={{ fontFamily: brand === "VERSACE" ? "serif" : "sans-serif" }} // Simple font differentiation
          >
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Brands;
