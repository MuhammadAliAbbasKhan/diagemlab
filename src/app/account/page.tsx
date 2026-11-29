"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiPackage, FiHeart, FiSettings, FiLogOut, FiChevronRight, FiShoppingBag } from "react-icons/fi";
import { useUser } from "@/context/UserContext";
import { useCart } from "@/context/CartContext";

export default function AccountPage() {
  const { user, isLoggedIn, logout } = useUser();
  const { addToCart } = useCart();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) router.replace("/login");
  }, [isLoggedIn, router]);

  if (!isLoggedIn) return null;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const statusColor: Record<string, string> = {
    Processing: "bg-amber-100 text-amber-700",
    Shipped: "bg-blue-100 text-blue-700",
    Delivered: "bg-green-100 text-green-700",
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-neutral-50 font-sans pb-20">
      {/* Banner */}
      <section className="bg-neutral-950 text-white py-16 text-center px-4">
        <span className="text-[11px] tracking-[0.3em] text-amber-400 font-bold uppercase block mb-3">My Account</span>
        <h1 className="text-3xl font-luxury font-extrabold tracking-widest uppercase">
          Welcome, {user?.name?.split(" ")[0]}
        </h1>
        <p className="text-[12px] text-neutral-400 mt-2 tracking-wider">{user?.email}</p>
      </section>

      <div className="max-w-5xl mx-auto w-full px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Sidebar Navigation */}
        <aside className="md:col-span-1 space-y-2">
          {[
            { icon: FiPackage, label: "Orders", href: "#orders" },
            { icon: FiHeart, label: "Wishlist", href: "/wishlist" },
            { icon: FiShoppingBag, label: "Shop", href: "/shop" },
            { icon: FiSettings, label: "Settings", href: "#settings" },
          ].map(({ icon: Icon, label, href }) => (
            <Link key={label} href={href}
              className="flex items-center justify-between px-5 py-4 bg-white border border-neutral-100 text-[13px] font-bold uppercase tracking-wider text-neutral-800 hover:border-neutral-900 hover:text-neutral-950 transition-all group">
              <div className="flex items-center gap-3">
                <Icon size={17} className="text-neutral-400 group-hover:text-neutral-900 transition-colors" />
                {label}
              </div>
              <FiChevronRight size={15} className="text-neutral-300 group-hover:text-neutral-900 transition-colors" />
            </Link>
          ))}
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-5 py-4 bg-white border border-neutral-100 text-[13px] font-bold uppercase tracking-wider text-red-500 hover:border-red-300 hover:bg-red-50 transition-all">
            <FiLogOut size={17} /> Sign Out
          </button>
        </aside>

        {/* Orders Section */}
        <div className="md:col-span-2 space-y-6" id="orders">
          <h2 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-3">
            Order History
          </h2>

          {user?.orders.length === 0 ? (
            <div className="bg-white border border-neutral-100 p-10 text-center space-y-4">
              <FiPackage size={44} className="text-neutral-200 mx-auto" />
              <p className="text-[14px] text-neutral-500 font-medium">No orders yet.</p>
              <Link href="/shop"
                className="inline-block bg-neutral-950 text-white text-[11px] uppercase tracking-widest font-bold px-8 py-3 hover:bg-neutral-800 transition-colors">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {user?.orders.map((order) => (
                <div key={order.id} className="bg-white border border-neutral-100 p-5 space-y-4">
                  <div className="flex flex-wrap justify-between items-start gap-3">
                    <div>
                      <p className="text-[13px] font-bold text-neutral-950 tracking-wider">Order #{order.id}</p>
                      <p className="text-[11px] text-neutral-400 mt-0.5 tracking-wider">{order.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${statusColor[order.status]}`}>
                        {order.status}
                      </span>
                      <span className="text-[13px] font-bold text-neutral-950">SGD ${order.total.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="border-t border-neutral-50 pt-4 space-y-3">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-neutral-50 border border-neutral-100 flex-shrink-0 overflow-hidden">
                          <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[12px] font-bold text-neutral-950 uppercase tracking-wider truncate">{item.name}</p>
                          <p className="text-[11px] text-neutral-400 mt-0.5">Qty: {item.quantity} · SGD ${item.price.toLocaleString()}</p>
                        </div>
                        <button onClick={() => addToCart({ id: `${item.name}-reorder`, name: item.name, price: item.price, image: item.image })}
                          className="text-[11px] font-bold uppercase tracking-wider border border-neutral-300 px-3 py-1.5 text-neutral-600 hover:border-neutral-900 hover:text-neutral-900 transition-colors flex-shrink-0">
                          Reorder
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Account Settings stub */}
          <div id="settings" className="pt-6">
            <h2 className="text-[14px] font-luxury font-bold tracking-widest text-neutral-950 uppercase border-b border-neutral-200 pb-3 mb-5">
              Account Details
            </h2>
            <div className="bg-white border border-neutral-100 p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "Full Name", value: user?.name, placeholder: "Your Name" },
                  { label: "Email", value: user?.email, placeholder: "email@example.com" },
                ].map(({ label, value, placeholder }) => (
                  <div key={label}>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block mb-1.5">{label}</label>
                    <input defaultValue={value || ""} placeholder={placeholder}
                      className="w-full border border-neutral-300 px-3 py-2.5 text-[13px] tracking-wide outline-none focus:border-neutral-900 transition-colors" />
                  </div>
                ))}
              </div>
              <button className="bg-neutral-950 text-white text-[11px] uppercase tracking-widest font-bold px-6 py-3 hover:bg-neutral-800 transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
