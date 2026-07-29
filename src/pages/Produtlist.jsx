import React, { useState } from "react";
import Searchfilter from "../components/Searchfilter";
import Categoryfilter from "../components/Categoryfilter";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/Cartcontext";

const Produtlist = () => {
  const { product } = useCart();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterProduct = product.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 md:px-8">
      <Searchfilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Categoryfilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <h2 className="text-2xl font-extrabold px-4 pt-4">
        Featured Gear ({filterProduct.length} Items)
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-6">
        {filterProduct.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}
      </div>
    </div>
  );
};

export default Produtlist;