// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import Stars from "../components/Stars";
// import ProductsCategory from "./ProductsCategory";
// import Cookies from "js-cookie";

// function ProductItem({ listProducts, setAddOrderItem, setCartCount }) {
//   const { product_id } = useParams();
//   const [count, setCount] = useState(0);

//   const productTarget = listProducts.find((p) => p.id === parseInt(product_id));

//   function handelAdd() {
//     if (count <= 0) return;

//     const newItem = {
//       id: crypto.randomUUID(),
//       order_id: null,
//       product_id: productTarget?.id || null,
//       quantity: count,
//       total: Number(productTarget?.price) * count,
//     };

//     setAddOrderItem((prev) => {
//       const updated = [...prev, newItem];

//       const grouped = Object.values(
//         updated.reduce((acc, item) => {
//           if (!acc[item.product_id]) {
//             acc[item.product_id] = {
//               id: crypto.randomUUID(),
//               order_id: null,
//               product_id: item.product_id,
//               quantity: 0,
//               total: 0,
//             };
//           }

//           acc[item.product_id].quantity += item.quantity;
//           acc[item.product_id].total += item.total;

//           return acc;
//         }, {})
//       );

//       Cookies.set("ordersItems", JSON.stringify(grouped), { expires: 7 });

//       return grouped;
//     });

//     console.log(Cookies.get("ordersItems"));
//   }

//   if (!productTarget) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div>
//       <div>
//         <img src={productTarget.image} alt={productTarget.name} />
//         <p>{productTarget.name}</p>
//         <p>{productTarget.category}</p>
//         <p>{productTarget.price} MAD</p>

//         <Stars rating={productTarget.rating ?? 0} />

//         <button onClick={handelAdd}>Add to cart</button>

//         <button onClick={() => setCount((prev) => Math.max(prev - 1, 0))}>
//           -
//         </button>

//         <p>{count}</p>

//         <button onClick={() => setCount((prev) => Math.min(prev + 1, 10))}>
//           +
//         </button>
//         <h4>Product details</h4>
//         <p>{productTarget?.description}</p>
//         <ProductsCategory
//           category={productTarget.category}
//           listProducts={listProducts}
//         />
//       </div>
//     </div>
//   );
// }

// export default ProductItem;

// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import { motion } from "framer-motion";
// import Stars from "../components/Stars";
// import ProductsCategory from "./ProductsCategory";
// import Cookies from "js-cookie";

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { opacity: 1, y: 0 },
// };

// function ProductItem({ listProducts, setAddOrderItem }) {
//   const { product_id } = useParams();
//   const [count, setCount] = useState(1);

//   const product = listProducts.find((p) => p.id === parseInt(product_id));

//   if (!product) return null;

//   function handleAdd() {
//     const item = {
//       id: crypto.randomUUID(),
//       product_id: product.id,
//       quantity: count,
//       total: product.price * count,
//     };

//     setAddOrderItem((prev) => {
//       const updated = [...prev, item];
//       Cookies.set("ordersItems", JSON.stringify(updated), { expires: 7 });
//       return updated;
//     });
//   }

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

//       <motion.section
//         initial="hidden"
//         animate="visible"
//         variants={fadeUp}
//         transition={{ duration: 0.6 }}
//         className="container mx-auto px-6 py-20"
//       >
//         <div className="grid lg:grid-cols-2 gap-14">
//           {/* Image */}
//           <motion.img
//             src={product.image}
//             alt={product.name}
//             whileHover={{ scale: 1.05 }}
//             transition={{ duration: 0.4 }}
//             className="w-full h-[450px] object-cover rounded-3xl shadow-xl"
//           />

//           {/* Info */}
//           <motion.div
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: {},
//               visible: { transition: { staggerChildren: 0.15 } },
//             }}
//             className="space-y-6"
//           >
//             <motion.span
//               variants={fadeUp}
//               className="text-sm font-bold text-emerald-600 uppercase"
//             >
//               {product.category}
//             </motion.span>

//             <motion.h1
//               variants={fadeUp}
//               className="text-4xl font-bold text-gray-900"
//             >
//               {product.name}
//             </motion.h1>

//             <motion.div variants={fadeUp}>
//               <Stars rating={product.rating ?? 0} />
//             </motion.div>

//             <motion.p
//               variants={fadeUp}
//               className="text-gray-600 leading-relaxed"
//             >
//               {product.description}
//             </motion.p>

//             <motion.div variants={fadeUp} className="flex items-center gap-6">
//               <span className="text-3xl font-bold text-emerald-700">
//                 {product.price} MAD
//               </span>

//               <div className="flex items-center border rounded-xl overflow-hidden">
//                 <button
//                   className="px-4 py-2"
//                   onClick={() => setCount((c) => Math.max(1, c - 1))}
//                 >
//                   -
//                 </button>
//                 <span className="px-6 font-semibold">{count}</span>
//                 <button
//                   className="px-4 py-2"
//                   onClick={() => setCount((c) => c + 1)}
//                 >
//                   +
//                 </button>
//               </div>
//             </motion.div>

//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={handleAdd}
//               className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-xl font-semibold"
//             >
//               Add to cart
//             </motion.button>
//           </motion.div>
//         </div>

//         <ProductsCategory
//           category={product.category}
//           listProducts={listProducts}
//         />
//       </motion.section>
//     </>
//   );
// }

// export default ProductItem;

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Stars from "../components/Stars";
import ProductsCategory from "./ProductsCategory";
import Cookies from "js-cookie";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  ShieldCheck,
  ArrowLeft,
  Heart,
} from "lucide-react";

