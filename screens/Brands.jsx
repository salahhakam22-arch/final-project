"use client";
import React from "react";
import useFetch from "../api/useFetch";
import Tiles from "./Tiles";

export default function Brands() {
  return <main className="container page"><h1>Brands</h1><Tiles items={useFetch("/brands?limit=100")} base="/brands" /></main>;
}
