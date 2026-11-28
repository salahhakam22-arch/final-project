import { Suspense } from "react";
import Products from "../../screens/Products";

export default function ProductsPage() {
  return <Suspense fallback={<main className="container page">Loading...</main>}><Products /></Suspense>;
}
