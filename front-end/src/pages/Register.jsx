import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, Mail, Lock, AlertCircle, UserPlus } from "lucide-react";
import axios from "axios";

export default function Register({ setIsLogin, setIdUser, fetchAllData, incre }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const t = {
    title: incre?.title_register || "Create your account",
    subtitle: incre?.subtitle_register || "Join GreenHouse and start shopping.",
    name: incre?.name || "Full name",
    email: incre?.email_login || "Email",
    password: incre?.pass_word || "Password",
    confirm: incre?.confirm_password || "Confirm password",
    haveAccount: incre?.have_account || "Already have an account?",
    loginHere: incre?.login_here || "Login here",
    btn: incre?.register_btn || "Create account",
    errFill: incre?.err_fill || "Please fill in all fields.",
    errPass: incre?.err_pass || "Passwords do not match.",
    errEmail: incre?.err_email || "Please enter a valid email.",
    errGeneric: incre?.error_msg || "Something went wrong. Please try again.",
    success: incre?.success_register || "Account created successfully ✅",
  };

  function handleInputs(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (message) setMessage("");
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const { name, email, password, confirmPassword } = form;

      if (!name || !email || !password || !confirmPassword) {
        setMessage(t.errFill);
        setIsLoading(false);
        return;
      }

      if (!isValidEmail(email)) {
        setMessage(t.errEmail);
        setIsLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        setMessage(t.errPass);
        setIsLoading(false);
        return;
      }

      // ✅ create normal user (customer)
      const payload = {
        name,
        email,
        password,
        role: "customer",
      };

      const res = await axios.post(
        "http://127.0.0.1:8000/api/user_green_house",
        payload
      );

      const newId = res?.data?.data?.id;

      // refresh lists if provided
      if (typeof fetchAllData === "function") {
        try {
          await fetchAllData();
        } catch (err) {
          // ignore refresh errors
        }
      }

      setIsLogin(true);
      if (newId) setIdUser(newId);

      // Go to marketplace for customers (dashboard redirects customers anyway)
      navigate("/marketplace");
    } catch (error) {
      console.error(error);
      // إذا كان backend كيرجع message
      const apiMsg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message;

      setMessage(apiMsg || t.errGeneric);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-950 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-10 items-center">
        {/* Left side (branding) */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-white hidden lg:block"
        >
          <div className="max-w-md">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
              <UserPlus size={18} />
              <span className="font-semibold">GreenHouse</span>
            </div>

            <h1 className="mt-6 text-5xl font-black leading-tight">
              {t.title}
            </h1>
            <p className="mt-4 text-emerald-100/90 text-lg font-medium">
              {t.subtitle}
            </p>

            <div className="mt-10 space-y-4 text-emerald-100/90">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                  <User size={18} />
                </div>
                <span className="font-semibold">
                  Fast account creation
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Mail size={18} />
                </div>
                <span className="font-semibold">
                  Access marketplace instantly
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Lock size={18} />
                </div>
                <span className="font-semibold">
                  Secure & simple
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right side (form) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] shadow-2xl shadow-black/30 border border-white/10 p-8 md:p-12"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                {t.title}
              </h2>
              <p className="text-gray-500 font-medium mt-1">
                {t.subtitle}
              </p>
            </div>

            <Link
              to="/"
              className="text-sm font-bold text-emerald-700 hover:text-emerald-600"
            >
              Home
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                {t.name}
              </label>
              <div className="relative">
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInputs}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-medium"
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                {t.email}
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputs}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-medium"
                  placeholder="example@email.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                {t.password}
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleInputs}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                {t.confirm}
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleInputs}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {message && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-100 rounded-2xl px-4 py-3">
                <AlertCircle size={18} />
                <p className="text-sm font-semibold">{message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-2xl py-3.5 font-black text-white bg-emerald-700 hover:bg-emerald-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Creating..." : t.btn}
            </button>

            <p className="text-center text-gray-500 font-medium">
              {t.haveAccount}{" "}
              <Link
                to="/login"
                className="font-bold text-emerald-700 hover:text-emerald-600"
              >
                {t.loginHere}
              </Link>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}