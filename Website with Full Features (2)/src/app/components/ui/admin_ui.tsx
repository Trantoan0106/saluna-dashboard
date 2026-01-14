import React from "react";

export function cn(...xs: Array<string | false | undefined | null>) {
  return xs.filter(Boolean).join(" ");
}

export function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
export function formatDate(d: Date) {
  return d.toLocaleDateString();
}

export function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10">
      {children}
    </div>
  );
}

export function ButtonPrimary(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className, ...rest } = props;
  return (
    <button
      {...rest}
      className={cn(
        "rounded-xl px-4 py-2 text-sm font-semibold",
        "bg-amber-400 text-slate-950 hover:bg-amber-300",
        "shadow-sm shadow-amber-500/20",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
    />
  );
}

export function ButtonDark(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className, ...rest } = props as any;
  return (
    <button
      {...rest}
      className={cn(
        "rounded-xl px-4 py-2 text-sm font-semibold",
        "bg-slate-900/70 text-white hover:bg-slate-900",
        "ring-1 ring-white/10",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
    />
  );
}

export function ButtonOutline(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className, ...rest } = props;
  return (
    <button
      {...rest}
      className={cn(
        "rounded-xl px-4 py-2 text-sm font-semibold",
        "bg-white/0 text-slate-100 hover:bg-white/5",
        "ring-1 ring-white/12",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
    />
  );
}

export function Badge({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "gold" | "green" | "red" | "blue";
  children: React.ReactNode;
}) {
  const cls =
    tone === "gold"
      ? "bg-amber-400/15 text-amber-200 ring-amber-300/20"
      : tone === "green"
      ? "bg-emerald-400/15 text-emerald-200 ring-emerald-300/20"
      : tone === "red"
      ? "bg-rose-400/15 text-rose-200 ring-rose-300/20"
      : tone === "blue"
      ? "bg-sky-400/15 text-sky-200 ring-sky-300/20"
      : "bg-white/10 text-slate-100 ring-white/15";

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1", cls)}>
      {children}
    </span>
  );
}

export function StatCard({
  label,
  value,
  sub,
  icon,
  loading,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon?: React.ReactNode;
  loading?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-slate-900/40 ring-1 ring-white/10 p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium text-slate-400">{label}</div>
          {loading ? (
            <div className="mt-2 space-y-2">
              <div className="h-7 w-24 animate-pulse rounded bg-white/10" />
              <div className="h-4 w-40 animate-pulse rounded bg-white/10" />
            </div>
          ) : (
            <>
              <div className="mt-1 text-2xl font-bold text-slate-100">{value}</div>
              {sub ? <div className="mt-1 text-xs text-slate-400">{sub}</div> : null}
            </>
          )}
        </div>

        {icon ? <IconCircle>{icon}</IconCircle> : null}
      </div>
    </div>
  );
}

export function StatGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-3 md:grid-cols-4">{children}</div>;
}

export function OverlayLoading({ show, label = "Loading..." }: { show: boolean; label?: string }) {
  if (!show) return null;
  return (
    <div className="absolute inset-0 z-20 grid place-items-center">
      <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-[2px]" />
      <div className="relative rounded-2xl bg-slate-900/70 ring-1 ring-white/10 px-5 py-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-amber-300" />
          <div className="text-sm font-semibold text-slate-100">{label}</div>
        </div>
      </div>
    </div>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" onClick={onClose} />
      <div className="absolute left-1/2 top-1/2 w-[95vw] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-slate-950 ring-1 ring-white/10 shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
          <div>
            <div className="text-xs font-semibold text-amber-200/90">ADMIN</div>
            <h2 className="text-lg font-bold text-slate-100">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-100 hover:bg-white/5 ring-1 ring-white/10"
          >
            Đóng
          </button>
        </div>

        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export function InputLux(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className, ...rest } = props;
  return (
    <input
      {...rest}
      className={cn(
        "w-full rounded-xl px-3 py-2 text-sm outline-none",
        "bg-slate-900/40 text-slate-100 placeholder:text-slate-500",
        "ring-1 ring-white/10 focus:ring-2 focus:ring-amber-300/30",
        className
      )}
    />
  );
}

export function TextareaLux(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const { className, ...rest } = props;
  return (
    <textarea
      {...rest}
      className={cn(
        "w-full rounded-xl px-3 py-2 text-sm outline-none",
        "bg-slate-900/40 text-slate-100 placeholder:text-slate-500",
        "ring-1 ring-white/10 focus:ring-2 focus:ring-amber-300/30",
        className
      )}
    />
  );
}

export function SelectLux(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const { className, ...rest } = props;
  return (
    <select
      {...rest}
      className={cn(
        "w-full rounded-xl px-3 py-2 text-sm outline-none",
        "bg-slate-900/40 text-slate-100",
        "ring-1 ring-white/10 focus:ring-2 focus:ring-amber-300/30",
        className
      )}
    />
  );
}
