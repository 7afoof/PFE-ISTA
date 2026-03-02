// import React from "react";
// import { useParams } from "react-router-dom";

// function DashboardUser({
//   listOrders,
//   listItemsOrder,
//   listProducts,
//   listSellers,
// }) {
//   const { idUser } = useParams();

//   const ordersTarget = listOrders.filter(
//     (o) => o.user_id === Number(idUser)
//   );

//   return (
//     <div>
//       <h1>Your Orders</h1>

//       {ordersTarget.map((o) => {
//         const listItemsOrderFiltre = listItemsOrder.filter(
//           (itemOrder) => itemOrder.order_id === o.id
//         );

//         return (
//           <div key={o.id}>
//             <h2>Order ID: {o.id}</h2>
//             <h3>Status: {o.status}</h3>
//             <h3>Total: {o.total_amount} MAD</h3>

//             {listItemsOrderFiltre.map((itemOrderFilter) => {
//               const product = listProducts.find(
//                 (p) => p.id === itemOrderFilter.product_id
//               );

//               if (!product) return null;

//               return (
//                 <div key={itemOrderFilter.id}>
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     width="80"
//                   />
//                   <p>{product.name}</p>
//                   <p>Quantity: {itemOrderFilter.quantity}</p>
//                   <p>Item Total: {itemOrderFilter.total} MAD</p>
//                 </div>
//               );
//             })}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// export default DashboardUser;

import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import RelatedProducts from './RelatedProducts'
import {
  Package,
  ShoppingBag,
  ArrowLeft,
  Clock,
  MapPin,
  ChevronRight,
  CheckCircle2,
  Truck,
  Calendar,
  ExternalLink,
  Tag,
} from "lucide-react";

