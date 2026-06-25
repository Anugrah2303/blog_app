"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import { fetchPosts } from "@/src/store/slices/postsSlice";
import { selectFilteredPosts } from "@/src/store/selectors";
import PostCard from "@/src/components/PostCard";
import SearchAndFilter from "@/src/components/SearchAndFilter";
import Link from "next/link";
import { FaPlus } from "react-icons/fa";

export default function HomePage() {
  const dispatch = useAppDispatch();
  const posts = useAppSelector(selectFilteredPosts);
  const status = useAppSelector((s) => s.posts.status);
  const error = useAppSelector((s) => s.posts.error);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">All Posts</h1>
      </div>


      <div className="flex flex-col lg:flex-row gap-6">

        <aside className="lg:w-72 flex-shrink-0">
          <SearchAndFilter />
        </aside>


        <div className="flex-1">
          {status === "loading" && (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <p className="text-sm">Loading posts...</p>
            </div>
          )}

          {status === "failed" && (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <p className="text-sm">{error}</p>
            </div>
          )}

          {status === "succeeded" && posts.length === 0 && (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No posts found</h3>
              <p className="text-gray-400 text-sm mb-6">Try adjusting your search or filters, or create a new post.</p>
              <Link href="/blog/new" className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors" >
                <FaPlus />
                Create New Post
              </Link>
            </div>
          )}

          {status === "succeeded" && posts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
