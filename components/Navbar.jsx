"use client";
import React from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "@/lib/navigation";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

const MENU = ["Electronics", "Women's Fashion", "Men's Fashion", "Beauty & Health"];

export default function Navbar() {
  const { isAuth, logout } = useAuth();
  const { cart, wish } = useShop();
  const nav = useNavigate();
  const [cats, setCats] = useState([]);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => { api.get("/categories").then((r) => setCats(r.data.data)).catch(() => {}); }, []);
  const search = (e) => { e.preventDefault(); nav(`/products?q=${encodeURIComponent(q)}`); };

  return (
    <header className="nav">
      <div className="top"><div className="bar"><span>Free Shipping on Orders 500 EGP</span><span className="push">support@freshcart.com</span></div></div>
      <div className="bar">
        <Link href="/" className="logo">FreshCart</Link>
        <form className="search" onSubmit={search}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for products, brands and more..." />
          <button>Search</button>
        </form>
        <nav className="links">
          <Link href="/">Home</Link>
          <Link href="/products">Shop</Link>
          <div className="dd" onMouseLeave={() => setOpen(false)}>
            <button onClick={() => setOpen(!open)}>Categories {open ? "▴" : "▾"}</button>
            {open && (
              <div className="dd-menu" onClick={() => setOpen(false)}>
                <Link href="/categories">All Categories</Link>
                {cats.filter((c) => MENU.includes(c.name)).map((c) => <Link key={c._id} href={`/categories/${c._id}`}>{c.name}</Link>)}
              </div>
            )}
          </div>
          <Link href="/brands">Brands</Link>
          <Link href="/wishlist">♡ {wish.length}</Link>
          <Link href="/cart">Cart <span className="badge">{cart?.products?.length || 0}</span></Link>
          {isAuth ? (
            <><Link href="/orders">Orders</Link><Link href="/change-password">Account</Link><button className="btn" onClick={logout}>Sign out</button></>
          ) : (
            <><Link href="/register">Sign up</Link><Link className="btn" href="/login">Sign in</Link></>
          )}
        </nav>
      </div>
    </header>
  );
}
