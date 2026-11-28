"use client";
import React from "react";
import { Link } from "@/lib/navigation";
import useFetch from "../api/useFetch";
import ProductCard from "../components/ProductCard";

const HERO_FALLBACKS = ["🧥", "🎧", "👟", "📷", "⌚", "👜", "💻", "👕", "📱", "👓", "🎮", "👟"];
const PERKS = [["Free Shipping", "On orders over 500 EGP"], ["Secure Payment", "100% secure transactions"], ["Easy Returns", "14-day return policy"], ["24/7 Support", "Dedicated support team"]];
const PROMOS = [
  { tag: "Deal of the Day", t: "Fresh Organic Fruits", d: "Get up to 40% off on selected organic fruits", off: "40% OFF", code: "ORGANIC40", btn: "Shop Now", c: "p1" },
  { tag: "New Arrivals", t: "Exotic Vegetables", d: "Discover our latest collection of premium vegetables", off: "25% OFF", code: "FRESH25", btn: "Explore Now", c: "p2" },
];

export default function Home() {
  const cats = useFetch("/categories");
  const prods = useFetch("/products?limit=10");
  const heroProducts = prods?.length ? prods : HERO_FALLBACKS.map((icon, i) => ({ _id: `fallback-${i}`, icon }));
  const heroRows = [0, 1, 2].map((row) => {
    const firstPass = Array.from({ length: 12 }, (_, i) => heroProducts[(i + row * 3) % heroProducts.length]);
    return [...firstPass, ...firstPass];
  });

  return (
    <>
      <section className="hero hero-showcase">
        <div className="hero-wall" aria-hidden="true">
          {heroRows.map((row, rowIndex) => (
            <div className={`hero-wall-row row-${rowIndex + 1}`} key={rowIndex}>
              {row.map((product, i) => (
                <div className="hero-product-tile" key={`${rowIndex}-${product._id}-${i}`}>
                  {product.imageCover ? <img src={product.imageCover} alt="" /> : <span>{product.icon}</span>}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="hero-copy">
          <span className="hero-kicker"><span>✦</span> FreshCart favorites</span>
          <h1>Find your<br /><em>everyday</em> favorite.</h1>
          <p>Fashion, tech, and daily essentials from the brands you love, all in one place.</p>
          <div className="hero-actions">
            <Link href="/products" className="btn hero-primary">Explore the store <span>→</span></Link>
            <Link href="/brands" className="hero-secondary">View Brands</Link>
          </div>
          <div className="hero-stats">
            <div><b>10k+</b><small>happy shoppers</small></div>
            <div><b>4.9<span>★</span></b><small>customer rating</small></div>
            <div><b>24/7</b><small>here to help</small></div>
          </div>
        </div>

        <div className="hero-orb" aria-hidden="true">
          <div className="hero-orb-ring" />
          <div className="hero-orb-core">
            {prods?.[0]?.imageCover ? <img src={prods[0].imageCover} alt="" /> : <span>🛍️</span>}
          </div>
        </div>
        <div className="hero-note orders-note"><span>🔥</span> +120 orders today</div>
        <div className="hero-note rating-note"><span>⭐</span> 4.9 customer rating</div>
      </section>

      <div className="container">
        <div className="perks">{PERKS.map(([t, d]) => <div key={t}><b>{t}</b><small>{d}</small></div>)}</div>

        <div className="head"><h2>Shop By Category</h2><Link href="/categories">View All Categories →</Link></div>
        {cats ? <div className="grid tiles">{cats.map((c) => <Link key={c._id} href={`/categories/${c._id}`} className="tile"><img src={c.image} alt="" />{c.name}</Link>)}</div> : <p className="muted">Loading...</p>}

        <div className="promos">{PROMOS.map((p) => (
          <div key={p.t} className={`promo ${p.c}`}><span className="pill">{p.tag}</span><h3>{p.t}</h3><p>{p.d}</p>
            <p><b className="big">{p.off}</b> Use code: <b>{p.code}</b></p><Link href="/products" className="btn light">{p.btn} →</Link></div>
        ))}</div>

        <div className="head"><h2>Featured Products</h2><Link href="/products">View All Products →</Link></div>
        {prods ? <div className="grid">{prods.map((p) => <ProductCard key={p._id} p={p} />)}</div> : <p className="muted">Loading...</p>}
      </div>
    </>
  );
}
