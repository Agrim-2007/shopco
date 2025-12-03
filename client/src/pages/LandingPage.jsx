import React, { useState, useEffect } from "react";
import { getProducts } from "../api";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Brands from "../components/Brands";
import ProductSection from "../components/ProductSection";
import BrowseStyle from "../components/BrowseStyle";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

const LandingPage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await getProducts(1, 8); // Fetch 8 products
        setProducts(data.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  const newArrivals = products.slice(0, 4);
  const topSelling = products.slice(4, 8);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main>
        <Hero />
        <Brands />
        <ProductSection title="New Arrivals" products={newArrivals} />
        <ProductSection title="Top Selling" products={topSelling} />
        <BrowseStyle />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
