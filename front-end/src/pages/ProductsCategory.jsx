// import { Link } from "react-router-dom";
// import React from "react";

// function ProductsCategory({ category, listProducts }) {
//   const productsCategory = listProducts.filter((p) => p.category === category);

//   return (
//     <div>
//       <h4>More items from this category:</h4>
//       {productsCategory.map((p) => (
//         <div key={p.id}>
//           <div>
//             <img src={p.image} alt={`image ${p.name}`} />
//             <p>{p.category}</p>
//             <Link to={`/products_item/${p.id}`}>
//               <p>{p.name}</p>
//             </Link>
//             <p>{p.description}</p>
//             <div>
//               <p>{p.price} MAD</p>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default ProductsCategory;

// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/navigation";

// function ProductsCategory({ category, listProducts }) {
//   const products = listProducts.filter(
//     (p) => p.category === category
//   );

//   if (products.length <= 1) return null;

//   return (

//     <section className="mt-24">
//       <motion.h3
//         initial={{ opacity: 0, x: -40 }}
//         whileInView={{ opacity: 1, x: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.5 }}
//         className="text-2xl font-bold mb-8"
//       >
//         More items from this category
//       </motion.h3>

//       <Swiper
//         modules={[Autoplay, Navigation]}
//         navigation
//         autoplay={{ delay: 3000 }}
//         spaceBetween={24}
//         breakpoints={{
//           320: { slidesPerView: 1.2 },
//           640: { slidesPerView: 2.2 },
//           1024: { slidesPerView: 4 },
//         }}
//       >
//         {products.map((p) => (
//           <SwiperSlide key={p.id}>
//             <motion.div
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               whileHover={{ y: -10 }}
//               transition={{ duration: 0.4 }}
//               className="bg-white rounded-2xl shadow hover:shadow-xl overflow-hidden h-full flex flex-col"
//             >
//               <img
//                 src={p.image}
//                 alt={p.name}
//                 className="h-48 w-full object-cover"
//               />

//               <div className="p-4 flex flex-col flex-grow">
//                 <span className="text-xs font-bold text-emerald-600 uppercase">
//                   {p.category}
//                 </span>

//                 <Link
//                   to={`/products_item/${p.id}`}
//                   className="font-semibold hover:text-emerald-700"
//                 >
//                   {p.name}
//                 </Link>

//                 <p className="text-sm text-gray-500 mt-2 line-clamp-2">
//                   {p.description}
//                 </p>

//                 <div className="mt-auto pt-4 flex justify-between">
//                   <span className="font-bold text-emerald-700">
//                     {p.price} MAD
//                   </span>
//                   <span className="text-emerald-600 text-sm">
//                     View →
//                   </span>
//                 </div>
//               </div>
//             </motion.div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </section>
//   );
// }

// export default ProductsCategory;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";

const ProductsCategory = ({ category, listProducts }) => {
  const productsCategory = listProducts.filter((p) => p.category === category);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [isPaused, setIsPaused] = useState(false);

  // Responsive items per page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerPage(1);
      else if (window.innerWidth < 1024) setItemsPerPage(2);
      else setItemsPerPage(4);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex, isPaused, itemsPerPage, productsCategory.length]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + itemsPerPage >= productsCategory.length ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0
        ? Math.max(0, productsCategory.length - itemsPerPage)
        : prevIndex - 1
    );
  };

  if (productsCategory.length === 0) return null;

  return (
    <div className="mt-20 border-t border-gray-100 pt-16">
      <div className="flex justify-between items-end mb-8 px-2">
        <div>
          <h4 className="text-2xl font-bold text-gray-900">
            You might also like
          </h4>
          <p className="text-gray-500 text-sm mt-1">
            More authentic items from{" "}
            <span className="text-emerald-600 font-medium">{category}</span>
          </p>
        </div>

        {productsCategory.length > itemsPerPage && (
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600 transition-colors shadow-sm"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-white border border-gray-200 text-gray-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-600 transition-colors shadow-sm"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>

      <div
        className="relative overflow-hidden p-2 -m-2"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          className="flex gap-6"
          animate={{ x: `-${currentIndex * (100 / itemsPerPage)}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{
            width: `${(productsCategory.length / itemsPerPage) * 100}%`,
          }}
        >
          {productsCategory.map((p) => (
            <div
              key={p.id}
              className="relative flex-shrink-0"
              style={{
                width: `calc(${100 / productsCategory.length}% - ${
                  (24 * (itemsPerPage - 1)) / productsCategory.length
                }px)`,
              }}
            >
              <Link
                to={`/products_item/${p.id}`}
                className="group block h-full"
              >
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  {/* Image Area */}
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={`http://127.0.0.1:8000${p.image}`}
                      alt={p.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <span className="bg-white text-emerald-900 p-2.5 rounded-full shadow-lg flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                        <ShoppingBag size={18} />
                      </span>
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="p-5 flex flex-col flex-grow">
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
                      {p.category}
                    </span>
                    <h5 className="font-bold text-gray-900 mb-1 group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {p.name}
                    </h5>
                    <p className="text-gray-500 text-xs line-clamp-2 mb-3 flex-grow leading-relaxed">
                      {p.description}
                    </p>
                    <div className="text-lg font-bold text-emerald-700 mt-auto">
                      {p.price}{" "}
                      <span className="text-xs font-normal text-gray-400">
                        MAD
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Dots Indicator */}
      {productsCategory.length > itemsPerPage && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({
            length: Math.ceil(productsCategory.length - itemsPerPage + 1),
          }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === idx
                  ? "w-6 bg-emerald-500"
                  : "w-1.5 bg-gray-300 hover:bg-emerald-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsCategory;
