import { ReactNode, useMemo, useState } from "react";
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

function cn(...xs: Array<string | false | undefined | null>) {
  return xs.filter(Boolean).join(" ");
}

function Icon({
  name,
  className,
}: {
  name: "users" | "locations" | "rooms" | "bookings" | "menu" | "search" | "logout";
  className?: string;
}) {
  const base = cn("h-5 w-5", className);
  switch (name) {
    case "menu":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none">
          <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "search":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none">
          <path
            d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "logout":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none">
          <path
            d="M10 7V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-1"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M15 12H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M6 9l-3 3 3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "users":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none">
          <path d="M16 11a4 4 0 1 0-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 20a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "locations":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 22s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "rooms":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none">
          <path d="M4 10h16v10H4V10Z" stroke="currentColor" strokeWidth="2" />
          <path d="M7 10V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case "bookings":
      return (
        <svg className={base} viewBox="0 0 24 24" fill="none">
          <path d="M7 3v3M17 3v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 8h16v13H4V8Z" stroke="currentColor" strokeWidth="2" />
          <path d="M8 12h8M8 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function AdminLayout({ children }: { children?: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchParams, setSearchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") ?? "");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  (window as any).__ADMIN_Q = q;

  const onLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/", { replace: true });
  };

  const handleSearch = (value: string) => {
    setQ(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set("q", value.trim());
    else next.delete("q");
    setSearchParams(next, { replace: true });
  };

  const current = useMemo(() => {
    const p = location.pathname;
    if (p.includes("/users")) return { title: "Users", desc: "Quản lý người dùng" };
    if (p.includes("/locations")) return { title: "Vị trí", desc: "Quản lý địa điểm" };
    if (p.includes("/rooms")) return { title: "Phòng thuê", desc: "Quản lý phòng" };
    if (p.includes("/bookings")) return { title: "Đặt phòng", desc: "Quản lý booking" };
    return { title: "Admin Dashboard", desc: "Quản lý hệ thống" };
  }, [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition",
      isActive
        ? "bg-slate-900 text-white shadow-sm"
        : "text-slate-700 hover:bg-slate-100"
    );

  const Sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-slate-900 text-white grid place-items-center font-bold">
            A
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900">Airbnb Admin</div>
            <div className="text-xs text-slate-500">Dashboard</div>
          </div>
        </div>

        <button
          onClick={() => setSidebarOpen(false)}
          className="md:hidden rounded-lg px-2 py-1 text-sm hover:bg-slate-100"
        >
          Đóng
        </button>
      </div>

      <div className="px-3 pb-3">
        <div className="rounded-2xl bg-slate-50 p-2 text-xs text-slate-600">
          Tip: ô Search sẽ lọc theo tab hiện tại
        </div>
      </div>

      <nav className="px-2 space-y-1">
        <NavLink to="users" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <Icon name="users" className="opacity-90" />
          Users
        </NavLink>
        <NavLink to="locations" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <Icon name="locations" className="opacity-90" />
          Vị trí
        </NavLink>
        <NavLink to="rooms" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <Icon name="rooms" className="opacity-90" />
          Phòng thuê
        </NavLink>
        <NavLink to="bookings" className={linkClass} onClick={() => setSidebarOpen(false)}>
          <Icon name="bookings" className="opacity-90" />
          Đặt phòng
        </NavLink>
      </nav>

      <div className="mt-auto px-3 py-3">
        <button
          onClick={onLogout}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2"
        >
          <Icon name="logout" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Card wrapper */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {/* Topbar */}
          <div className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
            <div className="flex flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="md:hidden rounded-xl border border-slate-200 px-3 py-2 hover:bg-slate-50"
                  aria-label="Open menu"
                >
                  <Icon name="menu" />
                </button>

                <div>
                  <div className="text-xs text-slate-500">Admin / {current.title}</div>
                  <h1 className="text-xl font-semibold text-slate-900">{current.title}</h1>
                  <p className="text-sm text-slate-600">{current.desc}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <Icon name="search" />
                  </span>
                  <input
                    value={q}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-[280px] rounded-xl border border-slate-200 bg-white pl-10 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900/10"
                    placeholder="Search..."
                  />
                </div>

                <button
                  onClick={onLogout}
                  className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-900/90"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)]">
            {/* Desktop sidebar */}
            <aside className="hidden md:block border-r border-slate-200 bg-white">
              {Sidebar}
            </aside>

            {/* Content */}
            <main className="min-w-0 bg-slate-50">
              <div className="p-4 md:p-6">
                {/* content card */}
                <div className="rounded-3xl border border-slate-200 bg-white p-4 md:p-6">
                  {children ?? <Outlet />}
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-[84%] max-w-[320px] bg-white shadow-xl">
            {Sidebar}
          </div>
        </div>
      )}
    </div>
  );
}
