"use client";
import React from "react";
import { Link } from "@/lib/navigation";
import { useShop } from "../context/ShopContext";

export const Stars = ({ r = 0 }) => <span className="stars">{"★".repeat(Math.round(r))}{"☆".repeat(5 - Math.round(r))}</span>;

export default function ProductCard({ p }) {
  const { addToCart, toggleWish, inWish } = useShop();
  const sale = p.priceAfterDiscount && p.priceAfterDiscount < p.price;
  const off = sale ? Math.round((1 - p.priceAfterDiscount / p.price) * 100) : 0;
  return (
    <article className="card">
      {sale && <span className="off">-{off}%</span>}
      <button className={`heart ${inWish(p._id) ? "on" : ""}`} onClick={() => toggleWish(p._id)} aria-label="Toggle wishlist">♥</button>
      <Link href={`/products/${p._id}`} className="pic"><img src={p.imageCover} alt={p.title} loading="lazy" /></Link>
      <small>{p.category?.name}</small>
      <Link href={`/products/${p._id}`} className="ttl">{p.title}</Link>
      <div><Stars r={p.ratingsAverage} /> <small>{p.ratingsAverage} ({p.ratingsQuantity})</small></div>
      <div className="row">
        <span className={sale ? "sale" : ""}><b>{sale ? p.priceAfterDiscount : p.price} EGP</b>{sale && <s> {p.price} EGP</s>}</span>
        <button className="add" onClick={() => addToCart(p._id)} aria-label="Add to cart">+</button>
      </div>
    </article>
  );
}