function DashboardUser({
  listOrders,
  listItemsOrder,
  listProducts,
  listSellers,
}) {
  const { idUser } = useParams();

  // Filter orders for the current user
  const ordersTarget = listOrders.filter(
    (o) => o.user_id === Number(idUser) || o.user_id === idUser
  );

  // Flatten items into a single list for the "Item-Centric" view
  const allOrderedItems = ordersTarget.flatMap((order) => {
    const items = listItemsOrder.filter((item) => item.order_id === order.id);
    return items.map((item) => ({
      ...item,
      orderStatus: order.status,
      orderDate: order.date,
      orderId: order.id,
      sellerId: order.sellerId,
    }));
  });

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return {
          bg: "bg-emerald-50",
          text: "text-emerald-700",
          dot: "bg-emerald-500",
          icon: <CheckCircle2 size={14} />,
        };
      case "pending":
        return {
          bg: "bg-amber-50",
          text: "text-amber-700",
          dot: "bg-amber-500",
          icon: <Clock size={14} />,
        };
      case "processing":
        return {
          bg: "bg-blue-50",
          text: "text-blue-700",
          dot: "bg-blue-500",
          icon: <Truck size={14} />,
        };
      default:
        return {
          bg: "bg-gray-50",
          text: "text-gray-700",
          dot: "bg-gray-500",
          icon: <Package size={14} />,
        };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  function getAllRelatedProducts(listOrders, listItemsOrder, listProducts) {
    // 1️⃣ نلقاو جميع المنتجات المرتبطة بالـ orders
    const productsFromOrders = listItemsOrder
      .map((item) => {
        // نلقاو order ديال هاد item
        const order = listOrders.find((o) => o.id === item.order_id);
        // نلقاو المنتج الأصلي
        const product = listProducts.find((p) => p.id === item.product_id);
        if (!order || !product) return null;
        return {
          seller_id: product.seller_id, // البائع
          category: product.category, // الفئة
        };
      })
      .filter(Boolean); // نحيد العناصر الفارغة

    // 2️⃣ نفلتر المنتجات اللي عندهم نفس seller و category
    const relatedProducts = listProducts.filter((p) =>
      productsFromOrders.some(
        (po) => po.seller_id === p.seller_id && po.category === p.category
      )
    );

    return relatedProducts;
  }

  const relatedProducts = getAllRelatedProducts(
    listOrders,
    listItemsOrder,
    listProducts
  );
  console.log(relatedProducts);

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
      <div className="min-h-screen bg-gray-50/50 pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-6xl">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">
                Purchase History
              </h1>
              <p className="text-gray-500 mt-2 font-medium">
                Tracking your authentic Moroccan treasures.
              </p>
            </div>
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all transform hover:-translate-y-1"
            >
              <ShoppingBag size={20} /> Browse Marketplace
            </Link>
          </div>

          {allOrderedItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[3rem] p-20 text-center border border-gray-100 shadow-xl"
            >
              <div className="w-24 h-24 bg-gray-50 text-gray-200 rounded-full flex items-center justify-center mx-auto mb-8">
                <Package size={48} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                No purchases yet
              </h2>
              <p className="text-gray-500 mb-10 max-w-sm mx-auto">
                Your journey to authentic bio-products from Moroccan
                cooperatives starts here.
              </p>
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-700 group transition-all"
              >
                <ArrowLeft
                  size={20}
                  className="group-hover:-translate-x-1 transition-transform"
                />{" "}
                Back to Marketplace
              </Link>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <AnimatePresence>
                {allOrderedItems.map((item) => {
                  const product = listProducts.find(
                    (p) => p.id === item.product_id
                  );
                  const seller = listSellers.find(
                    (s) => s.id === item.sellerId
                  );
                  const status = getStatusStyle(item.orderStatus);

                  if (!product) return null;

                  return (
                    <motion.div
                      key={`${item.orderId}-${item.product_id}`}
                      variants={itemVariants}
                      layout
                      className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col group"
                    >
                      {/* Status Ribbon (Mobile/Header) */}
                      <div
                        className={`px-8 py-3 flex justify-between items-center ${status.bg} border-b border-gray-100`}
                      >
                        <div
                          className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ${status.text}`}
                        >
                          {status.icon}
                          {item.orderStatus}
                        </div>
                        <div className="text-[10px] font-bold text-gray-400 flex items-center gap-1.5 uppercase tracking-widest">
                          <Tag size={12} /> #ORD-
                          {item.orderId.toString().slice(-4)}
                        </div>
                      </div>

                      <div className="p-8 flex gap-8 flex-col sm:flex-row">
                        {/* Product Image */}
                        <div className="relative w-full sm:w-32 h-48 sm:h-32 bg-gray-50 rounded-3xl overflow-hidden flex-shrink-0">
                          <img
                            src={`http://127.0.0.1:8000${product.image}`}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-black text-gray-900">
                            Qty: {item.quantity}
                          </div>
                        </div>

                        {/* Info Content */}
                        <div className="flex-grow space-y-4">
                          <div>
                            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">
                              {product.category}
                            </p>
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                              {product.name}
                            </h3>
                            {seller && (
                              <Link
                                to={`/store/${seller.id}`}
                                className="text-xs text-gray-400 font-medium hover:text-emerald-600 flex items-center gap-1 mt-1 transition-colors"
                              >
                                by {seller.storeName} <ExternalLink size={10} />
                              </Link>
                            )}
                          </div>

                          <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
                            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                              <Calendar size={14} className="text-gray-400" />
                              {item.orderDate}
                            </div>
                          </div>

                          <div className="pt-2 border-t border-gray-50 flex items-center justify-between">
                            <div>
                              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
                                Item Total
                              </p>
                              <p className="text-2xl font-black text-emerald-900">
                                {item.total}{" "}
                                <span className="text-xs font-medium">MAD</span>
                              </p>
                            </div>
                            <button className="p-3 bg-gray-50 text-gray-400 hover:bg-emerald-600 hover:text-white rounded-2xl transition-all shadow-sm">
                              <ChevronRight size={20} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}
          <RelatedProducts
            listProducts={relatedProducts}
          />
        </div>
      </div>
    </>
  );
}

export default DashboardUser;
