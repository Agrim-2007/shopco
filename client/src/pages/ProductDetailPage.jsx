import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import ProductImageGallery from "../components/ProductImageGallery";
import ProductInfo from "../components/ProductInfo";
import ReviewsSection from "../components/ReviewsSection";
import ProductSection from "../components/ProductSection";
import { getProduct } from "../api";
import { useCart } from "../context/CartContext";

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProduct(id);
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = (size, color, quantity) => {
    addToCart(product, quantity, size, color);
    alert("Added to cart!");
  };

  const recommendedProducts = [
    {
      image:
        "https://images.unsplash.com/photo-1620799140408-ed5341cd2431?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Polo with Contrast Trims",
      rating: 4.0,
      price: 212,
      originalPrice: 242,
      discount: 20,
    },
    {
      image:
        "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Gradient Graphic T-shirt",
      rating: 3.5,
      price: 145,
    },
    {
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Polo with Tipping Details",
      rating: 4.5,
      price: 180,
    },
    {
      image:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Black Striped T-shirt",
      rating: 5.0,
      price: 120,
      originalPrice: 150,
      discount: 30,
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex justify-center items-center">
        <p>Product not found</p>
      </div>
    );
  }

  // Ensure images is an array
  const productImages = product.image ? [product.image] : [];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <Breadcrumbs category="Shop" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <ProductImageGallery images={productImages} />
          <ProductInfo {...product} onAddToCart={handleAddToCart} />
        </div>

        <div className="border-b border-gray-200 mb-8">
          <div className="flex justify-around">
            <button className="pb-4 border-b-2 border-transparent text-gray-500 font-medium px-4">
              Product Details
            </button>
            <button className="pb-4 border-b-2 border-black text-black font-medium px-4">
              Rating & Reviews
            </button>
            <button className="pb-4 border-b-2 border-transparent text-gray-500 font-medium px-4">
              FAQs
            </button>
          </div>
        </div>

        <ReviewsSection />

        <div className="mt-16">
          <ProductSection
            title="You might also like"
            products={recommendedProducts}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
