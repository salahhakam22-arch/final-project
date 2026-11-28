"use client";
import React from "react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "@/lib/navigation";
import { api, errMsg } from "../api/client";
import { useAuth } from "../context/AuthContext";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const errors = {
    email: !form.email ? "Enter your email" : !EMAIL.test(form.email) ? "Enter a valid email address" : "",
    password: !form.password ? "Enter your password" : form.password.length < 6 ? "Password must be at least 6 characters" : "",
  };
  const showErr = (n) => touched[n] && errors[n];

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onBlur = (e) => setTouched({ ...touched, [e.target.name]: true });

  async function onSubmit(e) {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (errors.email || errors.password) return;

    setLoading(true);
    setServerError("");
    try {
      const { data } = await api.post("/auth/signin", form);
      login(data.token, data.user);
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(errMsg(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={onSubmit} noValidate>
        <h1>Sign in</h1>
        <p className="sub">Welcome back to FreshCart.</p>

        {serverError && <div className="alert" role="alert">{serverError}</div>}

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email"
            className={`input ${showErr("email") ? "invalid" : ""}`}
            value={form.email} onChange={onChange} onBlur={onBlur} />
          {showErr("email") && <p className="error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <div className="pw">
            <input id="password" name="password" type={show ? "text" : "password"} autoComplete="current-password"
              className={`input ${showErr("password") ? "invalid" : ""}`}
              value={form.password} onChange={onChange} onBlur={onBlur} />
            <button type="button" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
          </div>
          {showErr("password") && <p className="error">{errors.password}</p>}
        </div>

        <div className="auth-links"><Link href="/forgot-password">Forgot your password?</Link></div>

        <button className="btn btn-block" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <p className="auth-foot">New to FreshCart? <Link href="/register">Create an account</Link></p>
      </form>
    </main>
  );
}
