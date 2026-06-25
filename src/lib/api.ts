import axios from "axios";
import { Post, PostFormData } from "../types/types";

const API_URL = "http://localhost:3001";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

export const postsApi = {
  getAll: async () => {
    const { data } = await api.get<Post[]>("/posts");
    return data;
  },

  getById: async (id: string) => {
    const { data } = await api.get<Post>(`/posts/${id}`);
    return data;
  },

  create: async (post: PostFormData) => {
    const now = new Date().toISOString();
    const { data } = await api.post<Post>("/posts", {
      ...post,
      createdAt: now,
      updatedAt: now,
      views: 0,
    });
    return data;
  },

  update: async (id: string, post: Partial<Post>) => {
    const { data } = await api.patch<Post>(`/posts/${id}`, {
      ...post,
      updatedAt: new Date().toISOString(),
    });
    return data;
  },

  delete: async (id: string) => {
    await api.delete(`/posts/${id}`);
  },

  incrementViews: async (id: string, currentViews: number) => {
    const { data } = await api.patch<Post>(`/posts/${id}`, {
      views: currentViews + 1,
    });
    return data;
  },
};
