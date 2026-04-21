"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { LogIn, Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: formData.email,
        password: formData.password,
      });

      if (res?.error) {
        setError(res.error);
      } else {
        router.push("/dashboard/client");
        router.refresh();
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-background px-6 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-block group font-serif text-3xl font-bold tracking-tight text-brand-primary mb-4">
            SHREE RADHA
            <span className="block text-[10px] uppercase tracking-[0.4em] font-medium text-brand-text/50">Smart Studio Platform</span>
          </Link>
          <h2 className="text-2xl font-bold text-brand-text">Welcome Back</h2>
          <p className="text-brand-text/50 text-sm mt-2">Log in to manage your wholesale business.</p>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[32px] shadow-2xl border border-brand-primary/10">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl flex items-center space-x-2 animate-shake">
              <Info className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-brand-text/40 ml-1">Email Address</label>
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
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-bold uppercase tracking-widest text-brand-text/40">Password</label>
                <Link href="#" className="text-[10px] font-bold text-brand-primary hover:underline">Forgot password?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text/30 group-focus-within:text-brand-primary transition-colors" size={18} />
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  className="w-full bg-brand-background pl-12 pr-12 py-4 rounded-2xl border border-transparent focus:border-brand-primary focus:ring-0 transition-all outline-none text-sm"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-text/30 hover:text-brand-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-brand-primary text-brand-text py-5 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-brand-text hover:text-white transition-all shadow-xl disabled:opacity-50 group"
            >
              {isLoading ? (
                <Loader2 size={24} className="animate-spin" />
              ) : (
                <>
                  <span>Log Into Dashboard</span>
                  <LogIn size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-sm text-brand-text/40 mt-8">
            New to Shree Radha?{" "}
            <Link href="/register" className="font-bold text-brand-primary hover:underline">Create an Account</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// Add placeholder for missing Info icon
import { Info } from "lucide-react";
