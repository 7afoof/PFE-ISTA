import React, { useState, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Calendar,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Tag,
  ShoppingBag,
  User,
} from "lucide-react";
import axios from "axios";

function OrderDetails({ listOrders, listProducts, listSellers }) {
  const { idOrder } = useParams();
  const navigate = useNavigate();

  // Find the order
  const orderTarget = useMemo(
    () => listOrders.find((o) => o.id === Number(idOrder) || o.id === idOrder),
    [listOrders, idOrder]
  );

  const seller_id = orderTarget.seller_id;
  console.log()

  const [currentStatus, setCurrentStatus] = useState(
    orderTarget?.status || "pending"
  );
  const [isUpdating, setIsUpdating] = useState(false);

  // Status flow logic
  const handleUpdateStatus = async () => {
    if (!orderTarget) return;

    let nextStatus = currentStatus;
    if (currentStatus.toLowerCase() === "pending") {
      nextStatus = "delivered";
    } else if (currentStatus.toLowerCase() === "delivered") {
      nextStatus = "shipped";
    } else {
      return;
    }

    try {
      setIsUpdating(true);
      await axios.put(
        `http://127.0.0.1:8000/api/orders/${orderTarget.id}`,
        {
          status: nextStatus,
        },
        {
          headers: {
            "Content-Type": "application/json",
            // إذا عندك auth seller
            // Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      // تحديث الواجهة
      setCurrentStatus(nextStatus);
      orderTarget.status = nextStatus;
    } catch (error) {
      console.error(error);
      alert("Failed to update the order status ❌");
    } finally {
      setIsUpdating(false);
      
    }
  };

  // Find related products from the same seller
  const relatedProducts = useMemo(() => {
    if (!orderTarget) return [];
    return listProducts
      .filter((p) => p.seller_id === orderTarget.seller_id)
      .slice(0, 4);
  }, [orderTarget, listProducts]);

  if (!orderTarget) {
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
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 pt-20">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-gray-300">
            <Package size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Order not found
          </h2>
          <Link
            to={`/dashboard/${orderTarget?.seller_id}`}
            className="text-emerald-600 font-bold hover:underline"
          >
            Back to Dashboard
          </Link>
        </div>
      </>
    );
  }

  const statusSteps = [
    { label: "Pending", icon: <Clock size={16} />, active: true },
    {
      label: "Delivered",
      icon: <CheckCircle2 size={16} />,
      active: ["delivered", "shipped"].includes(currentStatus.toLowerCase()),
    },
    {
      label: "Shipped",
      icon: <Truck size={16} />,
      active: currentStatus.toLowerCase() === "shipped",
    },
  ];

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
          {/* Breadcrumb & Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <Link
                to={`/dashboard/${seller_id}`}
                className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-600 font-bold text-sm mb-4 transition-colors"
              >
                <ArrowLeft size={16} /> Back to Dashboard
              </Link>
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">
                Order Details
              </h1>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-2xl font-bold text-sm hover:bg-gray-50 transition-all shadow-sm">
                Download Invoice
              </button>
            </div>
          </div>

          {/* Top Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40 p-10 mb-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-600">
                  <Tag size={20} />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em]">
                    Identification
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
                    Order ID
                  </p>
                  <p className="text-xl font-black text-gray-900">
                    #ORD-{orderTarget.id.toString().slice(-6)}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-600">
                  <User size={20} />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em]">
                    Recipient
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
                    Full Name
                  </p>
                  <p className="text-sm font-bold text-gray-900">
                    {orderTarget.firstNameCustomer &&
                    orderTarget.lastNameCustomer
                      ? `${orderTarget.firstNameCustomer} ${orderTarget.lastNameCustomer}`
                      : orderTarget.customerName || "Verified Customer"}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-600">
                  <Phone size={20} />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em]">
                    Customer
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
                    Phone Number
                  </p>
                  <p className="text-sm font-bold text-gray-900">
                    {orderTarget.phoneCustomer ||
                      orderTarget.phone ||
                      "Not provided"}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-600">
                  <MapPin size={20} />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em]">
                    Delivery
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
                    Address
                  </p>
                  <p className="text-sm font-bold text-gray-900 leading-relaxed line-clamp-2">
                    {orderTarget.adressCustomer ||
                      orderTarget.adress ||
                      "Casablanca, Morocco"}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-600">
                  <Calendar size={20} />
                  <p className="text-[10px] font-black uppercase tracking-[0.2em]">
                    Temporal
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
                    Order Date
                  </p>
                  <p className="text-sm font-bold text-gray-900">
                    {new Date(
                      orderTarget.created_at || orderTarget.date
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between items-end">
                <span
                  className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    currentStatus.toLowerCase() === "shipped"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {currentStatus}
                </span>
                <div className="text-right">
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">
                    Total Amount
                  </p>
                  <p className="text-3xl font-black text-emerald-900">
                    {orderTarget.total_amount || orderTarget.totalPrice}{" "}
                    <span className="text-sm font-medium">MAD</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Order Items */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden"
            >
              <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                <h2 className="text-xl font-black text-gray-900">
                  Order Items
                </h2>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  {orderTarget.order_items?.length || 0} Items
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/50 text-left">
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Product
                      </th>
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
                        Name
                      </th>
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">
                        Unit Price
                      </th>
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">
                        Subtotal
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {(orderTarget.order_items || orderTarget.items || []).map(
                      (item, idx) => {
                        const product = listProducts.find(
                          (p) => p.id === item.product_id
                        );
                        return (
                          <tr
                            key={idx}
                            className="group hover:bg-emerald-50/20 transition-colors"
                          >
                            <td className="px-8 py-6">
                              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-50 shadow-sm border border-gray-100">
                                <img
                                  src={`http://127.0.0.1:8000${product?.image}`}
                                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                  alt={product?.name}
                                />
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <p className="font-bold text-gray-900">
                                {product?.name || "Premium Product"}
                              </p>
                              <p className="text-xs text-gray-400 mt-1 font-medium">
                                {product?.category}
                              </p>
                            </td>
                            <td className="px-8 py-6 text-center font-bold text-gray-600">
                              {item.quantity}
                            </td>
                            <td className="px-8 py-6 text-right">
                              <p className="font-black text-emerald-800">
                                {item.total}{" "}
                                <span className="text-[10px] font-normal text-gray-400">
                                  MAD
                                </span>
                              </p>
                            </td>
                          </tr>
                        );
                      }
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Right: Status Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40 p-8 flex flex-col h-full"
            >
              <h2 className="text-xl font-black text-gray-900 mb-10">
                Status Timeline
              </h2>

              <div className="flex-grow space-y-8 relative">
                {/* Timeline Line */}
                <div className="absolute left-[15px] top-2 bottom-8 w-0.5 bg-gray-100" />

                {statusSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-6 relative z-10"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-500 ${
                        step.active
                          ? "bg-emerald-600 text-white scale-110 shadow-emerald-200"
                          : "bg-white border-2 border-gray-100 text-gray-300"
                      }`}
                    >
                      {step.active ? <CheckCircle2 size={16} /> : step.icon}
                    </div>
                    <div>
                      <p
                        className={`font-bold transition-colors duration-500 ${
                          step.active ? "text-gray-900" : "text-gray-300"
                        }`}
                      >
                        {step.label}
                      </p>
                      {step.active && (
                        <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-0.5">
                          Verified
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-gray-50">
                <button
                  onClick={handleUpdateStatus}
                  disabled={
                    currentStatus.toLowerCase() === "shipped" || isUpdating
                  }
                  className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isUpdating ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Update Order Status <ChevronRight size={18} />
                    </>
                  )}
                </button>
                <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-4 flex items-center justify-center gap-2">
                  <ShieldCheck size={12} /> Encrypted Transaction
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom: Related Products from this Seller
          {relatedProducts.length > 0 && (
            <section className="mt-24">
              <div className="flex items-center gap-4 mb-10">
                <h2 className="text-2xl font-black text-gray-900">
                  More from this Cooperative
                </h2>
                <div className="h-px flex-grow bg-gray-100"></div>
                <Link
                  to="/marketplace"
                  className="text-xs font-bold text-emerald-600 uppercase tracking-widest hover:underline"
                >
                  View Shop
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500"
                  >
                    <div className="aspect-square relative overflow-hidden bg-gray-50">
                      <Link to={`/products_item/${product.id}`}>
                        <img
                          src={`http://127.0.0.1:8000${product.image}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          alt={product.name}
                        />
                      </Link>
                    </div>
                    <div className="p-6">
                      <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest block mb-2">
                        {product.category}
                      </span>
                      <h3 className="font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-1 mb-4">
                        {product.name}
                      </h3>
                      <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                        <p className="text-lg font-black text-emerald-800">
                          {product.price}{" "}
                          <span className="text-[10px] font-normal text-gray-400">
                            MAD
                          </span>
                        </p>
                        <Link
                          to={`/products_item/${product.id}`}
                          className="text-gray-400 hover:text-emerald-600 transition-colors"
                        >
                          <ShoppingBag size={20} />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          )} */}
        </div>
      </div>
    </>
  );
}

export default OrderDetails;
