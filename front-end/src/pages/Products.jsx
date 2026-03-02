// import React from "react";
// import { Link } from "react-router-dom";
// import Stars from "../components/Stars";
// import axios from "axios";

// function Products({ listProducts, fetchAllData }) {
//   const user_id = localStorage.getItem("idUser");
//   const productsTarget = listProducts.filter(
//     (p) => p.seller.user_id === Number(user_id)
//   );
//   const seller_id = productsTarget[0]?.seller.id;
//   // console.log(productsTarget)

//   const handleDelete = async (productId) => {
//     const confirmDelete = window.confirm('Are you sure you want to delete this product?');

//     if (!confirmDelete) return;

//     try {
//       await axios.delete(`http://127.0.0.1:8000/api/products/${productId}`);

//       // تحديث الواجهة (حيد المنتج من listProducts)
//       alert("The product has been successfully deleted ✅");
//       fetchAllData();
//       // إذا listProducts جاية من parent
//       // خاصك تدير refetch أو state update
//     } catch (error) {
//       console.error(error);
//       alert("A problem occurred, so the product was deleted ❌");
//     }
//   };

//   if (productsTarget.length <= 0) {
//     return <Link to={`add_products/${seller_id}`}></Link>;
//   }
//   return (
//     <div>
//       <h1>Products Available</h1>
//       <div>
//         <p>Product Count {productsTarget.length}</p>
//       </div>
//       <table>
//         <thead>
//           <tr>
//             <th>id</th>
//             <th>Image</th>
//             <th>Name Product</th>
//             <th>Category</th>
//             <th>Price</th>
//             <th>Description</th>
//             <th>Rating</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {productsTarget.map((p) => (
//             <tr>
//               <td>{p.id}</td>
//               <td>
//                 <img
//                   src={`http://127.0.0.1:8000${p.image}`}
//                   alt={p.name}
//                   width={100}
//                 />
//               </td>
//               <td>{p.name}</td>
//               <td>{p.category}</td>
//               <td>{p.price} DH</td>
//               <td>{p.description}</td>
//               <td>
//                 <Stars rating={p.rating} />
//               </td>
//               <td>
//                 <button onClick={() => handleDelete(p.id)}>Delete</button>{" "}
//                 <Link to={`/modify/${p.id}`}>Modify</Link>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default Products;
import axios from "axios";
import React, { useState, useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Trash2,
  Edit3,
  Package,
  ArrowLeft,
  MoreVertical,
  ChevronRight,
  Filter,
  AlertCircle,
} from "lucide-react";
import Stars from "../components/Stars";

function Products({ listProducts, fetchAllData }) {
  const navigate = useNavigate();
  const user_id = localStorage.getItem("idUser");

  // Find the seller ID associated with the logged-in user
  // const userTarget = listSellers.find((u) => u.id === Number(idUser));
  // const seller_id = userTarget?.seller_id;

  //   const user_id = localStorage.getItem("idUser");
  const productsTarget = listProducts.filter(
    (p) => p.seller.user_id === Number(user_id)
  );
  const seller_id = productsTarget[0]?.seller.id;
  // console.log(productsTarget)

  const [searchTerm, setSearchTerm] = useState("");
  const [localProducts, setLocalProducts] = useState(
    listProducts.filter((p) => p.seller.user_id === Number(user_id))
  );

  const filteredProducts = useMemo(() => {
    return localProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [localProducts, searchTerm]);

  const handleDelete = async (productId) => {
    if (
      window.confirm(
        "Are you sure you want to delete this product? This action cannot be undone."
      )
    )
      // setLocalProducts((prev) => prev.filter((p) => p.id !== productId));
      // In a real app: await axios.delete(...)
      try {
        await axios.delete(`http://127.0.0.1:8000/api/products/${productId}`);

        // تحديث الواجهة (حيد المنتج من listProducts)
        alert("The product has been successfully deleted ✅");
        fetchAllData();
        // إذا listProducts جاية من parent
        // خاصك تدير refetch أو state update
      } catch (error) {
        console.error(error);
        alert("A problem occurred, so the product was deleted ❌");
      }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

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
      <div className="min-h-screen bg-[#f8fafc] pt-32 pb-24 selection:bg-emerald-100">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <Link
                to={`/dashboard/${seller_id}`}
                className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-600 font-bold text-sm mb-4 transition-colors"
              >
                <ArrowLeft size={16} /> Back to Dashboard
              </Link>
              <div className="flex items-center gap-4">
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">
                  Manage Inventory
                </h1>
                <span className="bg-emerald-100 text-emerald-700 text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest mt-1">
                  {localProducts.length} Items
                </span>
              </div>
            </div>

            <Link
              to="/add-product"
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-emerald-100 transition-all hover:-translate-y-1 active:scale-95"
            >
              <Plus size={20} />
              Add New Product
            </Link>
          </div>

          {/* Toolbar */}
          <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-6 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search your products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium"
              />
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 bg-gray-50 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all">
                <Filter size={16} /> Filters
              </button>
            </div>
          </div>

          {/* Products Table */}
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/40 border border-gray-100 overflow-hidden">
            {filteredProducts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/50">
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Product
                      </th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Category
                      </th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">
                        Price
                      </th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">
                        Rating
                      </th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <motion.tbody
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="divide-y divide-gray-50"
                  >
                    {filteredProducts.map((product) => (
                      <motion.tr
                        key={product.id}
                        variants={rowVariants}
                        className="group hover:bg-emerald-50/20 transition-all"
                      >
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm flex-shrink-0 group-hover:scale-105 transition-transform">
                              <img
                                src={`http://127.0.0.1:8000${product.image}`}
                                className="w-full h-full object-cover"
                                alt={product.name}
                              />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 leading-tight">
                                {product.name}
                              </p>
                              <p className="text-[10px] text-gray-400 font-mono mt-1 uppercase tracking-tighter">
                                ID: #{product.id.toString().slice(-6)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="px-3 py-1 bg-gray-100 text-gray-600 text-[10px] font-black uppercase tracking-widest rounded-full">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-center">
                          <p className="font-black text-emerald-800">
                            {product.price}{" "}
                            <span className="text-[10px] font-normal text-gray-400">
                              MAD
                            </span>
                          </p>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex justify-center scale-90">
                            <Stars rating={product.rating || 5} />
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => navigate(`/modify/${product.id}`)}
                              className="p-2.5 bg-gray-50 text-gray-400 hover:bg-emerald-100 hover:text-emerald-700 rounded-xl transition-all"
                              title="Edit Product"
                            >
                              <Edit3 size={18} />
                            </button>
                            <button
                              onClick={() => handleDelete(product.id)}
                              className="p-2.5 bg-gray-50 text-gray-400 hover:bg-rose-100 hover:text-rose-700 rounded-xl transition-all"
                              title="Delete Product"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </motion.tbody>
                </table>
              </div>
            ) : (
              <div className="p-24 text-center">
                <div className="w-20 h-20 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package size={32} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  No Products Found
                </h2>
                <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                  {searchTerm
                    ? `We couldn't find any products matching "${searchTerm}" in your inventory.`
                    : "Your store is currently empty. Start adding authentic products to reach customers."}
                </p>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="text-emerald-600 font-black text-sm uppercase tracking-widest hover:underline"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="mt-8 flex items-center gap-3 justify-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            <AlertCircle size={14} className="text-emerald-500" />
            Products are monitored for quality compliance
          </div>
        </div>
      </div>
    </>
  );
}

export default Products;
