// import React from 'react'
// import { useParams } from 'react-router-dom'

// function Store({store,listSellers}) {
//   const {seller_id} = useParams()
//   const sillerTarget = listSellers.find(s=> s.id == parseInt(seller_id))
//   console.log(sillerTarget)
//   return (
//     <div>

//     </div>
//   )
// }

// export default Store

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Star,
  Share2,
  MessageCircle,
  ChevronDown,
  AlertCircle,
  ShoppingCart,
  Filter,
  ShieldCheck,
  Clock,
  Award,
  ShoppingBag,
} from "lucide-react";
import Cookies from "js-cookie";
import { motion, AnimatePresence } from "framer-motion";

const SellerStore = ({ store, listSellers, listProducts, setAddOrderItem }) => {
  const { seller_id } = useParams();
  const [sortBy, setSortBy] = useState("recommended");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [seller_id]);

  const sellerInfo = seller_id
    ? listSellers.find((s) => s.id === Number(seller_id))
    : null;
  const productsTargets = sellerInfo
    ? listProducts.filter((p) => p.seller_id === sellerInfo.id)
    : [];
  console.log(productsTargets);

  function handelAdd(idProduct) {
    const productOrder = productsTargets.find((p) => p.id === idProduct);

    if (!productOrder) return;

    const newItem = {
      id: crypto.randomUUID(),
      order_id: null,
      product_id: productOrder.id,
      quantity: 1,
      total: Number(productOrder.price),
    };

    setAddOrderItem((prev) => {
      const updated = [...prev, newItem];

      const grouped = Object.values(
        updated.reduce((acc, item) => {
          if (!acc[item.product_id]) {
            acc[item.product_id] = {
              id: crypto.randomUUID(),
              order_id: null,
              product_id: item.product_id,
              quantity: 0,
              total: 0,
            };
          }

          acc[item.product_id].quantity += item.quantity;
          acc[item.product_id].total += Number(item.total);

          return acc;
        }, {})
      );

      Cookies.set("ordersItems", JSON.stringify(grouped), { expires: 7 });

      return grouped;
    });
  }

  if (!sellerInfo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-4 bg-gray-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 max-w-md w-full"
        >
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
            <AlertCircle size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Seller Not Found
          </h2>
          <p className="text-gray-500 mb-8">
            The store you are looking for is currently unavailable or does not
            exist.
          </p>
          <Link
            to="/marketplace"
            className="block w-full py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
          >
            Return to Marketplace
          </Link>
        </motion.div>
      </div>
    );
  }

  // Sorting Logic
  const sortedProducts = [...productsTargets].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0); // High to Low
      default:
        return 0; // Recommended (default order)
    }
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* ---------------- Hero Section ---------------- */}
      <div className="relative h-[400px] md:h-[500px] w-full group overflow-hidden">
        <img
          src={`http://127.0.0.1:8000${sellerInfo.banner}`}
          alt="Seller Banner"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-gray-50/90 md:to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 -mt-32 md:-mt-40 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/80 backdrop-blur-md md:bg-white rounded-3xl shadow-xl border border-white/50 md:border-gray-100 p-6 md:p-10"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            {/* Logo */}
            <div className="relative flex-shrink-0 mx-auto md:mx-0">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
                <img
                  src={`http://127.0.0.1:8000${sellerInfo.logo}`}
                  alt={sellerInfo.store_name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="absolute bottom-1 right-1 bg-emerald-500 text-white p-2 rounded-full border-4 border-white shadow-sm"
                title="Verified Seller"
              >
                <ShieldCheck size={20} />
              </div>
            </div>

            {/* Info */}
            <div className="flex-grow text-center md:text-left space-y-3">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                  {sellerInfo.store_name}
                </h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-2 text-gray-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <MapPin size={18} className="text-emerald-600" />
                    <span>{sellerInfo.address}</span>
                  </div>
                  <div className="hidden md:block w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="flex items-center gap-1.5">
                    <Star size={18} className="text-amber-400 fill-amber-400" />
                    <span className="text-gray-900 font-bold">
                      {sellerInfo.rating}
                    </span>
                    <span className="text-gray-400 text-sm font-normal">
                      ({sellerInfo.reviews} {store.reviews})
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wide">
                  <Award size={14} /> Certified Organic
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wide">
                  <Clock size={14} /> Responds in 1hr
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex w-full md:w-auto gap-3 mt-2 md:mt-0">
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-100 hover:border-emerald-100 text-gray-700 font-bold rounded-xl hover:bg-emerald-50 hover:text-emerald-700 transition-all shadow-sm">
                <Share2 size={18} />{" "}
                <span className="hidden md:inline">{store.share}</span>
              </button>
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 transform hover:-translate-y-0.5">
                <MessageCircle size={18} /> {store.contact}
              </button>
            </div>
          </div>

          {/* About Text */}
          <div className="mt-10 border-t border-gray-100 pt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
              {store.about}
            </h3>
            <p className="text-gray-600 leading-relaxed max-w-4xl">
              {sellerInfo.description}
            </p>
          </div>
        </motion.div>
      </div>

      {/* ---------------- Content Grid ---------------- */}
      <div className="container mx-auto px-4 md:px-8">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {store.products}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Showing {productsTargets.length} items from {sellerInfo.storeName}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 px-3 py-2 text-gray-500 border-r border-gray-100">
              <Filter size={16} />
              <span className="text-sm font-medium hidden md:inline">
                {store.sort_by}
              </span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-sm font-semibold text-gray-700 py-1 pr-8 pl-2 focus:outline-none cursor-pointer w-full sm:w-auto"
            >
              <option value="recommended">{store.sort_opts.rec}</option>
              <option value="rating">{store.sort_opts.rated}</option>
              <option value="price-low">{store.sort_opts.low}</option>
              <option value="price-high">{store.sort_opts.high}</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {sortedProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <Link
                  to={`/products_item/${product.id}`}
                  className="block h-full w-full"
                >
                  <img
                    src={`http://127.0.0.1:8000${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                </Link>

                {/* Badges */}
                {product.rating && product.rating >= 4.8 && (
                  <div className="absolute top-3 left-3 bg-amber-400 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1">
                    <Star size={10} fill="currentColor" /> {store.top_rated}
                  </div>
                )}

                {/* Quick Add Overlay (Desktop) */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent hidden md:flex justify-end">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      handelAdd(product.id);
                    }}
                    className="bg-white text-emerald-700 hover:bg-emerald-600 hover:text-white p-3 rounded-full shadow-lg transition-colors"
                    title={store.add_cart}
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-1 rounded-md">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1 text-amber-400">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-bold text-gray-700">
                      {product.rating || "-"}
                    </span>
                  </div>
                </div>

                <Link
                  to={`/products_item/${product.id}`}
                  className="block mb-2"
                >
                  <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-emerald-700 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                </Link>

                <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
                  {product.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-50 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-medium">
                      Price
                    </span>
                    <span className="text-xl font-bold text-emerald-700">
                      {product.price}{" "}
                      <span className="text-xs font-normal text-gray-500">
                        MAD
                      </span>
                    </span>
                  </div>

                  {/* Mobile Add Button (Always visible) */}
                  <button
                    onClick={() => handelAdd(product.id)}
                    className="md:hidden bg-emerald-50 text-emerald-700 hover:bg-emerald-100 p-3 rounded-full transition-colors"
                  >
                    <ShoppingCart size={20} />
                  </button>

                  {/* Desktop Text Button */}
                  <button
                    onClick={() => handelAdd(product.id)}
                    className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-emerald-600 hover:text-emerald-800 transition-colors"
                  >
                    {store.add_cart} <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm mt-6">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
              <ShoppingBag size={32} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              No products found
            </h3>
            <p className="text-gray-500">
              This seller hasn't listed any products yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerStore;
