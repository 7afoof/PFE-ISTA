// import React, { useState } from "react";
// import Cookies from "js-cookie";

// function OrderInfo({
//   addOrderItem,
//   setAddOrderItem,
//   listProducts,
//   setAddOrder,
//   addOrder,
// }) {
//   const [formOrder, setFormOrder] = useState({
//     firsname: "",
//     lastname: "",
//     phone: "",
//     adress: "",
//   });

//   function handleForm(e) {
//     e.preventDefault();

//     const { firsname, lastname, phone, adress } = formOrder;
//     if (!firsname || !lastname || !phone || !adress) {
//       alert("All boxes must be filled in");
//       return;
//     }

//     const userId = localStorage.getItem("idUser");
//     // console.log(userId)
//     const idOrder = new Date().getTime() + Math.random();
//     setAddOrderItem((prev) =>
//       prev.map((item) => ({ ...item, order_id: idOrder }))
//     );
//     // 1️⃣ نجمعو addOrderItem حسب seller_id
//     const ordersBySeller = addOrderItem.reduce((acc, item) => {
//       const product = listProducts.find((p) => p.id === item.product_id);
//       //   if (!product) return acc;
//       const seller_id = product?.seller_id;
//       if (!seller_id) return acc;

//       if (!acc[seller_id]) {
//         acc[seller_id] = { seller_id, total_amount: 0 };
//       }

//       acc[seller_id].total_amount += item.total;

//       return acc;
//     }, {});

//     // 2️⃣ نحولوها array ونضيفو بيانات المستخدم و id فريد
//     const newOrders = Object.values(ordersBySeller).map((order) => ({
//       id: idOrder,
//       seller_id: order.seller_id,
//       user_id: userId,
//       total_amount: order.total_amount,
//       firstname: firsname,
//       lastname: lastname,
//       phone,
//       adress,
//       status: "pending",
//     }));

//     setAddOrder(newOrders);

//     setFormOrder({
//       firsname: "",
//       lastname: "",
//       phone: "",
//       adress: "",
//     });

//     console.log(addOrder);
//     console.log(addOrderItem);

//     fetch("/orders", {
//       method: "POST",
//     //   mode: "cors",
//       headers: {
//         "Content-Type": "application/json",
//         'Accept': 'application/json',
//       },
//       body: JSON.stringify(addOrder),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         alert("Order created successfully ✅");

//         // نمسحو cart
//         setAddOrderItem([]);
//         Cookies.remove("ordersItems");
//       })
//       .catch((err) => {
//         console.error(err);
//         alert("Error creating order");
//       });

//     // setAddOrderItem([]);
//   }

//   function handleOrder(e) {
//     const { name, value } = e.target;

//     setFormOrder((prev) => {
//       return { ...prev, [name]: value };
//     });
//   }

//   return (
//     <div>
//       <form
//         onSubmit={(e) => {
//           handleForm(e);
//         }}
//       >
//         <div>
//           <label htmlFor="firsname">First Name:</label>
//           <input
//             type="text"
//             name="firsname"
//             id="firsname"
//             value={formOrder.firsname}
//             onChange={(e) => {
//               handleOrder(e);
//             }}
//           />
//         </div>
//         <div>
//           <label htmlFor="lastname">Last Name:</label>
//           <input
//             type="text"
//             name="lastname"
//             id="lastname"
//             value={formOrder.lastname}
//             onChange={(e) => {
//               handleOrder(e);
//             }}
//           />
//         </div>
//         <div>
//           <label htmlFor="phone">Phone:</label>
//           <input
//             type="tel"
//             name="phone"
//             id="phone"
//             value={formOrder.phone}
//             onChange={(e) => {
//               handleOrder(e);
//             }}
//           />
//         </div>
//         <div>
//           <label htmlFor="adress">Adress:</label>
//           <input
//             type="text"
//             name="adress"
//             id="adress"
//             value={formOrder.adress}
//             onChange={(e) => {
//               handleOrder(e);
//             }}
//           />
//         </div>
//         <button>Confirm order</button>
//       </form>
//     </div>
//   );
// }

// export default OrderInfo;

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import Cookies from "js-cookie";

// const fadeUp = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0 },
// };

