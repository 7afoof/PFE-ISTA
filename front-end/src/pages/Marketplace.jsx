// import { motion } from "framer-motion";
// import React, { useState,useEffect } from "react";
// import { Filter } from "lucide-react";
// import { useSearchParams , Link} from "react-router-dom";

// function Marketplace({ marketplace, listProducts, listSellers }) {
//   // const [categorySellect, setCategorySellect] = useState("");
//   // let products;
//   // if (categorySellect) {
//   //   products = listProducts.filter((item) => item.category === categorySellect);
//   // } else {
//   //   products = listProducts;
//   // }

//   const [searchParams, setSearchParams] = useSearchParams();
//   const initialSearch = searchParams.get("search") || "";

//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [searchTerm, setSearchTerm] = useState(initialSearch);

//   useEffect(() => {
//     const query = searchParams.get("search");
//     if (query !== null) {
//       setSearchTerm(query);
//     } else {
//       setSearchTerm("");
//     }
//   }, [searchParams]);

//   const handleSearchChange = (e) => {
//     const value = e.target.value;
//     setSearchTerm(value);

//     if (value) {
//       setSearchParams({ search: value });
//     } else {
//       setSearchParams({});
//     }
//   };

//   const clearSearch = () => {
//     setSearchTerm("");
//     setSearchParams({});
//   };

//   const filteredProducts = listProducts.filter((product) => {
//     const matchesCategory =
//       selectedCategory === "All" || product.category === selectedCategory;

//     const matchesSearch =
//       product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       listSellers.find((itemseller) => product.seller_id === itemseller.id)?.store_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       product.category.toLowerCase().includes(searchTerm.toLowerCase())

//     return matchesCategory && matchesSearch;
//   });

//   return (
//     <>
//       <section className="relative bg-emerald-950 py-32 overflow-hidden text-center text-white">
//         {/* Subtle geometric pattern */}
//         <div
//           className="absolute inset-0 opacity-10"
//           style={{
//             backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
//             backgroundSize: "40px 40px",
//           }}
//         ></div>
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-950/80"></div>

//         <div className="relative container mx-auto px-6 z-10">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="text-4xl md:text-5xl font-bold mb-4">{}</h1>
//             <p className="text-emerald-200 text-lg md:text-xl max-w-2xl mx-auto">
//               {}
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       <div>
//         <div>
//           <h1>{marketplace.title}</h1>
//           <input type="text" placeholder={marketplace.search_placeholder} value={searchTerm} onChange={(e)=>handleSearchChange(e)} />
//           <Filter className="h-5 w-5 text-gray-500" />
//           <button
//             onClick={() => {
//               setSelectedCategory(marketplace.categories.all);
//             }}
//           >
//             {marketplace.categories.all}
//           </button>
//           <button
//             onClick={() => {
//               setSelectedCategory(marketplace.categories.health);
//             }}
//           >
//             {marketplace.categories.health}
//           </button>
//           <button
//             onClick={() => {
//               setSelectedCategory(marketplace.categories.spices);
//             }}
//           >
//             {marketplace.categories.spices}
//           </button>
//           <button
//             onClick={() => {
//               setSelectedCategory(marketplace.categories.food);
//             }}
//           >
//             {marketplace.categories.food}
//           </button>
//           <button
//             onClick={() => {
//               setSelectedCategory(marketplace.categories.drank);
//             }}
//           >
//             {marketplace.categories.drank}
//           </button>
//           <button
//             onClick={() => {
//               setSelectedCategory(marketplace.categories.supplements);
//             }}
//           >
//             {marketplace.categories.supplements}
//           </button>
//         </div>

//         <div>
//           {filteredProducts.length > 0 ? (
//             filteredProducts.map((item) => (
//               <div>
//                 <Link to={`/products_tem/${item.id}`}><img src={item.image} alt={`image ${item.name}`} /></Link>
//                 <p>
//                   {
//                     listSellers.find(
//                       (itemseller) => item.seller_id === itemseller.id
//                     )?.store_name
//                   }
//                 </p>
//                 <p>{item.category}</p>
//                 <Link to={`/products_item/${item.id}`}><p>{item.name}</p></Link>
//                 <p>{item.description}</p>
//                 <div>
//                   <p>{item.price} MAD</p>
//                   <button>{marketplace.add}</button>
//                 </div>
//                 <p>
//                   <Link to={`/store/${item.seller_id}`}>
//                     {marketplace.visit_store}
//                   </Link>
//                 </p>
//               </div>
//             ))
//           ) : (
//             <div>
//               <h3>{marketplace.no_results}</h3>
//               <p>{marketplace.no_results_desc}</p>
//               <button onClick={clearSearch}>{marketplace.clear}</button>
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

// export default Marketplace;

