// src/app/pages/SignupPage.tsx
import { useState } from "react";
import { toast } from "sonner";
import { authService } from "../../services/auth.service.js";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSignup = async () => {
    if (!name || !phone || !email || !password) return toast.error("Nhập đủ thông tin");
    setLoading(true);
    try {
      await authService.signup({ name, phone, email, password });
      toast.success("Đăng ký thành công. Hãy đăng nhập");
      window.location.href = "/login";
    } catch (e: any) {
      // toast đã hiện ở interceptor
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4">
      <div className="w-full max-w-md rounded-2xl ring-1 ring-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-bold">Signup</h1>

        <div className="mt-4 space-y-3">
          <input className="w-full rounded-xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10"
            placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />

          <input className="w-full rounded-xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10"
            placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />

          <input className="w-full rounded-xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10"
            placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <input className="w-full rounded-xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10"
            placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          <button
            className="w-full rounded-xl bg-amber-500 text-black font-semibold py-2 disabled:opacity-50"
            onClick={onSignup}
            disabled={loading}
          >
            {loading ? "Đang đăng ký..." : "Đăng ký"}
          </button>

          <a className="text-amber-200 underline text-sm" href="/login">
            Đã có tài khoản? Đăng nhập
          </a>
        </div>
      </div>
    </div>
  );
}
