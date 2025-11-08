"use client";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/app/store";
import { useEffect, useState, useMemo } from "react";
import Card from "@/components/Card";
import { IProduct } from "@/types/IProduct";
import { categories as baseCategories } from "@/assets/categories";

const Products = () => {
  const reduxData = useSelector((state: RootState) => state.Product.data);

  const [products, setProducts] = useState<IProduct[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  useEffect(() => {
    if (reduxData && Array.isArray(reduxData)) {
      setProducts(reduxData);
    }
  }, [reduxData]);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (category === "Liked") {
      filtered = filtered.filter((item) => item.isLiked);
    } else if (category !== "All") {
      filtered = filtered.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (searchTerm.trim()) {
      filtered = filtered.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [products, searchTerm, category]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const allCategories = ["All", "Liked", ...baseCategories];

  return (
    <div className="w-full flex items-center pt-4 flex-col gap-8">
      <div className="w-full flex justify-center px-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="border rounded-lg px-4 py-2 w-full md:w-96 sm:w-1/2 focus:outline-none focus:ring-1 focus:ring-black transition"
        />
      </div>
      <div className="flex gap-2 md:gap-4 overflow-x-auto flex-nowrap w-full px-2 sm:justify-center">
        {allCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat);
              setCurrentPage(1);
            }}
            className={`border px-3 py-1.5 rounded-lg transition cursor-pointer whitespace-nowrap ${
              category === cat
                ? "bg-black text-white border-black"
                : "hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-8">
        {paginatedProducts.length > 0 ? (
          paginatedProducts.map((product) => (
            <Card key={product.id} {...product} />
          ))
        ) : (
          <p className="text-2xl">Product not found</p>
        )}
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pb-8 flex-wrap">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`border px-3 py-1.5 rounded-lg transition cursor-pointer ${
              currentPage === 1
                ? "opacity-40 cursor-not-allowed"
                : "hover:bg-gray-100"
            }`}
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => {
            const page = i + 1;
            return (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`border px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  page === currentPage
                    ? "bg-black text-white border-black"
                    : "hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            );
          })}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`border px-3 py-1.5 rounded-lg transition cursor-pointer ${
              currentPage === totalPages
                ? "opacity-40 cursor-not-allowed"
                : "hover:bg-gray-100"
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
