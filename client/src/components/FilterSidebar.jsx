import React, { useState } from "react";
import { ChevronUp, ChevronRight, SlidersHorizontal } from "lucide-react";

const FilterSection = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-200 py-6">
      <div
        className="flex justify-between items-center cursor-pointer mb-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="font-bold text-lg">{title}</h3>
        {isOpen ? <ChevronUp size={20} /> : <ChevronRight size={20} />}
      </div>
      {isOpen && <div className="space-y-3">{children}</div>}
    </div>
  );
};

const FilterSidebar = ({ onApply }) => {
  const categories = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];
  const colors = ["Red", "Blue", "Green", "Black", "White", "Yellow", "Orange"];
  const sizes = ["Small", "Medium", "Large", "X-Large"];
  const styles = ["Casual", "Formal", "Party", "Gym"];

  const [priceRange, setPriceRange] = useState([50, 200]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState("");

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleApply = () => {
    onApply({
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      colors: selectedColors,
      sizes: selectedSizes,
      style: selectedStyle,
    });
  };

  return (
    <div className="w-full md:w-64 flex-shrink-0 border border-gray-200 rounded-2xl p-6 h-fit bg-white">
      <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-6">
        <h2 className="font-bold text-xl">Filters</h2>
        <SlidersHorizontal size={20} className="text-gray-400" />
      </div>

      <FilterSection title="Price">
        <div className="px-2">
          <input
            type="range"
            min="0"
            max="500"
            value={priceRange[1]}
            onChange={(e) =>
              setPriceRange([priceRange[0], parseInt(e.target.value)])
            }
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-sm font-medium mt-2">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Colors">
        <div className="flex flex-wrap gap-3">
          {colors.map((color, index) => (
            <div
              key={index}
              onClick={() => toggleColor(color)}
              className={`w-9 h-9 rounded-full cursor-pointer border border-gray-200 flex items-center justify-center ${
                selectedColors.includes(color)
                  ? "ring-2 ring-offset-2 ring-black"
                  : ""
              }`}
              style={{ backgroundColor: color.toLowerCase() }}
            >
              {selectedColors.includes(color) && (
                <span className="text-white text-xs mix-blend-difference">
                  ✓
                </span>
              )}
            </div>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedSizes.includes(size)
                  ? "bg-black text-white"
                  : "bg-[#F0EEED] text-gray-600 hover:bg-gray-200"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Dress Style">
        <div className="space-y-2">
          {styles.map((style) => (
            <div
              key={style}
              onClick={() =>
                setSelectedStyle(style === selectedStyle ? "" : style)
              }
              className={`flex justify-between items-center py-2 cursor-pointer hover:text-black ${
                selectedStyle === style
                  ? "font-bold text-black"
                  : "text-gray-600"
              }`}
            >
              <span>{style}</span>
              <ChevronRight size={16} />
            </div>
          ))}
        </div>
      </FilterSection>

      <button
        onClick={handleApply}
        className="w-full bg-black text-white py-4 rounded-full font-medium mt-4 hover:bg-gray-800 transition-colors"
      >
        Apply Filter
      </button>
    </div>
  );
};

export default FilterSidebar;
