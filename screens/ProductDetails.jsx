"use client";
import React from "react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "@/lib/navigation";
import useFetch from "../api/useFetch";
import { Stars } from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";
import { useShop } from "../context/ShopContext";

export default function ProductDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const { isAuth } = useAuth();
  const { addToCart, setQty, toggleWish, inWish, say } = useShop();
  const p = useFetch(`/products/${id}`);
  const [img, setImg] = useState(0);
  const [n, setN] = useState(1);

  if (!p) return <p className="container page muted">Loading...</p>;
  if (!p._id) return <p className="container page">Product not found.</p>;

  const imgs = [p.imageCover, ...(p.images || [])];
  const sale = p.priceAfterDiscount && p.priceAfterDiscount < p.price;
  const price = sale ? p.priceAfterDiscount : p.price;
  const add = async () => { await addToCart(p._id); if (n > 1) await setQty(p._id, n); };
  const buy = async () => { await add(); if (isAuth) nav("/checkout"); };

  return (
    <main className="container page detail">
      <div className="gallery">
        <img className="big-img" src={imgs[img]} alt={p.title} />
        <div className="thumbs">{imgs.map((s, k) => <img key={s} src={s} alt="" className={k === img ? "on" : ""} onClick={() => setImg(k)} />)}</div>
      </div>
      <div className="info">
        <div className="pills">
          {p.category && <Link href={`/categories/${p.category._id}`} className="pill">{p.category.name}</Link>}
          {p.brand && <Link href={`/brands/${p.brand._id}`} className="pill gray">{p.brand.name}</Link>}
        </div>
        <h1>{p.title}</h1>
        <div><Stars r={p.ratingsAverage} /> <small>{p.ratingsAverage} ({p.ratingsQuantity} reviews)</small></div>
        <p className="price">{price} EGP {sale && <s>{p.price} EGP</s>}</p>
        <span className={`stock ${p.quantity > 0 ? "" : "out"}`}>{p.quantity > 0 ? "In Stock" : "Out of Stock"}</span>
        <p className="desc">{p.description}</p>
        <label>Quantity</label>
        <div className="row"><div className="qty">
          <button onClick={() => setN(Math.max(1, n - 1))}>−</button><span>{n}</span><button onClick={() => setN(Math.min(p.quantity, n + 1))}>+</button>
        </div><small>{p.quantity} available</small></div>
        <div className="total"><span>Total Price:</span><b>{(price * n).toFixed(2)} EGP</b></div>
        <div className="actions">
          <button className="btn" disabled={!p.quantity} onClick={add}>Add to Cart</button>
          <button className="btn dark" disabled={!p.quantity} onClick={buy}>Buy Now</button>
        </div>
        <div className="actions">
          <button className="btn-o grow" onClick={() => toggleWish(p._id)}>{inWish(p._id) ? "♥ In wishlist" : "♡ Add to Wishlist"}</button>
          <button className="btn-o" onClick={() => navigator.clipboard.writeText(window.location.href).then(() => say("Link copied"))}>Share</button>
        </div>
        <div className="perks sm"><div><b>Free Delivery</b><small>Orders over 550</small></div><div><b>30 Days Return</b><small>Money back</small></div><div><b>Secure Payment</b><small>100% Protected</small></div></div>
      </div>
    </main>
  );
}
