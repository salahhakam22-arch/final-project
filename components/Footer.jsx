"use client";
import React from "react";
import { Link } from "@/lib/navigation";

const FEATURES = [["Free Shipping", "On orders over 500 EGP"], ["Easy Returns", "14-day return policy"], ["Secure Payment", "100% secure checkout"], ["24/7 Support", "Contact us anytime"]];
const COLS = {
  Shop: [["All Products", "/products"], ["Categories", "/categories"], ["Brands", "/brands"]],
  Account: [["Order History", "/orders"], ["Wishlist", "/wishlist"], ["Shopping Cart", "/cart"], ["Sign In", "/login"], ["Create Account", "/register"]],
  Support: ["Contact Us", "Help Center", "Shipping Info", "Returns & Refunds", "Track Order"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer>
      <div className="strip"><div className="container feats">
        {FEATURES.map(([t, s]) => <div key={t}><b>{t}</b><small>{s}</small></div>)}
      </div></div>
      <div className="foot"><div className="container fcols">
        <div><h3>FreshCart</h3><p>Your one-stop destination for quality products, from fashion to electronics.</p><p>+1 (800) 123-4567<br />support@freshcart.com<br />123 Commerce Street, New York, NY 10001</p></div>
        {Object.entries(COLS).map(([h, items]) => (
          <div key={h}><h4>{h}</h4>{items.map((i) => Array.isArray(i) ? <Link key={i[0]} href={i[1]}>{i[0]}</Link> : <span key={i}>{i}</span>)}</div>
        ))}
      </div><p className="copy">© 2026 FreshCart. All rights reserved.</p></div>
    </footer>
  );
}
