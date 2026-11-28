"use client";
import React from "react";
import { useEffect, useState } from "react";
import { useSearchParams } from "@/lib/navigation";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";

export function ProductGrid({ params = {} }) {
  const q = (useSearchParams()[0].get("q") || "").toLowerCase();
  const [items, setItems] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    setItems(null);
    api.get("/products", { params: { ...params, page, limit: q ? 200 : 40 } })
      .then((r) => { setItems(r.data.data); setPages(q ? 1 : r.data.metadata?.numberOfPages || 1); })
      .catch(() => setItems([]));
  }, [page, q]);

  if (!items) return <p className="muted">Loading...</p>;
  const shown = items.filter((p) => p.title.toLowerCase().includes(q));
  if (!shown.length) return <p>No products found.</p>;
  return (
    <>
      <div className="grid">{shown.map((p) => <ProductCard key={p._id} p={p} />)}</div>
      {pages > 1 && (
        <div className="pager">
          <button className="btn-o" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button className="btn-o" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </>
  );
}

export default function Products() {
  const q = useSearchParams()[0].get("q");
  return <main className="container page"><h1>{q ? `Results for "${q}"` : "All products"}</h1><ProductGrid key={q} /></main>;
}
