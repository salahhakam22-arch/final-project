"use client";
import React from "react";
import { useParams } from "@/lib/navigation";
import useFetch from "../api/useFetch";
import { ProductGrid } from "./Products";

export default function BrandDetails() {
  const { id } = useParams();
  const brand = useFetch(`/brands/${id}`);
  return (
    <main className="container page">
      <div className="head">{brand?.image && <img className="hd-img" src={brand.image} alt="" />}<h1>{brand?.name}</h1></div>
      <ProductGrid key={id} params={{ brand: id }} />
    </main>
  );
}
