"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../redux/slices/productSlice";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { FaStore, FaSeedling } from "react-icons/fa";

const MarketplacePage = () => {
  const dispatch = useDispatch();

  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="text-center mb-12">
        <FaStore className="text-green-500 text-5xl mx-auto mb-4" />
        <h1 className="text-4xl font-bold mb-4">Direct Marketplace</h1>
        <p className="text-lg text-gray-600">
          Connect directly with farmers and buy fresh fruits and vegetables at fair prices.
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <FaSeedling className="text-green-500 text-5xl mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-2">No Products Available</h3>
          <p className="text-gray-600">
            Check back soon for fresh produce from our farmers.
          </p>
        </div>
      )}
    </div>
  );
};

export default MarketplacePage;