function ProductItem({ listProducts, setAddOrderItem, setCartCount }) {
  const { product_id } = useParams();
  const [count, setCount] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  // Scroll to top when product changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setCount(1);
  }, [product_id]);

  const productTarget = listProducts.find(
    (p) => p.id === parseInt(product_id || "0")
  );

  function handleAdd() {
    if (count <= 0 || !productTarget) return;

    setIsAdding(true);

    const newItem = {
      id: crypto.randomUUID(),
      order_id: null,
      product_id: productTarget.id,
      quantity: count,
      total: Number(productTarget.price) * count,
    };

    setAddOrderItem((prev) => {
      const updated = [...prev, newItem];

      // Group items by product_id to avoid duplicates in cart logic
      const grouped = Object.values(
        updated.reduce((acc, item) => {
          if (!acc[item.product_id]) {
            acc[item.product_id] = {
              id: item.id, // keep unique id
              order_id: null,
              product_id: item.product_id,
              quantity: 0,
              total: 0,
            };
          }
          acc[item.product_id].quantity += item.quantity;
          acc[item.product_id].total += item.total;
          return acc;
        }, {})
      );

      // Save to cookies
      try {
        Cookies.set("ordersItems", JSON.stringify(grouped), { expires: 7 });
      } catch (e) {
        console.warn("Cookies not available", e);
      }
      return grouped;
    });

    // Simulate loading for better UX
    setTimeout(() => {
      setIsAdding(false);
      setCartCount((c) => c + count);
    }, 600);
  }

  if (!productTarget) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-600"></div>
      </div>
    );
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
      <div className="bg-gray-50 min-h-screen pt-28 pb-20 font-sans">
        <div className="container mx-auto px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-x-auto whitespace-nowrap pb-2">
            <Link to="/" className="hover:text-emerald-600 transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link
              to="/marketplace"
              className="hover:text-emerald-600 transition-colors"
            >
              Marketplace
            </Link>
            <ChevronRight size={14} />
            <span className="text-emerald-700 font-semibold">
              {productTarget.name}
            </span>
          </div>

          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 text-emerald-600 font-medium mb-6 hover:underline group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />{" "}
            Back to Market
          </Link>

          {/* Product Layout */}
          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left: Image */}
              <div className="bg-gray-100 relative h-[400px] lg:h-[650px] overflow-hidden group">
                <img
                  src={`http://127.0.0.1:8000${productTarget.image}`}
                  alt={productTarget.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 to-transparent pointer-events-none"></div>

                {/* Floating Action Button */}
                <button className="absolute top-6 right-6 p-3 bg-white rounded-full shadow-md text-gray-400 hover:text-red-500 hover:scale-110 transition-all">
                  <Heart size={20} />
                </button>
              </div>

              {/* Right: Details */}
              <div className="p-8 lg:p-12 flex flex-col justify-center relative">
                <div className="mb-4">
                  <span className="px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-100">
                    {productTarget.category}
                  </span>
                </div>

                <h1 className="text-3xl lg:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                  {productTarget.name}
                </h1>

                <div className="flex items-center gap-4 mb-8">
                  <Stars rating={productTarget.rating ?? 5} />
                  <span className="text-sm text-gray-400 border-l border-gray-200 pl-4">
                    Verified Authentic Product
                  </span>
                </div>

                <div className="flex items-end gap-2 mb-8">
                  <div className="text-4xl font-bold text-emerald-700">
                    {productTarget.price}
                  </div>
                  <span className="text-xl text-gray-500 font-medium mb-1">
                    MAD
                  </span>
                </div>

                <div className="prose prose-sm text-gray-600 mb-10 leading-relaxed max-w-lg">
                  <h4 className="text-gray-900 font-bold mb-2 uppercase text-xs tracking-wide">
                    Description
                  </h4>
                  <p>{productTarget.description}</p>
                </div>

                {/* Controls */}
                <div className="flex flex-col sm:flex-row gap-4 mb-10 border-b border-gray-100 pb-10">
                  {/* Quantity */}
                  <div className="flex items-center bg-gray-50 rounded-full border border-gray-200 w-max">
                    <button
                      onClick={() => setCount((prev) => Math.max(prev - 1, 1))}
                      className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:bg-white rounded-full transition-all m-1"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-8 text-center font-bold text-gray-900 text-lg">
                      {count}
                    </span>
                    <button
                      onClick={() => setCount((prev) => Math.min(prev + 1, 20))}
                      className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:bg-white rounded-full transition-all m-1"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  {/* Add Button */}
                  <button
                    onClick={handleAdd}
                    disabled={isAdding}
                    className={`flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-white shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 ${
                      isAdding
                        ? "bg-emerald-800 cursor-wait"
                        : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200"
                    }`}
                  >
                    {isAdding ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Adding to Cart...</span>
                      </div>
                    ) : (
                      <>
                        <ShoppingCart size={20} />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="p-2.5 bg-emerald-100 rounded-lg text-emerald-700">
                      <Truck size={22} />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-sm">
                        Fast Delivery
                      </h5>
                      <p className="text-xs text-gray-500 mt-1">
                        2-3 business days across Morocco
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="p-2.5 bg-emerald-100 rounded-lg text-emerald-700">
                      <ShieldCheck size={22} />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-sm">
                        100% Authentic
                      </h5>
                      <p className="text-xs text-gray-500 mt-1">
                        Directly from certified cooperatives
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products Carousel */}
          <ProductsCategory
            category={productTarget.category}
            listProducts={listProducts}
          />
        </div>
      </div>
    </>
  );
}

export default ProductItem;