// function OrderInfo({ setAddOrderItem }) {
//   const [form, setForm] = useState({
//     firstname: "",
//     lastname: "",
//     phone: "",
//     adress: "",
//   });

//   function handleSubmit(e) {
//     e.preventDefault();
//     Cookies.remove("ordersItems");
//     setAddOrderItem([]);
//     setForm({
//       firstname: "",
//       lastname: "",
//       phone: "",
//       adress: "",
//     });
//     alert("Order confirmed ✅");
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
//     <motion.section
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.5 }}
//       className="container mx-auto px-6 py-20 max-w-xl"
//     >
//       <h1 className="text-3xl font-bold mb-8">Order information</h1>

//       <motion.form
//         onSubmit={handleSubmit}
//         initial="hidden"
//         animate="visible"
//         variants={{
//           hidden: {},
//           visible: { transition: { staggerChildren: 0.15 } },
//         }}
//         className="bg-white p-8 rounded-2xl shadow space-y-5"
//       >
//         {Object.keys(form).map((field) => (
//           <motion.input
//             key={field}
//             variants={fadeUp}
//             placeholder={field}
//             value={form[field]}
//             onChange={(e) => setForm({ ...form, [field]: e.target.value })}
//             className="w-full border rounded-xl px-4 py-3"
//           />
//         ))}

//         <motion.button
//           whileHover={{ scale: 1.04 }}
//           whileTap={{ scale: 0.96 }}
//           className="w-full bg-emerald-600 text-white py-4 rounded-xl font-semibold"
//         >
//           Confirm order
//         </motion.button>
//       </motion.form>
//     </motion.section>
//     </>
//   );
// }

// export default OrderInfo;

import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Phone,
  MapPin,
  CheckCircle,
  ArrowLeft,
  CreditCard,
  ShieldCheck,
  Loader2,
} from "lucide-react";

