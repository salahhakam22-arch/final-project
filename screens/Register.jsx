"use client";
import React from "react";
import { Link, useNavigate } from "@/lib/navigation";
import AuthForm from "../components/AuthForm";
import { api } from "../api/client";

const fields = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", pattern: /^01[0125][0-9]{8}$/, hint: "Enter a valid Egyptian phone number" },
  { name: "password", label: "Password", type: "password" },
  { name: "rePassword", label: "Confirm password", type: "password", match: "password" },
];

export default function Register() {
  const nav = useNavigate();
  return (
    <AuthForm title="Create account" sub="Join FreshCart in a minute." fields={fields} submitText="Create account"
      onSubmit={async (v) => { await api.post("/auth/signup", v); nav("/login"); }}
      footer={<>Already have an account? <Link href="/login">Sign in</Link></>} />
  );
}
