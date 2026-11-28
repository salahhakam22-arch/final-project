"use client";
import React from "react";
import { useEffect, useState } from "react";
import { Link } from "@/lib/navigation";
import { api } from "../api/client";

export default function Orders() {
  const [orders, setOrders] = useState(null);
  useEffect(() => {
    const id = JSON.parse(atob(localStorage.getItem("token").split(".")[1])).id;
    api.get(`/orders/user/${id}`)
      .then((r) => setOrders((Array.isArray(r.data) ? r.data : r.data.data || []).slice().reverse()))
      .catch(() => setOrders([]));
  }, []);

  if (!orders) return <p className="container page muted">Loading...</p>;
  if (!orders.length) return <main className="container page"><h1>My orders</h1><p>No orders yet. <Link href="/products">Start shopping</Link></p></main>;

  return (
    <main className="container page">
      <h1>My orders</h1>
      {orders.map((o) => (
        <section className="order" key={o._id}>
          <div className="row"><b>Order #{o.id}</b><span>{new Date(o.createdAt).toLocaleDateString()}</span></div>
          <p><span className="pill">{o.paymentMethodType === "card" ? "Online" : "Cash"}</span> <span className="pill gray">{o.isPaid ? "Paid" : "Unpaid"}</span> <span className="pill gray">{o.isDelivered ? "Delivered" : "Processing"}</span></p>
          {o.cartItems.map((c) => <div className="line" key={c._id}><img src={c.product.imageCover} alt="" /><div className="grow">{c.product.title}<br /><small>Qty {c.count} · {c.price} EGP</small></div></div>)}
          <p className="row"><span>Total</span><b>{o.totalOrderPrice} EGP</b></p>
        </section>
      ))}
    </main>
  );
}
