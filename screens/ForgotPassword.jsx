"use client";
import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "@/lib/navigation";
import AuthForm from "../components/AuthForm";
import { api } from "../api/client";

export default function ForgotPassword() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");

  const steps = [
    { title: "Forgot password", sub: "Enter your email and we will send a reset code.", fields: [{ name: "email", label: "Email", type: "email" }], submitText: "Send code",
      onSubmit: async (v) => { await api.post("/auth/forgotPasswords", v); setEmail(v.email); setStep(2); } },
    { title: "Enter the code", sub: `We sent a code to ${email}.`, fields: [{ name: "resetCode", label: "Code" }], submitText: "Verify code",
      onSubmit: async (v) => { await api.post("/auth/verifyResetCode", v); setStep(3); } },
    { title: "New password", sub: "Choose a new password.", fields: [{ name: "newPassword", label: "New password", type: "password" }], submitText: "Reset password",
      onSubmit: async (v) => { await api.put("/auth/resetPassword", { email, newPassword: v.newPassword }); nav("/login"); } },
  ];
  return <AuthForm key={step} {...steps[step - 1]} footer={<Link href="/login">Back to sign in</Link>} />;
}
