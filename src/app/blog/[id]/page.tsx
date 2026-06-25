"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import { fetchPostById, deletePost, incrementPostViews, clearSelectedPost } from "@/src/store/slices/postsSlice";
import toast from "react-hot-toast";
import { MdDeleteOutline, MdKeyboardArrowLeft } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoEyeOutline } from "react-icons/io5";

const CATEGORY_COLORS: Record<string, string> = {
  Technology: "bg-blue-100 text-blue-700",
  JavaScript: "bg-yellow-100 text-yellow-700",
  Design: "bg-pink-100 text-pink-700",
  Backend: "bg-green-100 text-green-700",
  DevOps: "bg-purple-100 text-purple-700",
};

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const post = useAppSelector((s) => s.posts.selectedPost);
  const status = useAppSelector((s) => s.posts.status);

  useEffect(() => {
    dispatch(fetchPostById(id)).then((action) => {
      if (fetchPostById.fulfilled.match(action)) {
        dispatch(incrementPostViews({ id, views: action.payload.views }));
      }
    });
    return () => { dispatch(clearSelectedPost()); };
  }, [dispatch, id]);

  const handleDelete = async () => {
    if (!confirm(`Delete "${post?.title}"?`)) return;
    try {
      await dispatch(deletePost(id)).unwrap();
      toast.success("Post deleted");
      router.push("/");
    } catch {
      toast.error("Failed to delete post");
    }
  };

  if (status === "loading" || !post) {
    return (
      <div className="flex items-center justify-center py-20">
        Loading...
      </div>
    );
  }

  const colorClass = CATEGORY_COLORS[post.category] || "bg-gray-100 text-gray-700";
  const createdDate = new Date(post.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });
  const updatedDate = new Date(post.updatedAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors" >
          <MdKeyboardArrowLeft size={22} />
          Back to posts
        </Link>
        <div className="flex items-center gap-2">
          <Link href={`/blog/${post.id}/edit`} className="flex items-center gap-1.5 text-sm px-4 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <FaEdit />
            Edit
          </Link>
          <button onClick={handleDelete} className="flex items-center gap-1.5 text-sm px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
            <MdDeleteOutline />
            Delete
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="p-8">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${colorClass}`}>
              {post.category}
            </span>
            {!post.published && (
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-100 text-amber-700">
                Draft
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 pb-6 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-700 text-sm font-semibold">{post.author[0]}</span>
              </div>
              <span className="font-medium text-gray-700">{post.author}</span>
            </div>
            <span>·</span>
            <span>{createdDate}</span>
            {createdDate !== updatedDate && (
              <>
                <span>·</span>
                <span className="text-gray-400">Updated {updatedDate}</span>
              </>
            )}
            <span>·</span>
            <span className="flex items-center gap-1">
              <IoEyeOutline />
              {post.views.toLocaleString()} views
            </span>
          </div>

          <div className="mt-6 text-gray-700 leading-relaxed text-[15px] whitespace-pre-line">
            {post.content}
          </div>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-gray-100">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full hover:bg-indigo-50 hover:text-indigo-600 transition-colors" >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
