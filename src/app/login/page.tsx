"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight, FiCheck } from "react-icons/fi";
import { useUser } from "@/context/UserContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, register, isLoggedIn } = useUser();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) router.replace("/account");
  }, [isLoggedIn, router]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  if (isLoggedIn) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    let success = false;
    if (mode === "login") {
      success = await login(form.email, form.password);
      if (!success) setError("Invalid email or password. Try demo@diagemlab.com / demo123");
    } else {
      if (!form.name.trim()) { setError("Please enter your name."); setIsLoading(false); return; }
      success = await register(form.name, form.email, form.password);
    }
    setIsLoading(false);
    if (success) router.push("/account");
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-neutral-50 font-sans">
      {/* Banner */}
      <section className="bg-neutral-950 text-white py-16 text-center px-4">
        <span className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase block mb-3">Welcome Back</span>
        <h1 className="text-3xl sm:text-4xl font-luxury font-extrabold tracking-widest uppercase">
          {mode === "login" ? "SIGN IN" : "CREATE ACCOUNT"}
        </h1>
      </section>

      <div className="flex-1 flex items-start justify-center px-4 py-14">
        <div className="w-full max-w-md">

          {/* Mode Toggle */}
          <div className="flex border border-neutral-200 mb-8 bg-white">
            <button onClick={() => { setMode("login"); setError(""); }}
              className={`flex-1 py-3 text-[12px] font-bold uppercase tracking-widest transition-colors ${mode === "login" ? "bg-neutral-950 text-white" : "text-neutral-500 hover:text-neutral-900"}`}>
              Sign In
            </button>
            <button onClick={() => { setMode("register"); setError(""); }}
              className={`flex-1 py-3 text-[12px] font-bold uppercase tracking-widest transition-colors ${mode === "register" ? "bg-neutral-950 text-white" : "text-neutral-500 hover:text-neutral-900"}`}>
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="bg-white border border-neutral-100 p-8 space-y-5 shadow-sm">
            {mode === "register" && (
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Full Name</label>
                <div className="relative">
                  <FiUser size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Full Name"
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide" />
                </div>
              </div>
            )}

            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Email Address</label>
              <div className="relative">
                <FiMail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wide" />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 block mb-1.5">Password</label>
              <div className="relative">
                <FiLock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input type={showPassword ? "text" : "password"} required value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder={mode === "login" ? "••••••••" : "Create a password"}
                  className="w-full pl-10 pr-12 py-3 border border-neutral-300 text-[13px] outline-none focus:border-neutral-900 transition-colors tracking-wider" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 transition-colors">
                  {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 px-4 py-3 text-[12px] text-red-600 font-medium">
                {error}
              </div>
            )}

            {mode === "login" && (
              <div className="bg-amber-50 border border-amber-200 px-4 py-3 text-[11px] text-amber-700">
                <strong>Demo:</strong> demo@diagemlab.com / demo123
              </div>
            )}

            <button type="submit" disabled={isLoading}
              className="w-full bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-400 text-white text-[12px] uppercase tracking-widest font-bold py-4 transition-colors flex items-center justify-center gap-2">
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>{mode === "login" ? "Sign In" : "Create Account"} <FiArrowRight size={14} /></>
              )}
            </button>
          </form>

          {/* Perks */}
          <div className="mt-8 bg-white border border-neutral-100 p-6 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 mb-3">Diagemlab Member Benefits</p>
            {["Track your orders & view purchase history", "Save pieces to your Wishlist", "Exclusive early access to new collections", "10% off your first order with DIAGEM10"].map((b, i) => (
              <div key={i} className="flex items-start gap-2.5 text-[12px] text-neutral-600 font-medium">
                <FiCheck size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
