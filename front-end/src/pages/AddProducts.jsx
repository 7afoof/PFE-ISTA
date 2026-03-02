import React, { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Plus,
  Tag,
  FileText,
  Euro,
  Star,
  ChevronDown,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import Stars from "../components/Stars";

function AddProducts({ listSellers,fetchAllData,addProducts }) {
  const user_id = Number(localStorage.getItem("idUser"));
  const seller_id = listSellers.find((s) => s.user_id === user_id)?.id || 1;

  const [formAddProduct, setFormAddProduct] = useState({
    seller_id: seller_id,
    name: "",
    category: "",
    description: "",
    price: "",
    image: "",
    rating: 5,
  });

  const [preview, setPreview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormAddProduct((prev) => ({
      ...prev,
      image: file,
    }));

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function handleInput(e) {
    const { name, value } = e.target;
    setFormAddProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleForm(e) {
    e.preventDefault();
    setIsSubmitting(true);

    const { name, category, description, price, image,rating } = formAddProduct;

    if (!name || !category || !description || Number(price) <= 0 || !image) {
      alert(addProducts.alerts.allFields);
      setIsSubmitting(false);
      return;
    }
    
    try {
      const formData = new FormData();
      formData.append("seller_id", seller_id);
      formData.append("name", name);
      formData.append("category", category);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("image", image);
      formData.append("rating", rating);
      
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const res = await axios.post(
        "http://127.0.0.1:8000/api/products",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(addProducts.alerts.addedOk);
      fetchAllData()
      console.log(res.data);
      setFormAddProduct({
        seller_id,
        name: "",
        category: "",
        description: "",
        price: "",
        image: "",
        rating: 0,
      });
      setPreview("");
    } catch (error) {
      console.error(error);
      alert(addProducts.alerts.addedErr);
    }
      // Mocking the request for the frontend demo

      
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
      <div className="min-h-screen bg-[#f1f3f5] pt-32 pb-20 selection:bg-emerald-100">
        <div className="container mx-auto px-6 max-w-6xl">
          <header className="mb-12">
            <Link
              to={`/dashboard/${user_id}`}
              className="inline-flex items-center gap-2 text-gray-400 hover:text-emerald-600 font-bold text-sm mb-4 transition-colors"
            >
              <ArrowLeft size={16} /> {addProducts.header.back}
            </Link>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">
              {addProducts.hero.title}
            </h1>
          </header>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-grow w-full lg:w-3/5 bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-10 lg:p-14"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-10 flex items-center gap-3">
                {addProducts.form.sectionTitle}
              </h2>

              <form onSubmit={handleForm} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-gray-700">
                        {addProducts.form.productName}
                      </label>
                      <span className="text-[10px] font-bold text-gray-300 bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
                        {addProducts.form.selectId}
                      </span>
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formAddProduct.name}
                      onChange={handleInput}
                      placeholder={addProducts.form.productNamePlaceholder}
                      className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      {addProducts.form.category}
                    </label>
                    <div className="relative">
                      <select
                        name="category"
                        value={formAddProduct.category}
                        onChange={handleInput}
                        className="w-full appearance-none px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all text-gray-600 pr-12"
                      >
                        <option value="">{addProducts.form.selectCategory}</option>
                        <option value="Health">{addProducts.form.Health}</option>
                        <option value="Spices">{addProducts.form.Spices}</option>
                        <option value="Food">{addProducts.form.Food}</option>
                        <option value="Drinks">{addProducts.form.Drinks}</option>
                        <option value="Supplements">{addProducts.form.Supplements}</option>
                      </select>
                      <ChevronDown
                        size={18}
                        className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">
                    {addProducts.form.description}
                  </label>
                  <textarea
                    name="description"
                    rows={4}
                    value={formAddProduct.description}
                    onChange={handleInput}
                    placeholder={addProducts.form.descriptionPlaceholder}
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-gray-300 resize-none"
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-end">
                  <div className="w-full md:w-1/3 space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      {addProducts.form.price}
                    </label>
                    <div className="relative">
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                        {addProducts.form.currency}
                      </span>
                      <input
                        type="number"
                        name="price"
                        value={formAddProduct.price}
                        onChange={handleInput}
                        className="w-full pl-16 pr-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all font-bold text-gray-700"
                      />
                    </div>
                  </div>

                  <div className="flex-grow space-y-2">
                    <label className="text-sm font-bold text-gray-700">
                      {addProducts.form.imageUploadLabel}
                    </label>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl cursor-pointer transition-all shadow-lg shadow-emerald-100 active:scale-95 flex-grow">
                        <Upload size={18} />
                        {addProducts.form.uploadImage}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImage}
                          className="hidden"
                        />
                      </label>
                      <AnimatePresence>
                        {preview && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 border-2 border-white shadow-sm flex-shrink-0"
                          >
                            <img
                              src={preview}
                              alt="preview"
                              className="w-full h-full object-cover"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-8">
                  <div className="space-y-2 w-full sm:w-auto">
                    <p className="text-sm font-bold text-gray-700 mb-2">
                      {addProducts.form.ratingLabel}
                    </p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() =>
                            setFormAddProduct((p) => ({ ...p, rating: s }))
                          }
                          className={`transition-colors ${
                            s <= formAddProduct.rating
                              ? "text-emerald-500"
                              : "text-gray-200"
                          }`}
                        >
                          <Star
                            size={24}
                            fill={
                              s <= formAddProduct.rating
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-10 py-5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-[2rem] shadow-2xl shadow-emerald-100 transition-all hover:-translate-y-1 active:scale-95 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                    ) : (
                      addProducts.form.createProduct
                    )}
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Preview Card */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="w-full lg:w-[320px] sticky top-32"
            >
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6">
                {addProducts.preview.title}
              </h3>

              <div className="bg-white rounded-[2rem] border border-gray-100 shadow-2xl shadow-gray-200/50 overflow-hidden">
                <div className="aspect-[4/3] bg-gray-50 relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    {preview ? (
                      <motion.img
                        key={preview}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        src={preview}
                        className="w-full h-full object-cover"
                        alt="preview"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-gray-200">
                        <ImageIcon size={48} className="mb-2" />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          {addProducts.preview.noImage}
                        </span>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="p-8">
                  <h4 className="text-xl font-black text-gray-900 mb-1 truncate">
                    {formAddProduct.name || addProducts.form.productName}
                  </h4>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">
                    {formAddProduct.category || addProducts.form.category}
                  </p>

                  <div className="flex justify-between items-center mb-6">
                    <span className="text-2xl font-black text-emerald-900">
                      {formAddProduct.price
                        ? Number(formAddProduct.price).toFixed(2)
                        : "0.00"}{" "}
                      <span className="text-sm font-medium text-gray-400">
                        {addProducts.form.currency}
                      </span>
                    </span>
                  </div>

                  <div className="flex gap-1 text-emerald-500">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        size={14}
                        fill={
                          s <= formAddProduct.rating ? "currentColor" : "none"
                        }
                        className={
                          s > formAddProduct.rating ? "text-gray-200" : ""
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-emerald-50 rounded-2xl p-6 border border-emerald-100 flex items-start gap-4">
                <AlertCircle
                  className="text-emerald-600 flex-shrink-0"
                  size={20}
                />
                <p className="text-xs text-emerald-800/70 font-medium leading-relaxed">
                  {addProducts.alerts.reviewNote}
                </p>
              </div>
            </motion.aside>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddProducts;
