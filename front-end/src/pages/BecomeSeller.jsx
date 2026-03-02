
import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { CheckCircle, BarChart, Globe, Users, ArrowRight, AlertCircle } from 'lucide-react';
import Reveal from '../components/Reveal';
import { motion } from "framer-motion";


// Define props based on your request, making them optional to prevent crashes if not passed immediately


const BecomeSeller = ({ 
  isLogin, 
  setAddEmail, 
  ListUsers,
  sellerLanding
}) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  // Redirect if already logged in
  if (isLogin) {
    return <Navigate to="/" replace />;
  }

  function handleEmail() {
    setError(""); // Reset error
    
    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    const emailExists = ListUsers?.some(user => user.email === email);
    
    if (emailExists) {
      setError("This email already exists. Please login instead.");
      return;
    }

    // Update global state
    setAddEmail(email);

    // Navigate to register page
    navigate("/register_seller");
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
    <div className="bg-white min-h-screen font-sans">
      {/* --- HERO SECTION --- */}
      <div className="relative bg-amber-50 pt-24 pb-32 overflow-hidden">
        {/* Decorative background blob */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center relative z-10">
          
          {/* Left Content */}
          <div className="md:w-1/2 mb-16 md:mb-0">
            <Reveal>
              <div className="inline-block px-4 py-1.5 bg-amber-100 text-amber-800 rounded-full text-sm font-bold mb-6 tracking-wide shadow-sm">
                {sellerLanding.badge}
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                {sellerLanding.title_start} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">{sellerLanding.title_end}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-lg">
                {sellerLanding.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="flex flex-col gap-3 max-w-md">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={sellerLanding.email_placeholder} 
                    className={`flex-1 px-6 py-4 rounded-xl border ${error ? 'border-red-300 ring-2 ring-red-100' : 'border-gray-300'} focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none shadow-sm transition-all text-gray-700 bg-white`}
                  />
                  <button 
                    onClick={handleEmail}
                    className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 shadow-emerald-600/20 whitespace-nowrap"
                  >
                    {sellerLanding.btn_start}
                  </button>
                </div>
                
                {/* Error Message */}
                {error && (
                  <div className="flex items-center gap-2 text-red-600 text-sm animate-fade-in">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                )}
                
                <p className="mt-2 text-sm text-gray-500 flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500" /> {sellerLanding.no_card}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2 md:pl-12 relative perspective-1000">
            <Reveal delay={0.3}>
              <div className="relative group">
                {/* Background glow */}
                <div className="absolute -inset-4 bg-emerald-400/20 rounded-3xl blur-2xl transform rotate-6 transition-all duration-500 group-hover:rotate-3"></div>
                
                <img 
                  src="BEcomeSeller.jpg" 
                  alt="Moroccan Products" 
                  className="rounded-2xl shadow-2xl border-4 border-white relative z-10 transform transition-transform duration-700 hover:scale-[1.02]"
                />
                
                {/* Floating Sales Card Animation */}
                <div className="absolute -bottom-8 -left-8 bg-white p-5 rounded-2xl shadow-xl z-20 flex items-center gap-4 animate-[bounce_4s_infinite]">
                  <div className="bg-emerald-100 p-3 rounded-xl">
                    <BarChart size={28} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">{sellerLanding.weekly_sales}</p>
                    <p className="text-2xl font-bold text-gray-900 font-numeric">+1,240 <span className="text-sm text-gray-400">MAD</span></p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* --- BENEFITS SECTION --- */}
      <div className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal width="100%">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold text-gray-900">{sellerLanding.why_title}</h2>
              <div className="h-1 w-24 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Globe, title: sellerLanding.b1_title, desc: sellerLanding.b1_desc },
              { icon: Users, title: sellerLanding.b2_title, desc: sellerLanding.b2_desc },
              { icon: BarChart, title: sellerLanding.b3_title, desc: sellerLanding.b3_desc },
              { icon: CheckCircle, title: sellerLanding.b4_title, desc: sellerLanding.b4_desc }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1} className="h-full">
                <div className="h-full p-8 rounded-2xl bg-gray-50 hover:bg-white border border-transparent hover:border-emerald-100 hover:shadow-xl transition-all duration-300 group cursor-default text-center">
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-white text-emerald-600 shadow-sm mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                    <item.icon size={32} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-emerald-700 transition-colors">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* --- PRICING CTA --- */}
      <div className="bg-gray-900 py-24 relative overflow-hidden">
        {/* Geometric Shapes */}
        <div className="absolute top-0 right-0 w-2/3 h-full bg-emerald-900/20 -skew-x-12 transform origin-top-right translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">{sellerLanding.pricing_title}</h2>
            <p className="text-xl text-emerald-100/80 mb-10 max-w-2xl mx-auto font-light">
              {sellerLanding.pricing_sub}
            </p>
            <Link 
              to="/pricing" 
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-emerald-950 font-bold rounded-full hover:bg-emerald-50 hover:scale-105 transition-all duration-300 shadow-xl shadow-emerald-900/50"
            >
              {sellerLanding.view_plans} <ArrowRight size={20} />
            </Link>
          </Reveal>
        </div>
      </div>
    </div>
  </>
  );
};

export default BecomeSeller;
