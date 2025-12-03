import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import FilterSidebar from "../components/FilterSidebar";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import { ChevronDown } from "lucide-react";
import { getProducts } from "../api";

const ProductListPage = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const pageTitle = searchQuery
    ? `Search results for "${searchQuery}"`
    : category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : "Shop";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    fetchProducts(currentPage, searchQuery, category, filters);
  }, [currentPage, searchQuery, category, filters]);

  const fetchProducts = async (page, search, cat, currentFilters = {}) => {
    try {
      setLoading(true);
      const { data } = await getProducts(page, 10, search, cat, currentFilters); // Pass category
      setProducts(data.data);
      setTotalPages(data.totalPages);
      setTotalProducts(data.total);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterApply = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        <Breadcrumbs category={pageTitle} />

        <div className="flex flex-col md:flex-row gap-8">
          <FilterSidebar onApply={handleFilterApply} />

          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold">{pageTitle}</h1>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <span>
                  Showing {(currentPage - 1) * 10 + 1}-
                  {Math.min(currentPage * 10, totalProducts)} of {totalProducts}{" "}
                  Products
                </span>
                <div className="hidden md:flex items-center gap-1 ml-4 cursor-pointer">
                  <span>Sort by:</span>
                  <span className="font-medium text-black">Most Popular</span>
                  <ChevronDown size={16} />
                </div>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} {...product} />
                  ))}
                </div>

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductListPage;
