"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import { fetchPostById } from "@/src/store/slices/postsSlice";
import PostForm from "@/src/components/PostForm";
import { MdKeyboardArrowLeft } from "react-icons/md";

export default function EditPostPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const post = useAppSelector((s) => s.posts.selectedPost);
  const status = useAppSelector((s) => s.posts.status);

  useEffect(() => {
    dispatch(fetchPostById(id));
  }, [dispatch, id]);

  if (status === "loading" || !post) {
    return (
      <div className="flex items-center justify-center py-20">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Link href={`/blog/${id}`} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" >
          <MdKeyboardArrowLeft size={25} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Post</h1>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <PostForm post={post} isEdit />
      </div>
    </div>
  );
}
