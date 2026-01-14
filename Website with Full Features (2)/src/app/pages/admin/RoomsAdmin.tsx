import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import type { Room } from "../../types/room";
import type { Location } from "../../types/location";
import { roomService } from "../../services/room.service";
import { locationService } from "../../services/location.service";

import {
  Badge,
  ButtonOutline,
  ButtonPrimary,
  cn,
  InputLux,
  Modal,
  OverlayLoading,
  SelectLux,
  StatCard,
  StatGrid,
  TextareaLux,
  formatDate,
  formatTime,
} from "../../components/ui/admin_ui.tsx";

function BoolToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-200">
      <input
        type="checkbox"
        checked={!!value}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </label>
  );
}

const toNum = (v: any, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

const emptyRoom = (defaultLocationId: number): Room => ({
  id: 0,
  tenPhong: "",
  khach: 1,
  phongNgu: 1,
  giuong: 1,
  phongTam: 1,
  moTa: "",
  giaTien: 0,
  mayGiat: false,
  banLa: false,
  tivi: false,
  dieuHoa: false,
  wifi: true,
  bep: false,
  doXe: false,
  hoBoi: false,
  banUi: false,
  maViTri: defaultLocationId || 1,
  hinhAnh: "",
});

export default function RoomsAdmin({ q = "" }: { q?: string }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<Room[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);

  const [form, setForm] = useState<Room>(() => emptyRoom(1));
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const defaultLocationId = useMemo(() => {
    return locations?.[0]?.id ?? 1;
  }, [locations]);

  async function load() {
    setLoading(true);
    try {
      const [rooms, locs] = await Promise.all([
        roomService.getAll(),
        locationService.getAll(),
      ]);
      setData(Array.isArray(rooms) ? rooms : []);
      setLocations(Array.isArray(locs) ? locs : []);
      setLastUpdated(new Date());
    } catch (e: any) {
      toast.error(e?.message || "Load rooms failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return data;

    return data.filter((x) =>
      [
        x.id,
        x.tenPhong,
        x.moTa,
        x.giaTien,
        x.maViTri,
        x.khach,
        x.phongNgu,
        x.phongTam,
        x.giuong,
      ].some((v) => String(v ?? "").toLowerCase().includes(s))
    );
  }, [data, q]);

  const showOverlay = loading && data.length > 0;
  const showSkeleton = loading && data.length === 0;

  const avgPrice = useMemo(() => {
    if (!data.length) return 0;
    const sum = data.reduce((acc, r) => acc + toNum(r.giaTien, 0), 0);
    return Math.round(sum / data.length);
  }, [data]);

  function openCreate() {
    setEditing(null);
    setUploadFile(null);
    setForm(emptyRoom(defaultLocationId));
    setOpen(true);
  }

  function openEdit(r: Room) {
    setEditing(r);
    setUploadFile(null);
    setForm({
      id: r.id,
      tenPhong: r.tenPhong ?? "",
      khach: toNum(r.khach, 1),
      phongNgu: toNum(r.phongNgu, 1),
      giuong: toNum((r as any).giuong, 1),
      phongTam: toNum(r.phongTam, 1),
      moTa: r.moTa ?? "",
      giaTien: toNum(r.giaTien, 0),
      mayGiat: !!r.mayGiat,
      banLa: !!r.banLa,
      tivi: !!r.tivi,
      dieuHoa: !!r.dieuHoa,
      wifi: !!r.wifi,
      bep: !!r.bep,
      doXe: !!r.doXe,
      hoBoi: !!r.hoBoi,
      banUi: !!r.banUi,
      maViTri: toNum(r.maViTri, defaultLocationId),
      hinhAnh: r.hinhAnh ?? "",
    });
    setOpen(true);
  }

  async function save() {
    if (!form.tenPhong?.trim()) return toast.error("Tên phòng là bắt buộc");
    if (!form.maViTri) return toast.error("Vui lòng chọn mã vị trí");
    if (locations.length === 0) return toast.error("Chưa có vị trí. Vui lòng tạo Location trước.");

    setLoading(true);
    try {
      // 1) Create / Update
      let roomId = editing?.id;

      if (editing) {
        await roomService.update(editing.id, { ...form, id: editing.id });
        toast.success("Đã cập nhật phòng");
        roomId = editing.id;
      } else {
        const created = await roomService.create(form);
        roomId = created?.id;
        toast.success("Đã tạo phòng");
      }

      // 2) Upload image if picked
      if (uploadFile && roomId) {
        await roomService.uploadImage(roomId, uploadFile);
        toast.success("Đã upload hình phòng");
      }

      setOpen(false);
      setUploadFile(null);
      await load();
    } catch (e: any) {
      toast.error(e?.message || "Save failed");
    } finally {
      setLoading(false);
    }
  }

  const locationName = (id?: number) => {
    const l = locations.find((x) => x.id === id);
    if (!l) return "";
    return `${l.tenViTri} - ${l.tinhThanh} (${l.quocGia})`;
  };

  return (
    <div className="relative">
      <OverlayLoading show={showOverlay} label="Đang tải Phòng thuê..." />

      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="text-lg font-bold text-slate-100">Phòng thuê</div>
          <Badge tone="gold">Rooms</Badge>
        </div>
        <div className="flex gap-2">
          <ButtonOutline onClick={load}>Reload</ButtonOutline>
          <ButtonPrimary onClick={openCreate}>+ Thêm phòng</ButtonPrimary>
        </div>
      </div>

      <div className="mt-4">
        <StatGrid>
          <StatCard
            label="Tổng rooms"
            value={data.length}
            sub="Tất cả phòng"
            icon={<span className="text-amber-200">🏠</span>}
            loading={showSkeleton}
          />
          <StatCard
            label="Đang hiển thị"
            value={filtered.length}
            sub={q.trim() ? "Theo search hiện tại" : "Không filter"}
            icon={<span className="text-amber-200">🔎</span>}
            loading={showSkeleton}
          />
          <StatCard
            label="Giá trung bình"
            value={avgPrice}
            sub="avg giaTien"
            icon={<span className="text-amber-200">💰</span>}
            loading={showSkeleton}
          />
          <StatCard
            label="Cập nhật lúc"
            value={lastUpdated ? formatTime(lastUpdated) : "-"}
            sub={lastUpdated ? formatDate(lastUpdated) : ""}
            icon={<span className="text-amber-200">⏱️</span>}
            loading={showSkeleton}
          />
        </StatGrid>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-white/10 bg-slate-950/30">
        <div className="-mx-4 overflow-x-auto px-4">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="w-[56px] p-3">ID</th>
                <th className="p-3">Tên phòng</th>
                <th className="w-[90px] p-3">Giá</th>
                <th className="w-[70px] p-3">Khách</th>
                <th className="w-[60px] p-3">PN</th>
                <th className="w-[60px] p-3">PT</th>
                <th className="w-[60px] p-3">G</th>
                <th className="w-[230px] p-3">Vị trí</th>
                <th className="w-[70px] p-3">Ảnh</th>
                <th className="w-[170px] p-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {showSkeleton
                ? Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      {Array.from({ length: 10 }).map((__, j) => (
                        <td key={j} className="p-3">
                          <div className="h-4 w-full rounded bg-white/10" />
                        </td>
                      ))}
                    </tr>
                  ))
                : filtered.map((r) => (
                    <tr key={r.id} className="hover:bg-white/[0.03]">
                      <td className="p-3 text-slate-200">{r.id}</td>
                      <td className="p-3">
                        <div className="truncate text-slate-100">{r.tenPhong}</div>
                      </td>
                      <td className="p-3 text-slate-200">{toNum(r.giaTien, 0)}</td>
                      <td className="p-3">
                        <Badge tone="blue">{toNum(r.khach, 1)}</Badge>
                      </td>
                      <td className="p-3 text-slate-200">{toNum(r.phongNgu, 1)}</td>
                      <td className="p-3 text-slate-200">{toNum(r.phongTam, 1)}</td>
                      <td className="p-3 text-slate-200">{toNum((r as any).giuong, 1)}</td>
                      <td className="p-3">
                        <div className="truncate text-slate-200">
                          {locationName(toNum(r.maViTri, 0))}
                        </div>
                      </td>
                      <td className="p-3">
                        {r.hinhAnh ? (
                          <a
                            className="text-amber-200 underline"
                            href={r.hinhAnh}
                            target="_blank"
                            rel="noreferrer"
                            title="Mở ảnh"
                          >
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
                            onClick={() => openEdit(r)}
                          >
                            Sửa
                          </button>
                          <button
                            className="rounded-xl bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-rose-500"
                            onClick={async () => {
                              if (!confirm(`Xoá phòng #${r.id}?`)) return;
                              setLoading(true);
                              try {
                                await roomService.remove(r.id);
                                toast.success("Đã xoá phòng");
                                await load();
                              } catch (e: any) {
                                toast.error(e?.message || "Delete failed");
                              } finally {
                                setLoading(false);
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
                  <td className="p-6 text-slate-400" colSpan={10}>
                    Không có dữ liệu
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={open}
        title={editing ? `Sửa phòng #${editing.id}` : "Thêm phòng"}
        onClose={() => setOpen(false)}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Tên phòng</div>
            <InputLux
              value={form.tenPhong}
              onChange={(e) => setForm((p) => ({ ...p, tenPhong: e.target.value }))}
              placeholder="VD: Deluxe Ocean View"
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Mã vị trí</div>
            <SelectLux
              value={form.maViTri}
              onChange={(e) => setForm((p) => ({ ...p, maViTri: Number(e.target.value) }))}
              disabled={locations.length === 0}
            >
              {locations.length === 0 ? (
                <option value={0}>Chưa có Location</option>
              ) : (
                locations.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.id} - {l.tenViTri} / {l.tinhThanh}
                  </option>
                ))
              )}
            </SelectLux>
          </label>

          <label className="block md:col-span-2">
            <div className="mb-1 text-sm font-semibold text-slate-200">Mô tả</div>
            <TextareaLux
              value={form.moTa}
              onChange={(e) => setForm((p) => ({ ...p, moTa: e.target.value }))}
              className="h-24"
              placeholder="Mô tả ngắn gọn, tiện nghi, view, nội thất..."
            />
          </label>

          <div className="grid grid-cols-2 gap-3 md:col-span-2 md:grid-cols-5">
            <label className="block">
              <div className="mb-1 text-sm font-semibold text-slate-200">Giá</div>
              <InputLux
                type="number"
                min={0}
                value={form.giaTien}
                onChange={(e) => setForm((p) => ({ ...p, giaTien: toNum(e.target.value, 0) }))}
              />
            </label>

            <label className="block">
              <div className="mb-1 text-sm font-semibold text-slate-200">Khách</div>
              <InputLux
                type="number"
                min={1}
                value={form.khach}
                onChange={(e) => setForm((p) => ({ ...p, khach: Math.max(1, toNum(e.target.value, 1)) }))}
              />
            </label>

            <label className="block">
              <div className="mb-1 text-sm font-semibold text-slate-200">Phòng ngủ</div>
              <InputLux
                type="number"
                min={1}
                value={form.phongNgu}
                onChange={(e) => setForm((p) => ({ ...p, phongNgu: Math.max(1, toNum(e.target.value, 1)) }))}
              />
            </label>

            <label className="block">
              <div className="mb-1 text-sm font-semibold text-slate-200">Phòng tắm</div>
              <InputLux
                type="number"
                min={1}
                value={form.phongTam}
                onChange={(e) => setForm((p) => ({ ...p, phongTam: Math.max(1, toNum(e.target.value, 1)) }))}
              />
            </label>

            <label className="block">
              <div className="mb-1 text-sm font-semibold text-slate-200">Giường</div>
              <InputLux
                type="number"
                min={1}
                value={form.giuong}
                onChange={(e) => setForm((p) => ({ ...p, giuong: Math.max(1, toNum(e.target.value, 1)) }))}
              />
            </label>
          </div>

          <label className="block md:col-span-2">
            <div className="mb-1 text-sm font-semibold text-slate-200">Link hình ảnh (tuỳ chọn)</div>
            <InputLux
              value={form.hinhAnh ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, hinhAnh: e.target.value }))}
              placeholder="https://..."
            />
            {!!form.hinhAnh && (
              <div className="mt-2 text-xs text-slate-300">
                Preview:{" "}
                <a className="text-amber-200 underline" href={form.hinhAnh} target="_blank" rel="noreferrer">
                  mở ảnh
                </a>
              </div>
            )}
          </label>

          <div className="md:col-span-2">
            <div className="mb-2 text-sm font-semibold text-slate-200">Tiện ích</div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              <BoolToggle label="Máy giặt" value={!!form.mayGiat} onChange={(v) => setForm((p) => ({ ...p, mayGiat: v }))} />
              <BoolToggle label="Bàn là" value={!!form.banLa} onChange={(v) => setForm((p) => ({ ...p, banLa: v }))} />
              <BoolToggle label="Tivi" value={!!form.tivi} onChange={(v) => setForm((p) => ({ ...p, tivi: v }))} />
              <BoolToggle label="Điều hoà" value={!!form.dieuHoa} onChange={(v) => setForm((p) => ({ ...p, dieuHoa: v }))} />
              <BoolToggle label="Wifi" value={!!form.wifi} onChange={(v) => setForm((p) => ({ ...p, wifi: v }))} />
              <BoolToggle label="Bếp" value={!!form.bep} onChange={(v) => setForm((p) => ({ ...p, bep: v }))} />
              <BoolToggle label="Đỗ xe" value={!!form.doXe} onChange={(v) => setForm((p) => ({ ...p, doXe: v }))} />
              <BoolToggle label="Hồ bơi" value={!!form.hoBoi} onChange={(v) => setForm((p) => ({ ...p, hoBoi: v }))} />
              <BoolToggle label="Bàn ủi" value={!!form.banUi} onChange={(v) => setForm((p) => ({ ...p, banUi: v }))} />
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="mb-1 text-sm font-semibold text-slate-200">Upload hình phòng</div>
            <div className="flex flex-col gap-2 md:flex-row md:items-center">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                className="w-full rounded-xl bg-slate-900/40 text-slate-200 ring-1 ring-white/10 px-3 py-2 text-sm"
              />

              <ButtonPrimary
                disabled={!editing || !uploadFile}
                onClick={async () => {
                  if (!editing) return toast.error("Bạn chỉ upload khi sửa phòng (đã có id).");
                  if (!uploadFile) return toast.error("Chưa chọn file");

                  setLoading(true);
                  try {
                    await roomService.uploadImage(editing.id, uploadFile);
                    toast.success("Upload thành công");
                    setUploadFile(null);
                    await load();
                  } catch (e: any) {
                    toast.error(e?.message || "Upload failed");
                  } finally {
                    setLoading(false);
                  }
                }}
                className={cn(!editing || !uploadFile ? "opacity-50" : "")}
              >
                Upload (khi sửa)
              </ButtonPrimary>
            </div>

            <div className="mt-2 text-xs text-slate-400">
              * Khi tạo mới: nếu bạn chọn file trước rồi bấm “Lưu”, hệ thống sẽ tạo phòng rồi upload luôn.
            </div>
          </div>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <ButtonOutline onClick={() => setOpen(false)}>Huỷ</ButtonOutline>
          <ButtonPrimary onClick={save} className={cn(loading ? "opacity-70" : "")}>
            Lưu
          </ButtonPrimary>
        </div>
      </Modal>
    </div>
  );
}
