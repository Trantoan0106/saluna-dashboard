// src/app/pages/LoginPage.tsx
import { useState } from "react";
import { toast } from "sonner";
import { authService } from "../../services/auth.service.js";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onLogin = async () => {
    if (!email || !password) return toast.error("Nhập email và password");
    setLoading(true);
    try {
      await authService.signin({ email, password });
      toast.success("Đăng nhập thành công");
      window.location.href = "/admin"; // hoặc navigate("/admin")
    } catch (e: any) {
      // toast đã hiện ở interceptor
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4">
      <div className="w-full max-w-md rounded-2xl ring-1 ring-white/10 bg-white/5 p-6">
        <h1 className="text-2xl font-bold">Login</h1>

        <div className="mt-4 space-y-3">
          <input
            className="w-full rounded-xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full rounded-xl bg-slate-900/60 px-3 py-2 ring-1 ring-white/10"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="w-full rounded-xl bg-amber-500 text-black font-semibold py-2 disabled:opacity-50"
            onClick={onLogin}
            disabled={loading}
          >
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>

          <a className="text-amber-200 underline text-sm" href="/signup">
            Chưa có tài khoản? Đăng ký
          </a>
        </div>
      </div>
    </div>
  );
}
