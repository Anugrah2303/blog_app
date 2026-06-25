import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "./store";

const selectAllPosts = (state: RootState) => state.posts.items;
const selectFilters = (state: RootState) => state.posts.filters;

export const selectFilteredPosts = createSelector(
  [selectAllPosts, selectFilters],
  (posts, filters) => {
    let result = [...posts];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.content.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filters.category) {
      result = result.filter((p) => p.category === filters.category);
    }

    if (filters.published === "published") {
      result = result.filter((p) => p.published);
    } else if (filters.published === "draft") {
      result = result.filter((p) => !p.published);
    }

    if (filters.tags.length > 0) {
      result = result.filter((p) =>
        filters.tags.every((tag) => p.tags.includes(tag))
      );
    }

    result.sort((a, b) => {
      const field = filters.sortField;
      let aVal: string | number = a[field] as string | number;
      let bVal: string | number = b[field] as string | number;

      if (typeof aVal === "string" && typeof bVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return filters.sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return filters.sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }
);

export const selectAllCategories = createSelector([selectAllPosts], (posts) => {
  return Array.from(new Set(posts.map((p) => p.category))).sort();
});

export const selectAllTags = createSelector([selectAllPosts], (posts) => {
  return Array.from(new Set(posts.flatMap((p) => p.tags))).sort();
});

export const selectPostStats = createSelector([selectAllPosts], (posts) => ({
  total: posts.length,
  published: posts.filter((p) => p.published).length,
  drafts: posts.filter((p) => !p.published).length,
  totalViews: posts.reduce((sum, p) => sum + p.views, 0),
}));