import { motion, AnimatePresence } from "framer-motion";
import React, { useState, useEffect } from "react";
import { Filter, Search, X } from "lucide-react";
import { useSearchParams, Link, Navigate, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

function Marketplace({
  marketplace,
  listProducts,
  listSellers,
  isLogin,
  addOrderItem,
  setAddOrderItem,
  setCartCount,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const navigate = useNavigate();

  useEffect(() => {
    const query = searchParams.get("search");
    if (query !== null) {
      setSearchTerm(query);
    } else {
      setSearchTerm("");
    }
  }, [searchParams]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSearchParams({});
    setSelectedCategory("All");
  };

  const filteredProducts = listProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const sellerName =
      listSellers.find((s) => s.id === product.seller_id)?.store_name || "";

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sellerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });
  // console.log(filteredProducts)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const categories = [
    { key: "All", label: marketplace.categories.all },
    { key: "Health", label: marketplace.categories.health },
    { key: "Spices", label: marketplace.categories.spices },
    { key: "Food", label: marketplace.categories.food },
    { key: "Drank", label: marketplace.categories.drank },
    { key: "Supplements", label: marketplace.categories.supplements },
  ];

  function handelAdd(idProduct) {
    const productOrder = listProducts.find((p) => p.id === idProduct);

    if (!productOrder) return;

    const newItem = {
      id: crypto.randomUUID(), // ID unique
      order_id: null,
      product_id: productOrder.id,
      quantity: 1,
      total: Number(productOrder.price), // number always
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

      // 3) نخزنوها في cookies
      Cookies.set("ordersItems", JSON.stringify(grouped), { expires: 7 });

      return grouped;
    });

    console.log(Cookies.get("ordersItems"));
  }

  return (
    <>
      <section className="relative bg-emerald-950 py-32 overflow-hidden text-center text-white">
        {/* Subtle geometric pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-950/80"></div>

        <div className="relative container mx-auto px-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{}</h1>
            <p className="text-emerald-200 text-lg md:text-xl max-w-2xl mx-auto">
              {}
            </p>
          </motion.div>
        </div>
      </section>
      <div className="min-h-screen bg-white pb-20 pt-28">
        <div className="container mx-auto px-6">
          {/* Header */}
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            {marketplace.title}
          </h1>

          {/* Toolbar: Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 sticky top-24 z-30 bg-white/90 backdrop-blur-sm py-4 border-b border-gray-100">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder={marketplace.search_placeholder}
                className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search size={18} />
              </div>
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
              <div className="text-gray-400 pr-2">
                <Filter size={20} />
              </div>
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat.key
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                      : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Result Text */}
          {searchTerm && (
            <div className="text-sm text-gray-500 mb-6">
              {marketplace.found} {filteredProducts.length}{" "}
              {marketplace.results} {searchTerm}
            </div>
          )}

          {/* Products Grid */}
          <AnimatePresence>
            {filteredProducts.length > 0 ? (
              <motion.div
                key={selectedCategory + searchTerm}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {filteredProducts.map((item) => {
                  const seller = listSellers.find(
                    (s) => s.id === item.seller_id
                  );
                  return (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col h-full"
                    >
                      {/* Image Area */}
                      <div className="relative h-64 overflow-hidden bg-gray-100">
                        <img
                          src={`http://127.0.0.1:8000${item.image}`}
                          alt={item.name}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>

                        {/* Seller Tag */}
                        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white/90 text-sm font-medium">
                          <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                          {seller?.store_name}
                        </div>
                      </div>

                      {/* Content Area */}
                      <div className="p-5 flex flex-col flex-grow">
                        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
                          {item.category}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight group-hover:text-emerald-700 transition-colors">
                          <Link to={`/products_item/${item.id}`}>
                            {item.name}
                          </Link>
                        </h3>
                        <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                          {item.description}
                        </p>

                        <div className="mt-auto flex items-center justify-between">
                          <span className="text-xl font-bold text-emerald-700">
                            {item.price}{" "}
                            <span className="text-xs text-gray-400 font-normal">
                              MAD
                            </span>
                          </span>
                          <button
                            className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                            onClick={() => {
                              handelAdd(item.id);
                            }}
                          >
                            {marketplace.add}
                          </button>
                        </div>
                      </div>

                      {/* Card Footer Link */}
                      <div className="px-5 pb-5 pt-0 text-center">
                        <Link
                          to={`/store/${item.seller_id}`}
                          className="text-xs text-gray-400 hover:text-emerald-500 transition-colors border-t border-gray-100 w-full block pt-3"
                        >
                          {marketplace.visit_store}
                        </Link>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200"
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-gray-300">
                  <Search size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {marketplace.no_results}
                </h3>
                <p className="text-gray-500 mb-8 text-center max-w-md">
                  {marketplace.no_results_desc}
                </p>
                <button
                  onClick={clearSearch}
                  className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                >
                  {marketplace.clear}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

export default Marketplace;
