"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { UserPlus, Mail, Lock, User, Briefcase, Phone, Loader2, CheckCircle } from "lucide-react";

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    businessName: "",
    phone: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => router.push("/login"), 3000);
      } else {
        const data = await response.json();
        setError(data.error || "Registration failed");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-background px-6">
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[40px] shadow-2xl text-center max-w-md w-full border border-brand-primary/10"
        >
          <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-serif font-bold mb-4">Account Created!</h2>
          <p className="text-brand-text/60 mb-8">Welcome to the Shree Radha network. Redirecting you to login...</p>
          <Link href="/login" className="text-brand-primary font-bold hover:underline">Click here if not redirected</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-background px-6 py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl relative z-10"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-block font-serif text-3xl font-bold tracking-tight text-brand-primary mb-2">
            SHREE RADHA
          </Link>
          <h2 className="text-2xl font-bold text-brand-text">Create Business Account</h2>
          <p className="text-brand-text/50 text-sm mt-2">Join India's leading wholesale fashion network.</p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-10 rounded-[40px] shadow-2xl border border-brand-primary/10">
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-text/40 ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/30 group-focus-within:text-brand-primary transition-colors" size={18} />
                  <input
                    required
                    className="w-full bg-brand-background pl-12 pr-4 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none text-sm"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-text/40 ml-1">Business Name</label>
                <div className="relative group">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/30 group-focus-within:text-brand-primary transition-colors" size={18} />
                  <input
                    required
                    className="w-full bg-brand-background pl-12 pr-4 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none text-sm"
                    placeholder="Store/Company Name"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-text/40 ml-1">Work Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/30 group-focus-within:text-brand-primary transition-colors" size={18} />
                  <input
                    required
                    type="email"
                    className="w-full bg-brand-background pl-12 pr-4 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none text-sm"
                    placeholder="contact@business.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-text/40 ml-1">Phone Number</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/30 group-focus-within:text-brand-primary transition-colors" size={18} />
                  <input
                    required
                    className="w-full bg-brand-background pl-12 pr-4 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none text-sm"
                    placeholder="+91..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-brand-text/40 ml-1">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/30 group-focus-within:text-brand-primary transition-colors" size={18} />
                <input
                  required
                  type="password"
                  className="w-full bg-brand-background pl-12 pr-4 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none text-sm"
                  placeholder="Min. 8 characters"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-brand-primary text-brand-text py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-brand-text hover:text-white transition-all shadow-xl disabled:opacity-50 mt-4 group"
            >
              {isLoading ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                <>
                  <span>Register Business Profile</span>
                  <UserPlus size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-brand-text/40 mt-8">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-brand-primary hover:underline">Sign In Instead</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
