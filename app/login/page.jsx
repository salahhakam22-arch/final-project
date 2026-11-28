import { Suspense } from "react";
import Login from "../../screens/Login";

export default function LoginPage() {
  return <Suspense fallback={<main className="auth-wrap">Loading...</main>}><Login /></Suspense>;
}
