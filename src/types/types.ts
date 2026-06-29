export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  published: boolean;
  views: number;
}

export type PostFormData = Omit<Post, "id" | "createdAt" | "updatedAt" | "views">;

export type SortField = "createdAt" | "title" | "views" | "author";
export type SortOrder = "asc" | "desc";

export interface FilterState {
  search: string;
  category: string;
  published: "all" | "published" | "draft";
  tags: string[];
  sortField: SortField;
  sortOrder: SortOrder;
}

export interface PostsState {
  items: Post[];
  selectedPost: Post | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  filters: FilterState;
}
