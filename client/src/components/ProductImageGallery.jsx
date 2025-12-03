import React, { useState } from "react";

const ProductImageGallery = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
        {images.map((image, index) => (
          <div
            key={index}
            className={`w-20 h-20 md:w-32 md:h-32 rounded-2xl overflow-hidden cursor-pointer border-2 ${
              selectedImage === image ? "border-black" : "border-transparent"
            }`}
            onClick={() => setSelectedImage(image)}
          >
            <img
              src={image}
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      <div className="flex-1 bg-[#F0EEED] rounded-2xl overflow-hidden">
        <img
          src={selectedImage}
          alt="Product Main"
          className="w-full h-full object-contain mix-blend-multiply max-h-[500px]"
        />
      </div>
    </div>
  );
};

export default ProductImageGallery;
