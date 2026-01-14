import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { Booking } from "../../types/booking";
import { bookingService } from "../../services/booking.service";

import {
  Badge,
  ButtonOutline,
  ButtonPrimary,
  InputLux,
  Modal,
  OverlayLoading,
  StatCard,
  StatGrid,
  formatDate,
  formatTime,
} from "../../components/ui/admin_ui.tsx";

// API trả ISO kiểu "2026-01-05T00:00:00"
function toIsoDate(dateInput: string) {
  if (!dateInput) return "";
  return `${dateInput}T00:00:00`;
}
function toDateInput(iso?: string | null) {
  if (!iso) return "";
  if (iso.includes("T")) return iso.slice(0, 10);
  return "";
}

export default function BookingsAdmin({ q = "" }: { q?: string }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Booking[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Booking | null>(null);

  const [form, setForm] = useState<Booking>({
    id: 0,
    maPhong: 0,
    ngayDen: "",
    ngayDi: "",
    soLuongKhach: 1,
    maNguoiDung: 0,
  });

  async function load() {
    setLoading(true);
    try {
      const res = await bookingService.getAll();
      setData(res);
      setLastUpdated(new Date());
    } catch (e: any) {
      toast.error(e?.message || "Load bookings failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return data;
    return data.filter((x) =>
      [x.id, x.maPhong, x.maNguoiDung, x.ngayDen, x.ngayDi, x.soLuongKhach].some((v) =>
        String(v ?? "").toLowerCase().includes(s)
      )
    );
  }, [data, q]);

  const showOverlay = loading && data.length > 0;
  const showSkeleton = loading && data.length === 0;

  const uniqueUsers = useMemo(() => new Set(data.map((b) => b.maNguoiDung)).size, [data]);

  function openCreate() {
    setEditing(null);
    setForm({ id: 0, maPhong: 0, ngayDen: "", ngayDi: "", soLuongKhach: 1, maNguoiDung: 0 });
    setOpen(true);
  }

  function openEdit(b: Booking) {
    setEditing(b);
    setForm({
      id: b.id,
      maPhong: Number(b.maPhong ?? 0),
      ngayDen: b.ngayDen ?? "",
      ngayDi: b.ngayDi ?? "",
      soLuongKhach: Number(b.soLuongKhach ?? 1),
      maNguoiDung: Number(b.maNguoiDung ?? 0),
    });
    setOpen(true);
  }

  async function save() {
    if (!form.maPhong) return toast.error("maPhong là bắt buộc");
    if (!form.maNguoiDung) return toast.error("maNguoiDung là bắt buộc");
    if (!form.ngayDen || !form.ngayDi) return toast.error("ngayDen/ngayDi là bắt buộc");

    try {
      if (editing) {
        await bookingService.update(editing.id, { ...form, id: editing.id });
        toast.success("Đã cập nhật đặt phòng");
      } else {
        await bookingService.create(form);
        toast.success("Đã tạo đặt phòng");
      }
      setOpen(false);
      load();
    } catch (e: any) {
      toast.error(e?.message || "Save failed");
    }
  }

  return (
    <div className="relative">
      <OverlayLoading show={showOverlay} label="Đang tải Đặt phòng..." />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="text-lg font-bold text-slate-100">Đặt phòng</div>
          <Badge tone="gold">Bookings</Badge>
        </div>
        <div className="flex gap-2">
          <ButtonOutline onClick={load}>Reload</ButtonOutline>
          <ButtonPrimary onClick={openCreate}>+ Thêm đặt phòng</ButtonPrimary>
        </div>
      </div>

      <div className="mt-4">
        <StatGrid>
          <StatCard label="Tổng bookings" value={data.length} sub="Tất cả đặt phòng" icon={<span className="text-amber-200">🗓️</span>} loading={showSkeleton} />
          <StatCard label="Đang hiển thị" value={filtered.length} sub={q.trim() ? "Theo search hiện tại" : "Không filter"} icon={<span className="text-amber-200">🔎</span>} loading={showSkeleton} />
          <StatCard label="Unique users" value={uniqueUsers} sub="distinct maNguoiDung" icon={<span className="text-amber-200">👤</span>} loading={showSkeleton} />
          <StatCard label="Cập nhật lúc" value={lastUpdated ? formatTime(lastUpdated) : "-"} sub={lastUpdated ? formatDate(lastUpdated) : ""} icon={<span className="text-amber-200">⏱️</span>} loading={showSkeleton} />
        </StatGrid>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-white/10 bg-slate-950/30">
        <div className="-mx-4 overflow-x-auto px-4">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Mã phòng</th>
                <th className="p-3">Ngày đến</th>
                <th className="p-3">Ngày đi</th>
                <th className="p-3">Số khách</th>
                <th className="p-3">Mã người dùng</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {showSkeleton
                ? Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      {Array.from({ length: 7 }).map((__, j) => (
                        <td key={j} className="p-3">
                          <div className="h-4 w-full rounded bg-white/10" />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map((b) => (
                    <tr key={b.id} className="hover:bg-white/[0.03]">
                      <td className="p-3 text-slate-200">{b.id}</td>
                      <td className="p-3 text-slate-100">{b.maPhong}</td>
                      <td className="p-3 text-slate-200">{b.ngayDen}</td>
                      <td className="p-3 text-slate-200">{b.ngayDi}</td>
                      <td className="p-3">
                        <Badge tone="blue">{b.soLuongKhach}</Badge>
                      </td>
                      <td className="p-3 text-slate-200">{b.maNguoiDung}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button
                            className="rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-100 hover:bg-white/5 ring-1 ring-white/12"
                            onClick={() => openEdit(b)}
                          >
                            Sửa
                          </button>
                          <button
                            className="rounded-xl bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-rose-500"
                            onClick={async () => {
                              if (!confirm(`Xoá đặt phòng #${b.id}?`)) return;
                              try {
                                await bookingService.remove(b.id);
                                toast.success("Đã xoá đặt phòng");
                                load();
                              } catch (e: any) {
                                toast.error(e?.message || "Delete failed");
                              }
                            }}
                          >
                            Xoá
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

              {!loading && !showSkeleton && filtered.length === 0 && (
                <tr>
                  <td className="p-6 text-slate-400" colSpan={7}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} title={editing ? `Sửa đặt phòng #${editing.id}` : "Thêm đặt phòng"} onClose={() => setOpen(false)}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Mã phòng (maPhong)</div>
            <InputLux
              type="number"
              value={form.maPhong}
              onChange={(e) => setForm((p) => ({ ...p, maPhong: Number(e.target.value) }))}
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Mã người dùng (maNguoiDung)</div>
            <InputLux
              type="number"
              value={form.maNguoiDung}
              onChange={(e) => setForm((p) => ({ ...p, maNguoiDung: Number(e.target.value) }))}
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Ngày đến</div>
            <InputLux
              type="date"
              value={toDateInput(form.ngayDen)}
              onChange={(e) => setForm((p) => ({ ...p, ngayDen: toIsoDate(e.target.value) }))}
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Ngày đi</div>
            <InputLux
              type="date"
              value={toDateInput(form.ngayDi)}
              onChange={(e) => setForm((p) => ({ ...p, ngayDi: toIsoDate(e.target.value) }))}
            />
          </label>

          <label className="block md:col-span-2">
            <div className="mb-1 text-sm font-semibold text-slate-200">Số lượng khách</div>
            <InputLux
              type="number"
              value={form.soLuongKhach}
              onChange={(e) => setForm((p) => ({ ...p, soLuongKhach: Number(e.target.value) }))}
            />
          </label>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <ButtonOutline onClick={() => setOpen(false)}>Huỷ</ButtonOutline>
          <ButtonPrimary onClick={save}>Lưu</ButtonPrimary>
        </div>
      </Modal>
    </div>
  );
}
