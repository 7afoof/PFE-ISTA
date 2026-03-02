// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function RegisterSeller({ addEmail, addStatus, pricing, fetchAllData,setIsLogin,setIdUser }) {

//   const navigate = useNavigate()

//   const [previewLogo, setPreviewLogo] = useState("");
//   const [previewBanner, setPreviewBanner] = useState("");
//   const [formSeller, setFormSeller] = useState({
//     store_name: "",
//     phone: "",
//     logo: "",
//     banner: "",
//     city: "",
//     address: "",
//     latitude: "",
//     longitude: "",
//     subscription_type: addStatus ? addStatus : "",
//     subscription_expires_at: "",
//     rating: 0,
//     description: "",
//   });
//   const [formUser, setFormUser] = useState({
//     name: "",
//     email: addEmail ? addEmail : "",
//     password: "",
//     role: "seller",
//   });

//   const plans = [
//     {
//       name: pricing.plans.starter,
//       price: 99,
//       products: 10,
//       features: pricing.plans.starter_features,
//     },
//     {
//       name: pricing.plans.pro,
//       price: 199,
//       products: 30,
//       isPopular: true,
//       features: pricing.plans.pro_features,
//     },
//     {
//       name: pricing.plans.premium,
//       price: 299,
//       products: "Unlimited",
//       features: pricing.plans.premium_features,
//     },
//   ];

//   function handleInputSeller(e) {
//     const { name, value } = e.target;

//     setFormSeller((prev) => ({ ...prev, [name]: value }));
//   }
//   function handleInputUser(e) {
//     const { name, value } = e.target;

//     setFormUser((prev) => ({ ...prev, [name]: value }));
//   }

//   function handleImage(e) {
//     const { name } = e.target;
//     const file = e.target.files?.[0];
//     if (!file) return;

