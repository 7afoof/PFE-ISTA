// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// function Orders({ addOrderItem, listProducts, setAddOrderItem, isLogin }) {
//   //   const listOrders = Object.values(
//   //   addOrderItem.reduce((acc, item) => {
//   //     if (!acc[item.product_id]) {
//   //       acc[item.product_id] = {
//   //         id: crypto.randomUUID(),
//   //         order_id: null,
//   //         product_id: item.product_id,
//   //         quantity: 0,
//   //         total: 0,
//   //       };
//   //     }

//   //     acc[item.product_id].quantity += item.quantity;

//   //     // تأكد total number
//   //     acc[item.product_id].total += Number(item.total);

//   //     return acc;
//   //   }, {})
//   // );

//   // console.log(listOrders)

//   console.log(addOrderItem);

//   const countOreders = addOrderItem.reduce((acc, o) => acc + o.quantity, 0);
//   const totalPriceOrders = addOrderItem.reduce((acc, o) => acc + o.total, 0);

//   function handleButtonSup(id_order) {
//     let ordersUpdate = addOrderItem.filter((o) => o.id !== id_order);
//     setAddOrderItem(ordersUpdate);
//   }
//   function handleButtonMinus(id_order) {
//     setAddOrderItem((prev) =>
//       prev.map((o) =>
//         o.id === id_order
//           ? {
//               ...o,
//               quantity: o.quantity - 1,
//               total: o.total - o.total / o.quantity, // أو price * quantity إذا عندك price
//             }
//           : o
//       )
//     );
//   }
//   function handleButtonPlus(id_order) {
//     setAddOrderItem((prev) =>
//       prev.map((o) =>
//         o.id === id_order
//           ? {
//               ...o,
//               quantity: o.quantity + 1,
//               total: o.total + o.total / o.quantity, // أو price * quantity إذا عندك price
//             }
//           : o
//       )
//     );
//   }

//   return (
//     <div>
//       <h2>Basket ({countOreders})</h2>

//       <div>
//         {addOrderItem.map((order, index) => (
//           <div key={index}>
//             <div>
//               <img
//                 src={
//                   listProducts.find(
//                     (product) => order.product_id === product.id
//                   )?.image
//                 }
//                 alt={
//                   listProducts.find(
//                     (product) => order.product_id === product.id
//                   )?.name
//                 }
//               />
//               <h3>
//                 {
//                   listProducts.find(
//                     (product) => order.product_id === product.id
//                   )?.name
//                 }
//               </h3>
//               <button onClick={() => handleButtonSup(order.id)}>Delete</button>
//             </div>
//             <div>
//               <h3>
//                 {
//                   listProducts.find(
//                     (product) => order.product_id === product.id
//                   )?.price
//                 }{" "}
//                 MAD
//               </h3>
//               <button
//                 disabled={order.quantity === 1}
//                 onClick={() => {
//                   handleButtonMinus(order.id);
//                 }}
//               >
//                 -
//               </button>
//               <p>{order.quantity}</p>
//               <button
//                 onClick={() => {
//                   handleButtonPlus(order.id);
//                 }}
//               >
//                 +
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div>
//         <h2>Shopping cart summary</h2>
//         <h4>Total: {totalPriceOrders} MAD</h4>
//         <Link
//           to={
//             countOreders === 0 ? "/order" : isLogin ? "/order_info" : "/login"
//           }
//         >
//           <span>Order ({totalPriceOrders} MAD)</span>
//         </Link>
//       </div>
//     </div>
//   );
// }

// export default Orders;

// import React from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// function Orders({ addOrderItem, listProducts, setAddOrderItem, isLogin }) {
//   const total = addOrderItem.reduce((a, o) => a + o.total, 0);
//   function handleButtonMinus(id_order) {
//     setAddOrderItem((prev) =>
//       prev.map((o) =>
//         o.id === id_order && o.quantity > 1
//           ? {
//               ...o,
//               quantity: o.quantity - 1,
//               total: o.total - o.total / o.quantity, // safe division
//             }
//           : o
//       )
//     );
//   }

//   function handleButtonPlus(id_order) {
//     setAddOrderItem((prev) =>
//       prev.map((o) =>
//         o.id === id_order
//           ? {
//               ...o,
//               quantity: o.quantity + 1,
//               total: o.total + o.total / o.quantity, // safe division
//             }
//           : o
//       )
//     );
//   }

