import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Post, PostFormData, FilterState } from "@/src/types/types";
import { postsApi } from "@/src/lib/api";

interface PostsState {
  items: Post[];
  selectedPost: Post | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  filters: FilterState;
}

const initialState: PostsState = {
  items: [],
  selectedPost: null,
  status: "idle",
  error: null,
  filters: {
    search: "",
    category: "",
    published: "all",
    tags: [],
    sortField: "createdAt",
    sortOrder: "desc",
  },
};

export const fetchPosts = createAsyncThunk("posts/fetchAll", async () => {
  return await postsApi.getAll();
});

export const fetchPostById = createAsyncThunk(
  "posts/fetchById",
  async (id: string) => {
    return await postsApi.getById(id);
  }
);

export const createPost = createAsyncThunk(
  "posts/create",
  async (post: PostFormData) => {
    return await postsApi.create(post);
  }
);

export const updatePost = createAsyncThunk(
  "posts/update",
  async ({ id, data }: { id: string; data: Partial<Post> }) => {
    return await postsApi.update(id, data);
  }
);

export const deletePost = createAsyncThunk(
  "posts/delete",
  async (id: string) => {
    await postsApi.delete(id);
    return id;
  }
);

export const incrementPostViews = createAsyncThunk(
  "posts/incrementViews",
  async ({ id, views }: { id: string; views: number }) => {
    return await postsApi.incrementViews(id, views);
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
    },
    setCategory(state, action: PayloadAction<string>) {
      state.filters.category = action.payload;
    },
    setPublishedFilter(state, action: PayloadAction<"all" | "published" | "draft">) {
      state.filters.published = action.payload;
    },
    toggleTag(state, action: PayloadAction<string>) {
      const tag = action.payload;
      if (state.filters.tags.includes(tag)) {
        state.filters.tags = state.filters.tags.filter((t) => t !== tag);
      } else {
        state.filters.tags.push(tag);
      }
    },
    clearTags(state) {
      state.filters.tags = [];
    },
    setSortField(state, action: PayloadAction<FilterState["sortField"]>) {
      state.filters.sortField = action.payload;
    },
    setSortOrder(state, action: PayloadAction<FilterState["sortOrder"]>) {
      state.filters.sortOrder = action.payload;
    },
    toggleSortOrder(state) {
      state.filters.sortOrder = state.filters.sortOrder === "asc" ? "desc" : "asc";
    },
    resetFilters(state) {
      state.filters = initialState.filters;
    },
    clearSelectedPost(state) {
      state.selectedPost = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to fetch posts";
      })
      .addCase(fetchPostById.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.selectedPost = action.payload;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to fetch post";
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
        if (state.selectedPost?.id === action.payload.id) {
          state.selectedPost = action.payload;
        }
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
      })
      .addCase(incrementPostViews.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.items[idx].views = action.payload.views;
        if (state.selectedPost?.id === action.payload.id) {
          state.selectedPost.views = action.payload.views;
        }
      });
  },
});

export const {
  setSearch,
  setCategory,
  setPublishedFilter,
  toggleTag,
  clearTags,
  setSortField,
  setSortOrder,
  toggleSortOrder,
  resetFilters,
  clearSelectedPost,
} = postsSlice.actions;

export default postsSlice.reducer;