function OrderInfo({
  addOrderItem,
  setAddOrderItem,
  listProducts,
  setAddOrder,
  addOrder,
  fetchAllData,
}) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);
  // const [ordersItems, setOrdersItems] = useState([]);
  const [formOrder, setFormOrder] = useState({
    firstname: "",
    lastname: "",
    phone: "",
    adress: "",
  });

  console.log(totalAmount);

  function handleOrder(e) {
    const { name, value } = e.target;
    setFormOrder((prev) => ({ ...prev, [name]: value }));
  }

  

  async function handleForm(e) {
    e.preventDefault();

    const { firstname, lastname, phone, adress } = formOrder;
    if (!firstname || !lastname || !phone || !adress) return;

    setIsLoading(true);

    setTotalAmount(addOrderItem.reduce((acc,o)=>acc+o.total,0));

    const userId = Number(localStorage.getItem("idUser"));

    // 🔹 Group cart items by seller
    const ordersBySeller = addOrderItem.reduce((acc, item) => {
      const product = listProducts.find((p) => p.id === item.product_id);
      const sellerId = product?.seller_id;

      if (!sellerId) return acc;

      if (!acc[sellerId]) {
        acc[sellerId] = { sellerId, total_amount: 0, items: [] };
      }

      // ضيف price لكل item
      const itemWithPrice = {
        ...item,
        price: product.price, // ✅ هنا جبنا الثمن من product
      };

      acc[sellerId].items.push(itemWithPrice);
      acc[sellerId].total_amount += item.total;

      return acc;
    }, {});

    try {
      // 🔹 Create orders & items
      for (const order of Object.values(ordersBySeller)) {
        // 1️⃣ Create Order
        const orderRes = await axios.post("http://127.0.0.1:8000/api/orders", {
          user_id: userId,
          seller_id: order.sellerId,
          firstNameCustomer: firstname,
          lastNameCustomer: lastname,
          phoneCustomer: phone,
          adressCustomer: adress,
          total_amount: order.total_amount,
        });

        const orderId = orderRes.data.data.id; // ✅ REAL ID

        // 2️⃣ Create Order Items
        for (const item of order.items) {
          await axios.post("http://127.0.0.1:8000/api/orders_items", {
            order_id: orderId,
            product_id: item.product_id,
            quantity: item.quantity,
            price: Number(item.price),
            total: Number(item.total),
          });
        }
      }

      // ✅ Success
      setIsSuccess(true);
      setAddOrderItem([]);
      Cookies.remove("ordersItems");

      setTimeout(() => {
        fetchAllData();
        navigate(`/dashboard_user/${userId}`);
      }, 1000);



    } catch (error) {
      console.error("❌ Error creating order:", error.response?.data || error);
    } finally {
      setIsLoading(false);
    }
  }

  const total = addOrderItem.reduce((acc,o)=>acc+o.total,0);

  // ------------------- Success View -------------------
  if (isSuccess) {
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
        <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20 px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-12 text-center max-w-md shadow-xl border border-emerald-100"
          >
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} className="text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Order Confirmed!
            </h2>
            <p className="text-gray-500 mb-8">
              Thank you, {formOrder.firstname}. Your authentic Moroccan products
              will be on their way soon.
            </p>
            <div className="bg-gray-50 rounded-xl p-4 mb-8">
              <p className="text-sm text-gray-400 uppercase font-bold tracking-wider">
                Order Total
              </p>
              <p className="text-2xl font-bold text-emerald-700">
                {total} MAD
              </p>
            </div>
            <p className="text-sm text-gray-400">Redirecting to dashboard...</p>
          </motion.div>
        </div>
      </>
    );
  }

  // ------------------- Checkout Form View -------------------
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
          {/* Header with Back Link */}
          <div className="max-w-4xl mx-auto mb-8">
            <Link
              to="/order"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-emerald-600 transition-colors mb-4"
            >
              <ArrowLeft size={18} /> Back to Cart
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            {/* Left: Form */}
            <div className="md:col-span-2">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
                  <div className="bg-emerald-100 p-2 rounded-lg text-emerald-700">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">
                      Shipping Details
                    </h2>
                    <p className="text-xs text-gray-500">Secure encryption</p>
                  </div>
                </div>

                <form onSubmit={handleForm} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        First Name
                      </label>
                      <div className="relative">
                        <User
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="text"
                          name="firstname"
                          required
                          value={formOrder.firstname}
                          onChange={handleOrder}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                          placeholder="Ali"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Last Name
                      </label>
                      <div className="relative">
                        <User
                          size={18}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="text"
                          name="lastname"
                          required
                          value={formOrder.lastname}
                          onChange={handleOrder}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                          placeholder="Benani"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formOrder.phone}
                        onChange={handleOrder}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                        placeholder="+212 6..."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Delivery Address
                    </label>
                    <div className="relative">
                      <MapPin
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="text"
                        name="adress"
                        required
                        value={formOrder.adress}
                        onChange={handleOrder}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                        placeholder="Street, City, Zip Code"
                      />
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={isLoading || addOrderItem.length === 0}
                      className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-emerald-700 transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={20} className="animate-spin" />{" "}
                          Processing...
                        </>
                      ) : (
                        <>
                          Confirm Order <CreditCard size={20} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right: Summary */}
            <div className="md:col-span-1">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sticky top-32">
                <h3 className="font-bold text-gray-900 mb-4 text-lg">
                  Order Summary
                </h3>

                <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar mb-6">
                  {addOrderItem.map((item, idx) => {
                    const product = listProducts.find(
                      (p) => p.id === item.product_id
                    );
                    return (
                      <div
                        key={idx}
                        className="flex justify-between items-start text-sm"
                      >
                        <div className="flex gap-2">
                          <span className="font-bold text-emerald-600">
                            {item.quantity}x
                          </span>
                          <span className="text-gray-600 line-clamp-1 max-w-[120px]">
                            {product?.name || "Item"}
                          </span>
                        </div>
                        <span className="font-medium text-gray-900">
                          {item.total} MAD
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <div className="flex justify-between text-gray-500 text-sm">
                    <span>Subtotal</span>
                    <span>{total} MAD</span>
                  </div>
                  <div className="flex justify-between text-gray-500 text-sm">
                    <span>Shipping</span>
                    <span className="text-emerald-600 font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-gray-900 font-bold text-lg pt-2">
                    <span>Total</span>
                    <span>{total} MAD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OrderInfo;