//   return (
//      <>
//           <section className="relative bg-emerald-950 py-32 overflow-hidden text-center text-white">
//             {/* Subtle geometric pattern */}
//             <div
//               className="absolute inset-0 opacity-10"
//               style={{
//                 backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
//                 backgroundSize: "40px 40px",
//               }}
//             ></div>
//             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-950/80"></div>

//             <div className="relative container mx-auto px-6 z-10">
//               <motion.div
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8 }}
//               >
//                 <h1 className="text-4xl md:text-5xl font-bold mb-4">{}</h1>
//                 <p className="text-emerald-200 text-lg md:text-xl max-w-2xl mx-auto">
//                   {}
//                 </p>
//               </motion.div>
//             </div>
//           </section>
//     <section className="container mx-auto px-6 py-20">
//       <h1 className="text-3xl font-bold mb-10">Basket</h1>

//       <AnimatePresence>
//         {addOrderItem.map((order) => {
//           const product = listProducts.find((p) => p.id === order.product_id);

//           return (
//             <motion.div
//               key={order.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, x: -40 }}
//               transition={{ duration: 0.3 }}
//               className="bg-white rounded-2xl shadow p-6 mb-6 flex justify-between items-center"
//             >
//               <div className="flex items-center gap-6">
//                 <img
//                   src={product?.image}
//                   alt={product?.name}
//                   className="w-24 h-24 rounded-xl object-cover"
//                 />
//                 <div>
//                   <h3 className="font-semibold">{product?.name}</h3>
//                   <p className="text-gray-500">{product?.price} MAD</p>
//                 </div>
//                 <div className="flex items-center gap-4">
//                   <motion.button
//                     whileTap={{ scale: 0.9 }}
//                     disabled={order.quantity === 1}
//                     onClick={() => handleButtonMinus(order.id)}
//                     className="w-10 h-10 rounded-lg border font-bold disabled:opacity-40"
//                   >
//                     -
//                   </motion.button>

//                   <motion.p
//                     key={order.quantity}
//                     initial={{ scale: 0.8, opacity: 0 }}
//                     animate={{ scale: 1, opacity: 1 }}
//                     className="font-semibold w-6 text-center"
//                   >
//                     {order.quantity}
//                   </motion.p>

//                   <motion.button
//                     whileTap={{ scale: 0.9 }}
//                     onClick={() => handleButtonPlus(order.id)}
//                     className="w-10 h-10 rounded-lg border font-bold"
//                   >
//                     +
//                   </motion.button>
//                 </div>
//               </div>

//               <button
//                 onClick={() =>
//                   setAddOrderItem((prev) =>
//                     prev.filter((o) => o.id !== order.id)
//                   )
//                 }
//                 className="text-red-500 font-semibold"
//               >
//                 Remove
//               </button>
//             </motion.div>
//           );
//         })}
//       </AnimatePresence>

//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="mt-12 bg-emerald-50 p-6 rounded-2xl"
//       >
//         <h2 className="text-xl font-bold">Total: {total} MAD</h2>

//         <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//           <Link
//             to={isLogin ? "/order_info" : "/login"}
//             className="inline-block mt-6 bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold"
//           >
//             Order now
//           </Link>
//         </motion.div>
//       </motion.div>
//     </section>
//     </>
//   );
// }

// export default Orders;

import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import Cookies from "js-cookie";

