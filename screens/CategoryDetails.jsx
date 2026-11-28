"use client";
import React from "react";
import { Link, useParams } from "@/lib/navigation";
import useFetch from "../api/useFetch";
import { ProductGrid } from "./Products";

export default function CategoryDetails() {
  const { id, subcategoryId } = useParams();
  const cat = useFetch(`/categories/${id}`);
  const subs = useFetch(`/categories/${id}/subcategories`);
  const selectedSubcategory = subs?.find((s) => s._id === subcategoryId);
  return (
    <main className="container page">
      {subcategoryId && <p><Link href={`/categories/${id}`}>← Back to {cat?.name || "category"}</Link></p>}
      <h1>{selectedSubcategory?.name || cat?.name}</h1>
      {!subcategoryId && subs?.length > 0 && (
        <><h2>Subcategories</h2><div className="grid tiles">
          {subs.map((s) => <Link key={s._id} href={`/categories/${id}/subcategories/${s._id}`} className="tile">
            <span className="folder">📁</span>{s.name}
          </Link>)}
        </div></>
      )}
      <h2>{subcategoryId ? "Products in this subcategory" : "Products"}</h2>
      <ProductGrid key={`${id}-${subcategoryId || "all"}`} params={{ "category[in]": id, ...(subcategoryId ? { "subcategory[in]": subcategoryId } : {}) }} />
    </main>
  );
}
