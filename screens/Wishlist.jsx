"use client";
import React from "react";
import { Link } from "@/lib/navigation";
import ProductCard from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

export default function Wishlist() {
  const { wish } = useShop();
  return (
    <main className="container page">
      <h1>My wishlist</h1>
      {wish.length ? <div className="grid">{wish.map((p) => <ProductCard key={p._id} p={p} />)}</div>
        : <p>Nothing saved yet. <Link href="/products">Browse products</Link></p>}
    </main>
  );
}
