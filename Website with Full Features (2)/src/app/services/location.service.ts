import { http } from "../lib/http";
import type { ApiItemResponse, ApiListResponse } from "../types/api";
import type { Location } from "../types/location";

export const locationService = {
  async getAll() {
    const res = await http.get<ApiListResponse<Location>>("/vi-tri");
    return res.data.content;
  },

  async create(payload: Location) {
    const res = await http.post<ApiItemResponse<Location>>("/vi-tri", payload);
    return res.data.content;
  },

  async update(id: number, payload: Partial<Location>) {
    const res = await http.put<ApiItemResponse<Location>>(`/vi-tri/${id}`, payload);
    return res.data.content;
  },

  async remove(id: number) {
    const res = await http.delete<ApiItemResponse<unknown>>(`/vi-tri/${id}`);
    return res.data;
  },
};
