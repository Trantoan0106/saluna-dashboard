// src/app/types/api.ts
export type ApiListResponse<T> = {
  statusCode: number;
  content: T[];
  message?: string;
  dateTime?: string;
};

export type ApiItemResponse<T> = {
  statusCode: number;
  content: T;
  message?: string;
  dateTime?: string;
};
