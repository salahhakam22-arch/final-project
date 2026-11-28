"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthProvider } from "../context/AuthContext";
import { ShopProvider } from "../context/ShopContext";

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <ShopProvider>
        <Navbar />
        {children}
        <Footer />
      </ShopProvider>
    </AuthProvider>
  );
}
