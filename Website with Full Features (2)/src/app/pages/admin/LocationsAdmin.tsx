import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { Location } from "../../types/location";
import { locationService } from "../../services/location.service";

import {
  ButtonOutline,
  ButtonPrimary,
  Modal,
  OverlayLoading,
  InputLux,
  StatCard,
  StatGrid,
  Badge,
  formatDate,
  formatTime,
} from "../../components/ui/admin_ui.tsx";

export default function LocationsAdmin({ q = "" }: { q?: string }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Location[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Location | null>(null);

  const [form, setForm] = useState<Location>({
    id: 0,
    tenViTri: "",
    tinhThanh: "",
    quocGia: "",
    hinhAnh: "",
  });

  async function load() {
    setLoading(true);
    try {
      const res = await locationService.getAll();
      setData(res);
      setLastUpdated(new Date());
    } catch (e: any) {
      toast.error(e?.message || "Load locations failed");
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
      [x.id, x.tenViTri, x.tinhThanh, x.quocGia].some((v) =>
        String(v ?? "").toLowerCase().includes(s)
      )
    );
  }, [data, q]);

  const showOverlay = loading && data.length > 0;
  const showSkeleton = loading && data.length === 0;

  const countries = useMemo(() => new Set(data.map((x) => x.quocGia).filter(Boolean)).size, [data]);

  function openCreate() {
    setEditing(null);
    setForm({ id: 0, tenViTri: "", tinhThanh: "", quocGia: "", hinhAnh: "" });
    setOpen(true);
  }

  function openEdit(l: Location) {
    setEditing(l);
    setForm({
      id: l.id,
      tenViTri: l.tenViTri ?? "",
      tinhThanh: l.tinhThanh ?? "",
      quocGia: l.quocGia ?? "",
      hinhAnh: l.hinhAnh ?? "",
    });
    setOpen(true);
  }

  async function save() {
    if (!form.tenViTri.trim()) return toast.error("Tên vị trí là bắt buộc");
    if (!form.tinhThanh.trim()) return toast.error("Tỉnh thành là bắt buộc");
    if (!form.quocGia.trim()) return toast.error("Quốc gia là bắt buộc");

    try {
      if (editing) {
        await locationService.update(editing.id, { ...form, id: editing.id });
        toast.success("Đã cập nhật vị trí");
      } else {
        await locationService.create(form);
        toast.success("Đã tạo vị trí");
      }
      setOpen(false);
      load();
    } catch (e: any) {
      toast.error(e?.message || "Save failed");
    }
  }

  return (
    <div className="relative">
      <OverlayLoading show={showOverlay} label="Đang tải Vị trí..." />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="text-lg font-bold text-slate-100">Vị trí</div>
          <Badge tone="gold">Locations</Badge>
        </div>
        <div className="flex gap-2">
          <ButtonOutline onClick={load}>Reload</ButtonOutline>
          <ButtonPrimary onClick={openCreate}>+ Thêm vị trí</ButtonPrimary>
        </div>
      </div>

      <div className="mt-4">
        <StatGrid>
          <StatCard label="Tổng vị trí" value={data.length} sub="Tất cả locations" icon={<span className="text-amber-200">📍</span>} loading={showSkeleton} />
          <StatCard label="Đang hiển thị" value={filtered.length} sub={q.trim() ? "Theo search hiện tại" : "Không filter"} icon={<span className="text-amber-200">🔎</span>} loading={showSkeleton} />
          <StatCard label="Số quốc gia" value={countries} sub="unique quocGia" icon={<span className="text-amber-200">🌍</span>} loading={showSkeleton} />
          <StatCard label="Cập nhật lúc" value={lastUpdated ? formatTime(lastUpdated) : "-"} sub={lastUpdated ? formatDate(lastUpdated) : ""} icon={<span className="text-amber-200">⏱️</span>} loading={showSkeleton} />
        </StatGrid>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-white/10 bg-slate-950/30">
        <div className="-mx-4 overflow-x-auto px-4">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Tên vị trí</th>
                <th className="p-3">Tỉnh thành</th>
                <th className="p-3">Quốc gia</th>
                <th className="p-3">Ảnh</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {showSkeleton
                ? Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      {Array.from({ length: 6 }).map((__, j) => (
                        <td key={j} className="p-3">
                          <div className="h-4 w-full rounded bg-white/10" />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map((l) => (
                    <tr key={l.id} className="hover:bg-white/[0.03]">
                      <td className="p-3 text-slate-200">{l.id}</td>
                      <td className="p-3 text-slate-100">{l.tenViTri}</td>
                      <td className="p-3 text-slate-200">{l.tinhThanh}</td>
                      <td className="p-3 text-slate-200">{l.quocGia}</td>
                      <td className="p-3">
                        {l.hinhAnh ? (
                          <a className="text-amber-200 underline" href={l.hinhAnh} target="_blank" rel="noreferrer">
                            xem
                          </a>
                        ) : (
                          <span className="text-slate-500">-</span>
                        )}
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <button
                            className="rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-100 hover:bg-white/5 ring-1 ring-white/12"
                            onClick={() => openEdit(l)}
                          >
                            Sửa
                          </button>
                          <button
                            className="rounded-xl bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-rose-500"
                            onClick={async () => {
                              if (!confirm(`Xoá vị trí #${l.id}?`)) return;
                              try {
                                await locationService.remove(l.id);
                                toast.success("Đã xoá vị trí");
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
                  <td className="p-6 text-slate-400" colSpan={6}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} title={editing ? `Sửa vị trí #${editing.id}` : "Thêm vị trí"} onClose={() => setOpen(false)}>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Tên vị trí</div>
            <InputLux value={form.tenViTri} onChange={(e) => setForm((p) => ({ ...p, tenViTri: e.target.value }))} />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Tỉnh thành</div>
            <InputLux value={form.tinhThanh} onChange={(e) => setForm((p) => ({ ...p, tinhThanh: e.target.value }))} />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Quốc gia</div>
            <InputLux value={form.quocGia} onChange={(e) => setForm((p) => ({ ...p, quocGia: e.target.value }))} />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Hình ảnh (url)</div>
            <InputLux value={form.hinhAnh || ""} onChange={(e) => setForm((p) => ({ ...p, hinhAnh: e.target.value }))} />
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
