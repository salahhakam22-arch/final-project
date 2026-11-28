"use client";
import React from "react";
import { Link } from "@/lib/navigation";
import { useShop } from "../context/ShopContext";

export default function Cart() {
  const { cart, setQty, removeItem, clearCart } = useShop();
  const items = cart?.products || [];
  if (!items.length) return <main className="container page"><h1>Shopping cart</h1><p>Your cart is empty. <Link href="/products">Browse products</Link></p></main>;

  return (
    <main className="container page">
      <h1>Shopping cart</h1>
      <div className="cart-wrap">
        <div>
          {items.map(({ count, price, product: p }) => (
            <div className="line" key={p._id}>
              <img src={p.imageCover} alt="" />
              <div className="grow"><Link href={`/products/${p._id}`}>{p.title}</Link><br /><b>{price} EGP</b><br />
                <button className="link" onClick={() => removeItem(p._id)}>Remove</button></div>
              <div className="qty">
                <button disabled={count <= 1} onClick={() => setQty(p._id, count - 1)}>−</button><span>{count}</span><button onClick={() => setQty(p._id, count + 1)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <aside className="sum">
          <h2>Order summary</h2>
          <p className="row"><span>Total</span><b>{cart.totalCartPrice} EGP</b></p>
          <Link className="btn btn-block" href="/checkout">Checkout</Link>
          <button className="btn-o btn-block" onClick={clearCart}>Clear cart</button>
        </aside>
      </div>
    </main>
  );
}
