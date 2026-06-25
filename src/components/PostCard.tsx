"use client";

import Link from "next/link";
import { Post } from "@/src/types/types";
import { useAppDispatch } from "@/src/store/hooks";
import { deletePost } from "@/src/store/slices/postsSlice";
import toast from "react-hot-toast";
import { FaEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";

interface PostCardProps {
  post: Post;
}

const CATEGORY_COLORS: Record<string, string> = {
  Technology: "bg-blue-100 text-blue-700",
  JavaScript: "bg-yellow-100 text-yellow-700",
  Design: "bg-pink-100 text-pink-700",
  Backend: "bg-green-100 text-green-700",
  DevOps: "bg-purple-100 text-purple-700",
};

export default function PostCard({ post }: PostCardProps) {
  const dispatch = useAppDispatch();

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm(`Delete "${post.title}"?`)) return;
    try {
      await dispatch(deletePost(post.id)).unwrap();
      toast.success("Post deleted");
    } catch {
      toast.error("Failed to delete post");
    }
  };

  const colorClass = CATEGORY_COLORS[post.category] || "bg-gray-100 text-gray-700";
  const date = new Date(post.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${colorClass}`}>
            {post.category}
          </span>
          {!post.published && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">
              Draft
            </span>
          )}
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Link href={`/blog/${post.id}/edit`} className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Edit" >
            <FaEdit />
          </Link>
          <button onClick={handleDelete} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
            <MdDeleteOutline size={20} />
          </button>
        </div>
      </div>

      <Link href={`/blog/${post.id}`}>
        <h2 className="text-base font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
          {post.title}
        </h2>
      </Link>

      <p className="text-sm text-gray-500 line-clamp-2 mb-4">
        {post.content}
      </p>

      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {post.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded">
              #{tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="text-xs text-gray-400">+{post.tags.length - 3}</span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-1">
          <div className="w-5 h-5 bg-indigo-100 rounded-full flex items-center justify-center">
            <span className="text-indigo-700 text-xs font-medium">{post.author[0]}</span>
          </div>
          <span>{post.author}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <IoEyeOutline />
            {post.views.toLocaleString()}
          </span>
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
}
