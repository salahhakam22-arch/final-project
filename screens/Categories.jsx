"use client";
import React from "react";
import useFetch from "../api/useFetch";
import Tiles from "./Tiles";

export default function Categories() {
  return <main className="container page"><h1>Categories</h1><Tiles items={useFetch("/categories?limit=100")} base="/categories" /></main>;
}
