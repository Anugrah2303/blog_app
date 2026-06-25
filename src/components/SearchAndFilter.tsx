"use client";

import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import { setSearch, setCategory, setPublishedFilter, toggleTag, clearTags, setSortField, toggleSortOrder, resetFilters, } from "@/src/store/slices/postsSlice";
import { selectAllCategories, selectAllTags } from "@/src/store/selectors";
import { FilterState } from "@/src/types/types";
import { FaSearch } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";
import { RiSortAsc, RiSortDesc } from "react-icons/ri";

const SORT_OPTIONS: { value: FilterState["sortField"]; label: string }[] = [
  { value: "createdAt", label: "Date Created" },
  { value: "updatedAt" as FilterState["sortField"], label: "Last Updated" },
  { value: "title", label: "Title" },
  { value: "views", label: "Views" },
  { value: "author", label: "Author" },
];

export default function SearchAndFilter() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((s) => s.posts.filters);
  const categories = useAppSelector(selectAllCategories);
  const allTags = useAppSelector(selectAllTags);

  const hasActiveFilters =
    filters.search ||
    filters.category ||
    filters.published !== "all" ||
    filters.tags.length > 0;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-5">
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Search
        </label>
        <div className="relative">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search posts, authors, tags..." value={filters.search} onChange={(e) => dispatch(setSearch(e.target.value))} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          {filters.search && (
            <button onClick={() => dispatch(setSearch(""))} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <IoIosClose size={25} />
            </button>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Sort By
        </label>
        <div className="flex gap-2">
          <select value={filters.sortField} onChange={(e) => dispatch(setSortField(e.target.value as FilterState["sortField"]))} className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button onClick={() => dispatch(toggleSortOrder())} className="px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors" title={filters.sortOrder === "asc" ? "Ascending" : "Descending"} >
            {filters.sortOrder === "asc" ? <RiSortAsc /> : <RiSortDesc />}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Category
        </label>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => dispatch(setCategory(""))} className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${!filters.category
            ? "bg-indigo-600 text-white border-indigo-600" : "text-gray-600 border-gray-200 hover:border-indigo-300"}`} >
            All
          </button>
          {categories.map((cat) => (
            <button key={cat} onClick={() => dispatch(setCategory(cat === filters.category ? "" : cat))} className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${filters.category === cat ? "bg-indigo-600 text-white border-indigo-600" : "text-gray-600 border-gray-200 hover:border-indigo-300"}`} >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
          Status
        </label>
        <div className="flex gap-2">
          {(["all", "published", "draft"] as const).map((status) => (
            <button key={status} onClick={() => dispatch(setPublishedFilter(status))} className={`flex-1 text-xs py-1.5 rounded-lg border capitalize transition-colors ${filters.published === status ? "bg-indigo-600 text-white border-indigo-600" : "text-gray-600 border-gray-200 :border-indigo-300"}`}>
              {status}
            </button>
          ))}
        </div>
      </div>

      {allTags.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Tags
            </label>
            {filters.tags.length > 0 && (
              <button onClick={() => dispatch(clearTags())} className="text-xs text-indigo-600 hover:text-indigo-800" >
                Clear
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {allTags.map((tag) => (
              <button key={tag} onClick={() => dispatch(toggleTag(tag))} className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${filters.tags.includes(tag) ? "bg-indigo-100 text-indigo-700 border-indigo-300" : "text-gray-500 border-gray-200 hover:border-gray-300"}`}>#{tag} </button>
            ))}
          </div>
        </div>
      )}

      {hasActiveFilters && (
        <button onClick={() => dispatch(resetFilters())} className="w-full text-sm text-red-600 border border-red-200 rounded-lg py-2 hover:bg-red-50 transition-colors" >
          Reset All Filters
        </button>
      )}
    </div>
  );
}
