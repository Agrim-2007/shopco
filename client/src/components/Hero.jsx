import React from "react";
import heroImage from "../assets/heroImage.png";

const Hero = () => {
  return (
    <section className="bg-[#F2F0F1] pt-10 md:pt-0 px-4 md:px-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between w-full min-h-[600px] md:min-h-[663px]">
        {/* Text Content */}
        <div className="w-full md:w-1/2 space-y-6 md:space-y-8 relative z-10 py-8 md:py-0">
          <h1 className="text-4xl md:text-[64px] font-black leading-[1] text-black uppercase font-integral tracking-tighter">
            Find Clothes <br /> That Matches <br /> Your Style
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-md">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <button className="bg-black text-white px-16 py-4 rounded-full text-base font-medium hover:bg-gray-800 transition-colors w-full md:w-auto">
            Shop Now
          </button>

          <div className="flex flex-wrap gap-6 md:gap-12 pt-4 md:pt-8 justify-center md:justify-start">
            <div>
              <h3 className="text-2xl md:text-4xl font-bold text-black">
                200+
              </h3>
              <p className="text-gray-600 text-xs md:text-sm">
                International Brands
              </p>
            </div>
            <div className="w-px bg-gray-300 h-12 hidden md:block"></div>
            <div>
              <h3 className="text-2xl md:text-4xl font-bold text-black">
                2,000+
              </h3>
              <p className="text-gray-600 text-xs md:text-sm">
                High-Quality Products
              </p>
            </div>
            <div className="w-px bg-gray-300 h-12 hidden md:block"></div>
            <div>
              <h3 className="text-2xl md:text-4xl font-bold text-black">
                30,000+
              </h3>
              <p className="text-gray-600 text-xs md:text-sm">
                Happy Customers
              </p>
            </div>
          </div>
        </div>

        {/* Image Content */}
        <div className="w-full relative h-[400px] flex items-end justify-center md:absolute md:right-0 md:bottom-0 md:w-[94vw] md:h-[79vh] pointer-events-none">
          <img
            src={heroImage}
            alt="Fashion Models"
            className="w-full h-full object-cover object-top md:object-contain md:object-right-bottom pointer-events-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
