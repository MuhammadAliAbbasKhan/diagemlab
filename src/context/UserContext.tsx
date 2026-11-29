"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface Order {
  id: string;
  date: string;
  items: { name: string; price: number; quantity: number; image: string }[];
  total: number;
  status: "Processing" | "Shipped" | "Delivered";
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  orders: Order[];
}

interface UserContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addOrder: (order: Omit<Order, "id" | "date" | "status">) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const MOCK_USERS: { email: string; password: string; name: string }[] = [
  { email: "demo@diagemlab.com", password: "demo123", name: "Demo User" },
];

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("diagemlab_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
  }, []);

  const saveUser = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem("diagemlab_user", JSON.stringify(u));
    else localStorage.removeItem("diagemlab_user");
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 800));
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password);
    if (found) {
      const storedUser = localStorage.getItem("diagemlab_user");
      const parsed: User | null = storedUser ? JSON.parse(storedUser) : null;
      if (parsed && parsed.email === email) {
        saveUser(parsed);
      } else {
        saveUser({ id: Date.now().toString(), name: found.name, email: found.email, orders: [] });
      }
      return true;
    }
    return false;
  };

  const register = async (name: string, email: string, _password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 800));
    const newUser: User = { id: Date.now().toString(), name, email, orders: [] };
    MOCK_USERS.push({ email, password: _password, name });
    saveUser(newUser);
    return true;
  };

  const logout = () => saveUser(null);

  const addOrder = (orderData: Omit<Order, "id" | "date" | "status">) => {
    if (!user) return;
    const newOrder: Order = {
      ...orderData,
      id: `DG-${Date.now()}`,
      date: new Date().toLocaleDateString("en-SG", { year: "numeric", month: "long", day: "numeric" }),
      status: "Processing",
    };
    const updated = { ...user, orders: [newOrder, ...user.orders] };
    saveUser(updated);
  };

  return (
    <UserContext.Provider value={{ user, isLoggedIn: !!user, login, register, logout, addOrder }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}
