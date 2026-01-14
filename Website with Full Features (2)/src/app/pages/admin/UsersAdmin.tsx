import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import type { User } from "../../types/user";
import { userService } from "../../services/user.service";

import {
  Badge,
  ButtonOutline,
  ButtonPrimary,
  Modal,
  OverlayLoading,
  SelectLux,
  InputLux,
  StatCard,
  StatGrid,
  TextareaLux,
  cn,
  formatDate,
  formatTime,
} from "../../components/ui/admin_ui.tsx";

function toIsoDate(dateInput: string) {
  if (!dateInput) return "";
  return `${dateInput}T00:00:00`;
}

function toDateInput(iso?: string | null) {
  if (!iso) return "";
  if (iso.includes("T")) return iso.slice(0, 10);
  const m = iso.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  return "";
}

export default function UsersAdmin({ q = "" }: { q?: string }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<User[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);

  const [form, setForm] = useState<User>({
    id: 0,
    name: "",
    email: "",
    password: "",
    phone: "",
    birthday: "",
    gender: true,
    role: "USER",
  });

  async function load() {
    setLoading(true);
    try {
      const res = await userService.getAll();
      setData(res);
      setLastUpdated(new Date());
    } catch (e: any) {
      toast.error(e?.message || "Load users failed");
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
      [x.id, x.name, x.email, x.role].some((v) =>
        String(v ?? "").toLowerCase().includes(s)
      )
    );
  }, [data, q]);

  const showOverlay = loading && data.length > 0;
  const showSkeleton = loading && data.length === 0;

  const totalAdmins = useMemo(() => data.filter((u) => u.role === "ADMIN").length, [data]);

  function openCreate() {
    setEditing(null);
    setForm({
      id: 0,
      name: "",
      email: "",
      password: "",
      phone: "",
      birthday: "",
      gender: true,
      role: "USER",
    });
    setOpen(true);
  }

  function openEdit(u: User) {
    setEditing(u);
    setForm({
      id: u.id,
      name: u.name ?? "",
      email: u.email ?? "",
      password: "",
      phone: u.phone ?? "",
      birthday: u.birthday ?? "",
      gender: !!u.gender,
      role: u.role ?? "USER",
    });
    setOpen(true);
  }

  async function save() {
    if (!form.name.trim() || !form.email.trim())
      return toast.error("Name và Email là bắt buộc");

    try {
      if (editing) {
        await userService.update(editing.id, {
          id: editing.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          birthday: form.birthday,
          gender: form.gender,
          role: form.role,
        });
        toast.success("Đã cập nhật user");
      } else {
        if (!form.password) return toast.error("Password bắt buộc khi tạo mới");
        await userService.create(form);
        toast.success("Đã tạo user");
      }
      setOpen(false);
      load();
    } catch (e: any) {
      toast.error(e?.message || "Save failed");
    }
  }

  return (
    <div className="relative">
      <OverlayLoading show={showOverlay} label="Đang tải Users..." />

      {/* header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="text-lg font-bold text-slate-100">Users</div>
          <Badge tone="gold">Luxury Theme</Badge>
        </div>

        <div className="flex gap-2">
          <ButtonOutline onClick={load}>Reload</ButtonOutline>
          <ButtonPrimary onClick={openCreate}>+ Thêm mới</ButtonPrimary>
        </div>
      </div>

      {/* stats */}
      <div className="mt-4">
        <StatGrid>
          <StatCard
            label="Tổng Users"
            value={data.length}
            sub="Tất cả users từ API"
            icon={<span className="text-amber-200">👥</span>}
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
            label="Admin"
            value={totalAdmins}
            sub="role = ADMIN"
            icon={<span className="text-amber-200">🛡️</span>}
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

      {/* table */}
      <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-white/10 bg-slate-950/30">
        <div className="-mx-4 overflow-x-auto px-4">
          <table className="w-full table-fixed text-left text-sm">
            <thead className="bg-white/5 text-slate-300">
              <tr>
                <th className="w-[90px] p-3">ID</th>
                <th className="w-[180px] p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="w-[110px] p-3">Role</th>
                <th className="w-[110px] p-3">Gender</th>
                <th className="w-[160px] p-3">Birthday</th>
                <th className="w-[170px] p-3">Actions</th>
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
                : filtered.map((u) => (
                    <tr key={u.id} className="hover:bg-white/[0.03]">
                      <td className="p-3 text-slate-200">{u.id}</td>
                      <td className="p-3">
                        <div className="truncate text-slate-100">{u.name}</div>
                      </td>

                      <td className="p-3">
                        <div className="truncate text-slate-200">{u.email}</div>
                      </td>

                      <td className="p-3">
                        <Badge tone={u.role === "ADMIN" ? "gold" : "neutral"}>{u.role}</Badge>
                      </td>

                      <td className="p-3">
                        <Badge tone={u.gender ? "green" : "red"}>{u.gender ? "true" : "false"}</Badge>
                      </td>

                      <td className="p-3">
                        <div className="truncate text-slate-200">{u.birthday ?? ""}</div>
                      </td>

                      <td className="p-3">
                        <div className="flex gap-2">
                          <button
                            className={cn(
                              "rounded-xl px-3 py-1.5 text-sm font-semibold",
                              "bg-white/0 text-slate-100 hover:bg-white/5",
                              "ring-1 ring-white/12"
                            )}
                            onClick={() => openEdit(u)}
                          >
                            Sửa
                          </button>
                          <button
                            className={cn(
                              "rounded-xl px-3 py-1.5 text-sm font-semibold text-white",
                              "bg-rose-600 hover:bg-rose-500"
                            )}
                            onClick={async () => {
                              if (!confirm(`Xoá user ${u.email}?`)) return;
                              try {
                                await userService.remove(u.id);
                                toast.success("Đã xoá user");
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

      {/* modal */}
      <Modal
        open={open}
        title={editing ? `Sửa User #${editing.id}` : "Thêm User"}
        onClose={() => setOpen(false)}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Name</div>
            <InputLux
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Email</div>
            <InputLux
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            />
          </label>

          {!editing && (
            <label className="block">
              <div className="mb-1 text-sm font-semibold text-slate-200">Password</div>
              <InputLux
                value={form.password || ""}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              />
            </label>
          )}

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Phone</div>
            <InputLux
              value={form.phone || ""}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Birthday</div>
            <InputLux
              type="date"
              value={toDateInput(form.birthday)}
              onChange={(e) => setForm((p) => ({ ...p, birthday: toIsoDate(e.target.value) }))}
            />
          </label>

          <label className="block">
            <div className="mb-1 text-sm font-semibold text-slate-200">Role</div>
            <SelectLux
              value={form.role || "USER"}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
            >
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </SelectLux>
          </label>

          <label className="flex items-center gap-2 text-sm md:col-span-2 text-slate-200">
            <input
              type="checkbox"
              checked={!!form.gender}
              onChange={(e) => setForm((p) => ({ ...p, gender: e.target.checked }))}
            />
            gender = true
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
