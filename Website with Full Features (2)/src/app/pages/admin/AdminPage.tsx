import { useMemo, useState } from "react";
import { toast } from "sonner";
import { tokenStorage } from "../../lib/storage";

import UsersAdmin from "./UsersAdmin";
import RoomsAdmin from "./RoomsAdmin";
import LocationsAdmin from "./LocationsAdmin";
import BookingsAdmin from "./BookingsAdmin";

import {
  cn,
  Badge,
  ButtonOutline,
  ButtonPrimary,
  InputLux,
} from "../../components/ui/admin_ui.tsx";

type Tab = "users" | "rooms" | "locations" | "bookings";

export default function AdminPage() {
  const [authed, setAuthed] = useState(() => !!tokenStorage.get());
  const [token, setToken] = useState(() => tokenStorage.get() || "");

  const [tab, setTab] = useState<Tab>("users");
  const [q, setQ] = useState("");

  const title = useMemo(() => {
    if (tab === "users") return "Users";
    if (tab === "rooms") return "Phòng thuê";
    if (tab === "locations") return "Vị trí";
    return "Đặt phòng";
  }, [tab]);

  const onLogin = () => {
    if (!token.trim()) return toast.error("Bạn chưa dán token");
    tokenStorage.set(token.trim());
    toast.success("Đã lưu token");
    setAuthed(true);
  };

  const onLogout = () => {
    tokenStorage.clear();
    toast.success("Đã logout");
    setAuthed(false);
  };

  const TabIcon = (k: Tab) => {
    if (k === "users") return "👤";
    if (k === "locations") return "📍";
    if (k === "rooms") return "🏠";
    return "🗓️";
  };

  if (!authed) {
    return (
      <div className="relative">
        {/* background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-72 w-[900px] -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute top-40 left-10 h-60 w-60 rounded-full bg-sky-400/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-xl px-4 py-12">
          <div className="overflow-hidden rounded-3xl bg-slate-900/40 ring-1 ring-white/10 shadow-xl">
            <div className="border-b border-white/10 px-6 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-amber-200">SALUNA • ADMIN</div>
                  <h1 className="mt-1 text-2xl font-bold text-slate-100">Admin Login</h1>
                </div>
                <Badge tone="gold">tokenCybersoft</Badge>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                Dán <b className="text-slate-200">token ADMIN</b> (header <code className="text-amber-200">tokenCybersoft</code>).
              </p>
            </div>

            <div className="px-6 py-5">
              <div className="mb-2 text-sm font-semibold text-slate-200">Token</div>
              <textarea
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className={cn(
                  "h-32 w-full rounded-2xl px-3 py-3 text-sm outline-none",
                  "bg-slate-950/60 text-slate-100 placeholder:text-slate-600",
                  "ring-1 ring-white/10 focus:ring-2 focus:ring-amber-300/30"
                )}
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              />

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <ButtonPrimary onClick={onLogin}>Vào Admin</ButtonPrimary>
                <ButtonOutline
                  onClick={() => {
                    tokenStorage.clear();
                    setToken("");
                    toast.success("Đã xoá token");
                  }}
                >
                  Xoá token
                </ButtonOutline>
              </div>

              <div className="mt-4 rounded-2xl bg-white/5 ring-1 ring-white/10 p-4 text-xs text-slate-400">
                Tip: Sau khi vào admin, Search ở topbar sẽ lọc theo tab hiện tại.
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-xs text-slate-500">
            Theme đồng bộ: <span className="text-amber-200">đen – vàng</span>, sang nhưng gọn.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* background decor */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-[900px] -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute top-52 right-10 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-screen-2xl px-4 py-10">
        <div className="overflow-hidden rounded-3xl bg-slate-900/35 ring-1 ring-white/10 shadow-2xl">
          {/* topbar */}
          <div className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/50 backdrop-blur">
            <div className="flex flex-col gap-3 px-6 py-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-400/15 ring-1 ring-amber-300/20 text-amber-200">
                  ✦
                </div>
                <div>
                  <div className="text-xs font-semibold text-amber-200/90">SALUNA • ADMIN</div>
                  <h1 className="text-2xl font-bold text-slate-100">Admin Dashboard</h1>
                  <p className="text-sm text-slate-400">{title}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full md:w-[360px]">
                  <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">🔎</div>
                  <InputLux
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    className="pl-9"
                    placeholder="Search..."
                  />
                </div>
                <ButtonOutline onClick={onLogout}>Logout</ButtonOutline>
              </div>
            </div>
          </div>

          {/* layout */}
          <div className="grid grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)]">
            {/* sidebar */}
            <aside className="border-b border-white/10 p-4 md:border-b-0 md:border-r">
              <div className="space-y-2">
                {(["users", "locations", "rooms", "bookings"] as Tab[]).map((k) => {
                  const active = tab === k;
                  return (
                    <button
                      key={k}
                      onClick={() => setTab(k)}
                      className={cn(
                        "w-full rounded-2xl px-3 py-3 text-left text-sm font-semibold transition",
                        "ring-1",
                        active
                          ? "bg-amber-400/15 text-amber-200 ring-amber-300/20"
                          : "bg-white/0 text-slate-200 ring-white/10 hover:bg-white/5"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "grid h-10 w-10 place-items-center rounded-xl",
                            active ? "bg-amber-400/20" : "bg-white/5"
                          )}
                        >
                          {TabIcon(k)}
                        </div>
                        <div className="flex-1">
                          <div>
                            {k === "users" && "Users"}
                            {k === "locations" && "Vị trí"}
                            {k === "rooms" && "Phòng thuê"}
                            {k === "bookings" && "Đặt phòng"}
                          </div>
                          <div className={cn("mt-0.5 text-xs", active ? "text-amber-200/80" : "text-slate-500")}>
                            Quản lý dữ liệu {k}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl bg-white/5 ring-1 ring-white/10 p-4 text-xs text-slate-400">
                <div className="font-semibold text-slate-200">Mẹo</div>
                <div className="mt-2 leading-relaxed">
                  Search ở topbar sẽ lọc theo tab hiện tại. Bảng có thể scroll ngang bên trong mà không làm trang bị kéo ngang.
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-950/40 ring-1 ring-white/10 p-4">
                <div>
                  <div className="text-xs text-slate-500">Trạng thái</div>
                  <div className="text-sm font-semibold text-slate-200">Logged in</div>
                </div>
                <Badge tone="green">OK</Badge>
              </div>
            </aside>

            {/* content */}
            <section className="min-w-0 p-5">
              {tab === "users" && <UsersAdmin q={q} />}
              {tab === "rooms" && <RoomsAdmin q={q} />}
              {tab === "locations" && <LocationsAdmin q={q} />}
              {tab === "bookings" && <BookingsAdmin q={q} />}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
