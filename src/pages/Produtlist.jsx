import React from "react";
import Searchfilter from "../components/Searchfilter";
import Categoryfilter from "../components/Categoryfilter";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/Cartcontext";

const Produtlist = () => {
  const { product } = useCart();

  return (
    <div className="container mx-auto px-4 md:px-8">
      <Searchfilter />
      <Categoryfilter />

      <h2 className="text-2xl font-extrabold px-4 pt-4">
        Feature Gear ({product.length} Items)
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-6">
        {product.map((item) => (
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