//     setFormSeller((prev) => ({
//       ...prev,
//       [name]: file,
//     }));

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       if (name === "logo") {
//         setPreviewLogo(reader.result);
//       } else if (name === "banner") {
//         setPreviewBanner(reader.result);
//       }
//     };
//     reader.readAsDataURL(file);
//   }

//   async function handleForm(e) {
//     e.preventDefault();

//     try {
//       // 1️⃣ نحسب تاريخ نهاية الاشتراك
//       const date = new Date();
//       date.setMonth(date.getMonth() + 1);
//       const formattedDate = date.toISOString().split("T")[0];

//       // 2️⃣ نجيب latitude / longitude
//       const geoRes = await fetch(
//         `https://nominatim.openstreetmap.org/search?format=json&q=${formSeller.address}`
//       );

//       const geoData = await geoRes.json();

//       if (!geoData.length) {
//         alert("Address not found");
//         return;
//       }

//       const latitude = geoData[0].lat;
//       const longitude = geoData[0].lon;

//       // 3️⃣ نحضّر sellerData
//       const sellerData = {
//         ...formSeller,
//         latitude,
//         longitude,
//         subscription_expires_at: formattedDate,
//       };

//       // 4️⃣ validation
//       const {
//         store_name,
//         phone,
//         city,
//         address,
//         logo,
//         banner,
//         subscription_type,
//         description,
//       } = sellerData;

//       const { name, email, password } = formUser;

//       if (
//         !store_name ||
//         !phone ||
//         !city ||
//         !address ||
//         !logo ||
//         !banner ||
//         !subscription_type ||
//         !description ||
//         !name ||
//         !email ||
//         !password
//       ) {
//         alert("All fields are required");
//         return;
//       }

//       // 5️⃣ CREATE USER
//       const userRes = await axios.post(
//         "http://127.0.0.1:8000/api/user_green_house",
//         formUser
//       );

//       const user_id = userRes.data.data.id;

//       // 6️⃣ CREATE SELLER
//       const formData = new FormData();

//       formData.append("user_id", user_id);
//       formData.append("store_name", sellerData.store_name);
//       formData.append("phone", sellerData.phone);
//       formData.append("city", sellerData.city);
//       formData.append("address", sellerData.address);
//       formData.append("latitude", sellerData.latitude);
//       formData.append("longitude", sellerData.longitude);
//       formData.append("subscription_type", sellerData.subscription_type);
//       formData.append(
//         "subscription_expires_at",
//         sellerData.subscription_expires_at
//       );
//       formData.append("description", sellerData.description);
//       formData.append("rating", 0);
//       formData.append("logo", sellerData.logo);
//       formData.append("banner", sellerData.banner);

//       await axios.post("http://127.0.0.1:8000/api/sellers", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       alert("Seller & User created successfully ✅");
//       fetchAllData();
//       setIsLogin(true);
//       setIdUser(user_id);
//       navigate(`/dashboard/${user_id}`);
//     } catch (error) {
//       console.error(error);
//       alert("Something went wrong ❌");
//     }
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
//       <div>
//         <form onSubmit={handleForm}>
//           <div>
//             <h1>Store Information</h1>
//             <div>
//               <label htmlFor="store_name">Store Name</label>
//               <input
//                 type="text"
//                 name="store_name"
//                 id="store_name"
//                 onChange={handleInputSeller}
//               />
//             </div>
//             <div>
//               <label htmlFor="phone">Store Phone Number</label>
//               <input
//                 type="tel"
//                 name="phone"
//                 id="phone"
//                 onChange={handleInputSeller}
//               />
//             </div>
//             <div>
//               <label htmlFor="city">Store City</label>
//               <input
//                 type="text"
//                 name="city"
//                 id="city"
//                 onChange={handleInputSeller}
//               />
//             </div>
//             <div>
//               <label htmlFor="address">Store Address</label>
//               <input
//                 type="text"
//                 name="address"
//                 id="address"
//                 onChange={handleInputSeller}
//               />
//             </div>
//             <div>
//               <label htmlFor="description">Store Description</label>
//               <textarea
//                 type="text"
//                 name="description"
//                 id="description"
//                 onChange={handleInputSeller}
//               />
//             </div>
//             <div>
//               <label>
//                 Store Logo
//                 <input
//                   name="logo"
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImage}
//                   className="hidden"
//                 />
//               </label>
//               <img src={previewLogo} alt="preview_logo" />
//               <label>
//                 Store Banner
//                 <input
//                   name="banner"
//                   type="file"
//                   accept="image/*"
//                   onChange={handleImage}
//                   className="hidden"
//                 />
//               </label>
//               <img src={previewBanner} alt="preview_banner" />
//             </div>
//             <div>
//               {plans.map((plan, index) => (
//                 <div key={index}>
//                   <h3>{plan.name}</h3>
//                   <p>{plan.price} MAD/month</p>
//                   <p>
//                     {pricing.limit.replace("{count}", String(plan.products))}
//                   </p>
//                   <ul className="space-y-5 mb-8">
//                     {plan.features.map((feature, idx) => (
//                       <li key={idx}>
//                         <span>{feature}</span>
//                       </li>
//                     ))}
//                   </ul>
//                   <input
//                     type="radio"
//                     name="subscription_type"
//                     checked={formSeller.subscription_type === plan.name}
//                     value={plan.name}
//                     onChange={handleInputSeller}
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div>
//             <h1>Seller Authenication</h1>
//             <div>
//               <div>
//                 <label htmlFor="name">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   id="name"
//                   onChange={handleInputUser}
//                 />
//               </div>
//               <div>
//                 <label htmlFor="email">Email</label>
//                 <input
//                   type="email"
//                   name="email"
//                   id="email"
//                   onChange={handleInputUser}
//                 />
//               </div>
//               <div>
//                 <label htmlFor="password">Password</label>
//                 <input
//                   type="password"
//                   name="password"
//                   id="password"
//                   onChange={handleInputUser}
//                 />
//               </div>
//             </div>
//           </div>
//           <button>Create Store</button>
//           <div></div>
//         </form>
//       </div>
//     </>
//   );
// }

// export default RegisterSeller;

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
  Store,
  User,
  Mail,
  Lock,
  MapPin,
  Phone,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Star,
  Globe,
} from "lucide-react";

// Types based on the project structure

