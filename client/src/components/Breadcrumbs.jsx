import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const Breadcrumbs = ({ category }) => {
  return (
    <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
      <Link to="/" className="hover:text-black">
        Home
      </Link>
      <ChevronRight size={16} />
      <span className="text-black font-medium">{category || "Shop"}</span>
    </nav>
  );
};

export default Breadcrumbs;
