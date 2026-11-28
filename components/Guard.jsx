"use client";
import React from "react";
import { Navigate, usePathname } from "@/lib/navigation";
import { useAuth } from "../context/AuthContext";

export default function Guard({ children }) {
  const { isAuth, ready } = useAuth();
  const pathname = usePathname();
  if (!ready) return null;
  return isAuth ? children : <Navigate href="/login" state={{ from: pathname }} replace />;
}
