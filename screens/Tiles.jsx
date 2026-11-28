"use client";
import React from "react";
import { Link } from "@/lib/navigation";

export default function Tiles({ items, base }) {
  if (!items) return <p className="muted">Loading...</p>;
  return (
    <div className="grid tiles">
      {items.map((i) => <Link key={i._id} href={`${base}/${i._id}`} className="tile"><img src={i.image} alt="" />{i.name}</Link>)}
    </div>
  );
}
