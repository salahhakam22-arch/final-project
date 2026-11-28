"use client";
import React from "react";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useNavigate, usePathname } from "@/lib/navigation";
import { api, errMsg } from "../api/client";
import { useAuth } from "./AuthContext";

const Ctx = createContext(null);
export const useShop = () => useContext(Ctx);

export function ShopProvider({ children }) {
  const { isAuth } = useAuth();
  const nav = useNavigate();
  const pathname = usePathname();
  const [cart, setCart] = useState(null);
  const [wish, setWish] = useState([]);
  const [msg, setMsg] = useState("");

  const say = (m) => { setMsg(m); setTimeout(() => setMsg(""), 2200); };
  const loadCart = useCallback(() => api.get("/cart").then((r) => setCart(r.data.data)).catch(() => setCart(null)), []);
  const loadWish = useCallback(() => api.get("/wishlist").then((r) => setWish(r.data.data)).catch(() => setWish([])), []);

  useEffect(() => {
    if (isAuth) { loadCart(); loadWish(); } else { setCart(null); setWish([]); }
  }, [isAuth, loadCart, loadWish]);

  const act = (fn, ok) => async (...args) => {
    if (!isAuth) return nav("/login", { state: { from: pathname } });
    try { await fn(...args); if (ok) say(ok); } catch (e) { say(errMsg(e)); }
  };
  const inWish = (id) => wish.some((p) => p._id === id);

  const value = {
    cart, wish, loadCart, say, inWish,
    addToCart: act((id) => api.post("/cart", { productId: id }).then(loadCart), "Added to cart"),
    setQty: act((id, count) => api.put(`/cart/${id}`, { count }).then((r) => setCart(r.data.data))),
    removeItem: act((id) => api.delete(`/cart/${id}`).then((r) => setCart(r.data.data)), "Removed from cart"),
    clearCart: act(() => api.delete("/cart").then(() => setCart(null)), "Cart cleared"),
    toggleWish: act(async (id) => {
      if (inWish(id)) await api.delete(`/wishlist/${id}`); else await api.post("/wishlist", { productId: id });
      await loadWish();
    }, "Wishlist updated"),
  };

  return <Ctx.Provider value={value}>{children}{msg && <div className="toast" role="status">{msg}</div>}</Ctx.Provider>;
}
