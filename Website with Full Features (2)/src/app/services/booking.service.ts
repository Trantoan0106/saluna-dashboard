import { http } from "../lib/http";
import type { ApiItemResponse, ApiListResponse } from "../types/api";
import type { Booking } from "../types/booking";

export const bookingService = {
  async getAll() {
    const res = await http.get<ApiListResponse<Booking>>("/dat-phong");
    return res.data.content;
  },

  async create(payload: Booking) {
    const res = await http.post<ApiItemResponse<Booking>>("/dat-phong", payload);
    return res.data.content;
  },

  async update(id: number, payload: Partial<Booking>) {
    const res = await http.put<ApiItemResponse<Booking>>(`/dat-phong/${id}`, payload);
    return res.data.content;
  },

  async remove(id: number) {
    const res = await http.delete<ApiItemResponse<unknown>>(`/dat-phong/${id}`);
    return res.data;
  },
};