const PLANS = [
  {
    name: "Starter",
    price: 99,
    products: 10,
    features: ["Standard Support", "Basic Analytics", "Standard Visibility"],
  },
  {
    name: "Pro",
    price: 199,
    products: 30,
    isPopular: true,
    features: [
      "Priority Support",
      "Advanced Analytics",
      "Featured in Search",
      "Social Media Shoutout",
    ],
  },
  {
    name: "Premium",
    price: 299,
    products: "Unlimited",
    features: [
      "Dedicated Manager",
      "Full Data Access",
      "Top Category Placement",
      "0% Transaction Fee",
    ],
  },
];

function RegisterSeller({
  addEmail,
  addStatus,
  pricing,
  fetchAllData,
  setIsLogin,
  setIdUser,
}) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewLogo, setPreviewLogo] = useState("");
  const [previewBanner, setPreviewBanner] = useState("");

  const [formSeller, setFormSeller] = useState({
    store_name: "",
    phone: "",
    logo: "",
    banner: "",
    city: "",
    address: "",
    subscription_type: "",
    description: "",
  });

  const [formUser, setFormUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "seller",
  });

  function handleInputSeller(e) {
    const { name, value } = e.target;
    setFormSeller((prev) => ({ ...prev, [name]: value }));
  }

  function handleInputUser(e) {
    const { name, value } = e.target;
    setFormUser((prev) => ({ ...prev, [name]: value }));
  }

  function handleImage(e) {
    const { name } = e.target;
    const file = e.target.files?.[0];
    if (!file) return;

    setFormSeller((prev) => ({
      ...prev,
      [name]: file,
    }));

    const reader = new FileReader();
    reader.onloadend = () => {
      if (name === "logo") {
        setPreviewLogo(reader.result);
      } else if (name === "banner") {
        setPreviewBanner(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleForm(e) {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1️⃣ نحسب تاريخ نهاية الاشتراك
      const date = new Date();
      date.setMonth(date.getMonth() + 1);
      const formattedDate = date.toISOString().split("T")[0];

      // 2️⃣ نجيب latitude / longitude
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${formSeller.address}`
      );

      const geoData = await geoRes.json();

      if (!geoData.length) {
        alert("Address not found");
        return;
      }

      const latitude = geoData[0].lat;
      const longitude = geoData[0].lon;

      // 3️⃣ نحضّر sellerData
      const sellerData = {
        ...formSeller,
        latitude,
        longitude,
        subscription_expires_at: formattedDate,
      };

      // 4️⃣ validation
      const {
        store_name,
        phone,
        city,
        address,
        logo,
        banner,
        subscription_type,
        description,
      } = sellerData;

      const { name, email, password, role } = formUser;

      if (
        !store_name ||
        !phone ||
        !city ||
        !address ||
        !logo ||
        !banner ||
        !subscription_type ||
        !description ||
        !name ||
        !email ||
        !password
      ) {
        alert("All fields are required");
        return;
      }

      // 5️⃣ CREATE USER
      const userRes = await axios.post(
        "http://127.0.0.1:8000/api/user_green_house",
        formUser
      );

      const user_id = userRes.data.data.id;

      // 6️⃣ CREATE SELLER
      const formData = new FormData();

      formData.append("user_id", user_id);
      formData.append("store_name", sellerData.store_name);
      formData.append("phone", sellerData.phone);
      formData.append("city", sellerData.city);
      formData.append("address", sellerData.address);
      formData.append("latitude", sellerData.latitude);
      formData.append("longitude", sellerData.longitude);
      formData.append("subscription_type", sellerData.subscription_type);
      formData.append(
        "subscription_expires_at",
        sellerData.subscription_expires_at
      );
      formData.append("description", sellerData.description);
      formData.append("rating", 0);
      formData.append("logo", sellerData.logo);
      formData.append("banner", sellerData.banner);

      await axios.post("http://127.0.0.1:8000/api/sellers", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Seller & User created successfully ✅");
      fetchAllData();
      setIsLogin(true);
      setIdUser(user_id);
      navigate(`/dashboard/${user_id}`);
    } catch (error) {
      console.error(error);
      alert("Something went wrong ❌");
    } finally {
      setIsSubmitting(false);
    }
  }

  // async function handleForm(e) {
  //   e.preventDefault();
  //   setIsSubmitting(true);

  //   try {
  //     // Simulate validation & processing
  //     // await new Promise((resolve) => setTimeout(resolve, 2000));

  //     const { store_name, phone, city, address, description } = formSeller;
  //     const { name, email, password } = formUser;

  //     if (
  //       !store_name ||
  //       !phone ||
  //       !city ||
  //       !address ||
  //       !name ||
  //       !email ||
  //       !password
  //     ) {
  //       alert("Please fill in all required fields.");
  //       setIsSubmitting(false);
  //       return;
  //     }

  //     // In a real app:
  //     // const formData = new FormData();
  //     // ... append everything ...
  //     // await axios.post("...", formData);

  //     alert("Store Created Successfully! Welcome to GreenHouse. ✅");

  //     navigate("/dashboard");
  //   } catch (error) {
  //     console.error(error);
  //     alert("Something went wrong ❌");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // }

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
      <div className="min-h-screen bg-[#f8fafc] pt-28 pb-20 selection:bg-emerald-100 selection:text-emerald-900">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Header Area */}
          <header className="mb-12">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-600 font-bold text-sm mb-4 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">
              Become a Seller
            </h1>
            <p className="text-gray-500 mt-2 font-medium">
              Empower your cooperative by reaching customers nationwide.
            </p>
          </header>

          <form
            onSubmit={handleForm}
            className="flex flex-col lg:flex-row gap-12 items-start"
          >
            {/* Left Side: Forms */}
            <div className="w-full lg:w-[60%] space-y-8">
              {/* Store Information Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-8 md:p-12"
              >
                <div className="flex items-center gap-3 mb-10">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                    <Store size={20} />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Store Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      Store Name
                    </label>
                    <input
                      type="text"
                      name="store_name"
                      value={formSeller.store_name}
                      onChange={handleInputSeller}
                      placeholder="e.g. Atlas Cooperative"
                      className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formSeller.phone}
                      onChange={handleInputSeller}
                      placeholder="+212 6..."
                      className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formSeller.city}
                      onChange={handleInputSeller}
                      placeholder="e.g. Agadir"
                      className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      Full Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formSeller.address}
                      onChange={handleInputSeller}
                      placeholder="Street name, District..."
                      className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2 mb-8">
                  <label className="text-sm font-bold text-gray-700">
                    Store Description
                  </label>
                  <textarea
                    name="description"
                    rows={3}
                    value={formSeller.description}
                    onChange={handleInputSeller}
                    placeholder="Tell customers about your cooperative's mission and history..."
                    className="w-full px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-700">
                      Visual Branding
                    </label>
                    <div className="flex flex-col gap-3">
                      <label className="flex items-center gap-3 px-5 py-3 bg-gray-50 border border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-emerald-50 hover:border-emerald-300 transition-all group">
                        <Upload
                          size={18}
                          className="text-gray-400 group-hover:text-emerald-500"
                        />
                        <span className="text-sm font-bold text-gray-500 group-hover:text-emerald-700">
                          Upload Store Logo
                        </span>
                        <input
                          name="logo"
                          type="file"
                          accept="image/*"
                          onChange={handleImage}
                          className="hidden"
                        />
                      </label>
                      <label className="flex items-center gap-3 px-5 py-3 bg-gray-50 border border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-emerald-50 hover:border-emerald-300 transition-all group">
                        <ImageIcon
                          size={18}
                          className="text-gray-400 group-hover:text-emerald-500"
                        />
                        <span className="text-sm font-bold text-gray-500 group-hover:text-emerald-700">
                          Upload Store Banner
                        </span>
                        <input
                          name="banner"
                          type="file"
                          accept="image/*"
                          onChange={handleImage}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-700">
                      Subscription Plan
                    </label>
                    <div className="relative">
                      <select
                        name="subscription_type"
                        value={formSeller.subscription_type}
                        onChange={handleInputSeller}
                        className="w-full appearance-none px-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-bold text-gray-700"
                      >
                        <option value="">Choose a plan</option>
                        {PLANS.map((plan) => (
                          <option key={plan.name} value={plan.name}>
                            {plan.name} Plan - {plan.price} MAD/mo
                          </option>
                        ))}
                      </select>
                      <ChevronRight
                        size={18}
                        className="absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Seller Authentication Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-8 md:p-12"
              >
                <div className="flex items-center gap-3 mb-10">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                    <ShieldCheck size={20} />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Seller Authentication
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      Account Manager Name
                    </label>
                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="text"
                        name="name"
                        value={formUser.name}
                        onChange={handleInputUser}
                        placeholder="Full Name"
                        className="w-full pl-12 pr-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="email"
                        name="email"
                        value={formUser.email}
                        onChange={handleInputUser}
                        placeholder="you@cooperative.ma"
                        className="w-full pl-12 pr-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">
                      Account Password
                    </label>
                    <div className="relative">
                      <Lock
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="password"
                        name="password"
                        value={formUser.password}
                        onChange={handleInputUser}
                        placeholder="Minimum 8 characters"
                        className="w-full pl-12 pr-5 py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all text-sm"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto px-12 py-5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-[2rem] shadow-2xl shadow-emerald-100 transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Create My Store <Zap size={20} />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Side: Preview */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full lg:w-[40%] sticky top-32"
            >
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">
                Live Store Preview
              </h3>

              <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl shadow-gray-200/50 overflow-hidden group">
                {/* Banner Preview */}
                <div className="h-40 bg-gray-100 relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    {previewBanner ? (
                      <motion.img
                        key={previewBanner}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        src={previewBanner}
                        className="w-full h-full object-cover"
                        alt="banner preview"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-200">
                        <ImageIcon size={32} />
                        <span className="text-[10px] font-black uppercase tracking-widest mt-2">
                          Banner Area
                        </span>
                      </div>
                    )}
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Info Preview */}
                <div className="px-8 pb-8 -mt-10 relative z-10">
                  <div className="flex flex-col md:flex-row items-end gap-6 mb-8">
                    <div className="w-24 h-24 rounded-2xl border-4 border-white bg-white shadow-xl overflow-hidden flex-shrink-0">
                      {previewLogo ? (
                        <img
                          src={previewLogo}
                          className="w-full h-full object-cover"
                          alt="logo"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-200">
                          <Store size={24} />
                        </div>
                      )}
                    </div>
                    <div className="flex-grow pb-2">
                      <h4 className="text-2xl font-black text-gray-900 leading-tight truncate max-w-[200px]">
                        {formSeller.store_name || "Cooperative Name"}
                      </h4>
                      <p className="flex items-center gap-1.5 text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">
                        <MapPin size={12} className="text-emerald-500" />{" "}
                        {formSeller.city || "Location"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-6 border-t border-gray-50">
                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed italic">
                      "
                      {formSeller.description ||
                        "Your store description will appear here..."}
                      "
                    </p>

                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[9px] font-black uppercase tracking-widest rounded-full">
                        Official Cooperative
                      </span>
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[9px] font-black uppercase tracking-widest rounded-full flex items-center gap-1">
                        <Star size={10} fill="currentColor" /> 5.0 Rating
                      </span>
                    </div>
                  </div>

                  <div className="mt-10 grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-2xl">
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">
                        Products
                      </p>
                      <p className="text-lg font-black text-gray-900">0</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-2xl">
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">
                        Plan
                      </p>
                      <p className="text-lg font-black text-emerald-600">
                        {formSeller.subscription_type}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-3xl shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                    <Globe size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Reach a Global Audience
                    </p>
                    <p className="text-xs text-gray-400">
                      GreenHouse manages international shipping.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-3xl shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">
                      Verified & Secure
                    </p>
                    <p className="text-xs text-gray-400">
                      Every transaction is fully protected.
                    </p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </form>
        </div>
      </div>
    </>
  );
}

export default RegisterSeller;
