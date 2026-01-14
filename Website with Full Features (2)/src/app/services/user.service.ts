import { http } from "../lib/http";
import type { ApiItemResponse, ApiListResponse } from "../types/api";
import type { User } from "../types/user";

export const userService = {
  async getAll() {
    const res = await http.get<ApiListResponse<User>>("/users");
    return res.data.content;
  },

  async create(payload: User) {
    const res = await http.post<ApiItemResponse<User>>("/users", payload);
    return res.data.content;
  },

  async update(id: number, payload: Partial<User>) {
    const res = await http.put<ApiItemResponse<User>>(`/users/${id}`, payload);
    return res.data.content;
  },

  async remove(id: number) {
    // swagger: DELETE /users?id=1
    const res = await http.delete<ApiItemResponse<unknown>>(`/users?id=${id}`);
    return res.data;
  },
};
