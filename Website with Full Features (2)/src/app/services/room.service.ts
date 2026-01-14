import { http } from "../lib/http";
import type { ApiItemResponse, ApiListResponse } from "../types/api";
import type { Room } from "../types/room";

export const roomService = {
  async getAll() {
    const res = await http.get<ApiListResponse<Room>>("/phong-thue");
    return res.data.content;
  },

  async create(payload: Room) {
    const res = await http.post<ApiItemResponse<Room>>("/phong-thue", payload);
    return res.data.content;
  },

  async update(id: number, payload: Partial<Room>) {
    const res = await http.put<ApiItemResponse<Room>>(`/phong-thue/${id}`, payload);
    return res.data.content;
  },

  async remove(id: number) {
    const res = await http.delete<ApiItemResponse<unknown>>(`/phong-thue/${id}`);
    return res.data;
  },

  async uploadImage(maPhong: number, file: File) {
    const form = new FormData();
    form.append("formFile", file); // đúng theo swagger thường dùng
    // form.append("file", file);  // nếu bạn muốn thì bật thêm

    const res = await http.post<ApiItemResponse<unknown>>(
      `/phong-thue/upload-hinh-phong?maPhong=${maPhong}`,
      form,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return res.data;
  },
};
