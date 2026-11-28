"use client";
import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "@/lib/navigation";
import AuthForm from "../components/AuthForm";
import { api } from "../api/client";
import { useShop } from "../context/ShopContext";

const fields = [
  { name: "details", label: "Address" },
  { name: "phone", label: "Phone", pattern: /^01[0125][0-9]{8}$/, hint: "Enter a valid Egyptian phone number" },
  { name: "city", label: "City" },
];

export default function Checkout() {
  const { cart, loadCart } = useShop();
  const nav = useNavigate();
  const [pay, setPay] = useState("cash");
  if (!cart?.products?.length) return <main className="container page"><p>Your cart is empty. <Link href="/products">Shop now</Link></p></main>;

  async function submit(shippingAddress) {
    if (pay === "cash") {
      await api.post(`/orders/${cart._id}`, { shippingAddress });
      await loadCart();
      nav("/orders");
    } else {
      const { data } = await api.post(`/orders/checkout-session/${cart._id}`, { shippingAddress }, { params: { url: window.location.origin } });
      window.location.href = data.session.url;
    }
  }

  return (
    <AuthForm title="Checkout" sub={`Total: ${cart.totalCartPrice} EGP`} fields={fields} onSubmit={submit}
      submitText={pay === "cash" ? "Place order" : "Pay online"}>
      <div className="pay">
        {[["cash", "Cash on delivery"], ["online", "Pay online (card)"]].map(([k, l]) => (
          <label key={k}><input type="radio" name="pay" checked={pay === k} onChange={() => setPay(k)} /> {l}</label>
        ))}
      </div>
    </AuthForm>
  );
}