function Orders({ addOrderItem, listProducts, setAddOrderItem, isLogin }) {
  const countOreders = addOrderItem.reduce((acc, o) => acc + o.quantity, 0);
  const totalPriceOrders = addOrderItem.reduce((acc, o) => acc + o.total, 0);

  // Update cookies helper
  const updateCookies = (items) => {
    try {
      Cookies.set("ordersItems", JSON.stringify(items), { expires: 7 });
    } catch (e) {
      console.warn("Cookie update failed", e);
    }
  };

  function handleButtonSup(id_order) {
    const ordersUpdate = addOrderItem.filter((o) => o.id !== id_order);
    setAddOrderItem(ordersUpdate);
    updateCookies(ordersUpdate);
  }

  function handleButtonMinus(id_order) {
    const updated = addOrderItem.map((o) => {
      if (o.id === id_order) {
        const unitPrice = o.total / o.quantity;
        return {
          ...o,
          quantity: o.quantity - 1,
          total: o.total - unitPrice,
        };
      }
      return o;
    });
    setAddOrderItem(updated);
    updateCookies(updated);
  }

  function handleButtonPlus(id_order) {
    const updated = addOrderItem.map((o) => {
      if (o.id === id_order) {
        const unitPrice = o.total / o.quantity;
        return {
          ...o,
          quantity: o.quantity + 1,
          total: o.total + unitPrice,
        };
      }
      return o;
    });
    setAddOrderItem(updated);
    updateCookies(updated);
  }

  if (addOrderItem.length === 0) {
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
        <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
          <div className="text-center max-w-md px-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <ShoppingBag size={40} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-8">
              Looks like you haven't added anything to your cart yet. Discover
              our authentic Moroccan products.
            </p>
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
            >
              <ArrowLeft size={18} /> Start Shopping
            </Link>
          </div>
        </div>
      </>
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
      <div className="min-h-screen bg-gray-50 pt-32 pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            Shopping Cart{" "}
            <span className="text-lg font-medium text-gray-500 bg-gray-200 px-3 py-1 rounded-full">
              {countOreders} items
            </span>
          </h1>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items List */}
            <div className="flex-1">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 space-y-6">
                  <AnimatePresence>
                    {addOrderItem.map((order) => {
                      const product = listProducts.find(
                        (p) => p.id === order.product_id
                      );
                      if (!product) return null;

                      return (
                        <motion.div
                          key={order.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-gray-100 last:border-0 last:pb-0"
                        >
                          {/* Image */}
                          <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 bg-gray-100 rounded-xl overflow-hidden">
                            <img
                              src={`http://127.0.0.1:8000${product.image}`}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Details */}
                          <div className="flex-1 text-center sm:text-left">
                            <h3 className="text-lg font-bold text-gray-900 mb-1">
                              {product.name}
                            </h3>
                            <p className="text-sm text-emerald-600 font-medium mb-4">
                              {product.category}
                            </p>
                            <div className="text-xl font-bold text-gray-900 sm:hidden mb-4">
                              {order.total} MAD
                            </div>
                          </div>

                          {/* Quantity & Price */}
                          <div className="flex flex-col items-center sm:items-end gap-4">
                            <div className="text-xl font-bold text-gray-900 hidden sm:block">
                              {product.price * order.quantity}{" "}
                              <span className="text-xs text-gray-400 font-normal">
                                MAD
                              </span>
                            </div>

                            <div className="flex items-center gap-4">
                              <div className="flex items-center bg-gray-50 rounded-full border border-gray-200 h-10">
                                <button
                                  disabled={order.quantity === 1}
                                  onClick={() => handleButtonMinus(order.id)}
                                  className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-emerald-600 disabled:opacity-30 transition-colors"
                                >
                                  <Minus size={16} />
                                </button>
                                <span className="w-8 text-center font-bold text-gray-900 text-sm">
                                  {order.quantity}
                                </span>
                                <button
                                  onClick={() => handleButtonPlus(order.id)}
                                  className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-emerald-600 transition-colors"
                                >
                                  <Plus size={16} />
                                </button>
                              </div>

                              <button
                                onClick={() => handleButtonSup(order.id)}
                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                                title="Remove item"
                              >
                                <Trash2 size={20} />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/marketplace"
                  className="inline-flex items-center gap-2 text-emerald-600 font-medium hover:underline"
                >
                  <ArrowLeft size={16} /> Continue Shopping
                </Link>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:w-96">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sticky top-32">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium">{totalPriceOrders} MAD</span>
                  </div>
                  {/* <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-emerald-600 font-medium">Free</span>
                  </div> */}
                </div>

                <div className="border-t border-gray-100 pt-4 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-gray-900 text-lg">
                      Total
                    </span>
                    <span className="font-bold text-emerald-700 text-3xl">
                      {totalPriceOrders}{" "}
                      <span className="text-sm text-gray-400 font-normal">
                        MAD
                      </span>
                    </span>
                  </div>
                </div>

                <Link
                  to={
                    countOreders === 0
                      ? "/marketplace"
                      : isLogin
                      ? "/checkout"
                      : "/login"
                  }
                  className="w-full flex items-center justify-center gap-2 bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all shadow-lg transform hover:-translate-y-1"
                >
                  Checkout <ArrowRight size={20} />
                </Link>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                  <ShieldCheck size={14} /> Secure Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Orders;
