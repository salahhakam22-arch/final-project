"use client";
import React from "react";
import { useState } from "react";
import { errMsg } from "../api/client";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthForm({ title, sub, fields, submitText, onSubmit, footer, children }) {
  const [v, setV] = useState({});
  const [touched, setTouched] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const check = (f) => {
    const x = v[f.name] || "";
    if (!x) return `Enter ${f.label.toLowerCase()}`;
    if (f.type === "email" && !EMAIL.test(x)) return "Enter a valid email address";
    if (f.type === "password" && x.length < 6) return "Password must be at least 6 characters";
    if (f.match && x !== v[f.match]) return "Passwords do not match";
    if (f.pattern && !f.pattern.test(x)) return f.hint;
    return "";
  };

  async function submit(e) {
    e.preventDefault();
    setTouched(true);
    if (fields.some(check)) return;
    setBusy(true); setErr("");
    try { await onSubmit(v); } catch (x) { setErr(errMsg(x)); } finally { setBusy(false); }
  }

  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={submit} noValidate>
        <h1>{title}</h1>
        <p className="sub">{sub}</p>
        {err && <div className="alert" role="alert">{err}</div>}
        {fields.map((f) => (
          <div className="field" key={f.name}>
            <label htmlFor={f.name}>{f.label}</label>
            <input id={f.name} type={f.type || "text"} className={`input ${touched && check(f) ? "invalid" : ""}`}
              value={v[f.name] || ""} onChange={(e) => setV({ ...v, [f.name]: e.target.value })} />
            {touched && check(f) && <p className="error">{check(f)}</p>}
          </div>
        ))}
        {children}
        <button className="btn btn-block" disabled={busy}>{busy ? "Please wait..." : submitText}</button>
        {footer && <p className="auth-foot">{footer}</p>}
      </form>
    </main>
  );
}
