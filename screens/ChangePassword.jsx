"use client";
import React from "react";
import { useNavigate } from "@/lib/navigation";
import AuthForm from "../components/AuthForm";
import { api } from "../api/client";
import { useAuth } from "../context/AuthContext";

const fields = [
  { name: "currentPassword", label: "Current password", type: "password" },
  { name: "password", label: "New password", type: "password" },
  { name: "rePassword", label: "Confirm new password", type: "password", match: "password" },
];

export default function ChangePassword() {
  const { user, login } = useAuth();
  const nav = useNavigate();
  return (
    <AuthForm title="Change password" sub="Use a password you have not used before." fields={fields} submitText="Save password"
      onSubmit={async (v) => { const { data } = await api.put("/users/changeMyPassword", v); login(data.token, user); nav("/"); }} />
  );
}
