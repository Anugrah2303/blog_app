"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Post, PostFormData } from "@/src/types/types";
import { useAppDispatch } from "@/src/store/hooks";
import { createPost, updatePost } from "@/src/store/slices/postsSlice";
import toast from "react-hot-toast";
import { IoClose } from "react-icons/io5";
import { TbTruckLoading } from "react-icons/tb";

interface PostFormProps {
  post?: Post;
  isEdit?: boolean;
}

const CATEGORIES = ["Technology", "JavaScript", "Design", "Backend", "DevOps", "Other"];

const defaultForm: PostFormData = {
  title: "",
  content: "",
  author: "",
  category: "Technology",
  tags: [],
  published: false,
};

export default function PostForm({ post, isEdit = false }: PostFormProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [form, setForm] = useState<PostFormData>(defaultForm);
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof PostFormData, string>>>({});

  useEffect(() => {
    if (post) {
      setForm({
        title: post.title,
        content: post.content,
        author: post.author,
        category: post.category,
        tags: post.tags,
        published: post.published,
      });
    }
  }, [post]);

  const validate = () => {
    const errs: typeof errors = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.content.trim()) errs.content = "Content is required";
    if (!form.author.trim()) errs.author = "Author is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAddTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/\s+/g, "-");
    if (tag && !form.tags.includes(tag)) {
      setForm((f) => ({ ...f, tags: [...f.tags, tag] }));
    }
    setTagInput("");
  };

  const handleRemoveTag = (tag: string) => {
    setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      if (isEdit && post) {
        await dispatch(updatePost({ id: post.id, data: form })).unwrap();
        toast.success("Post updated!");
        router.push(`/blog/${post.id}`);
      } else {
        const newPost = await dispatch(createPost(form)).unwrap();
        toast.success("Post created!");
        router.push(`/blog/${newPost.id}`);
      }
    } catch {
      toast.error(isEdit ? "Failed to update post" : "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Title <span className="text-red-500">*</span>
        </label>
        <input type="text" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Enter an engaging title..." className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.title ? "border-red-300 bg-red-50" : "border-gray-200"}`} />
        {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Author <span className="text-red-500">*</span>
          </label>
          <input type="text" value={form.author} onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))} placeholder="Author name" className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.author ? "border-red-300 bg-red-50" : "border-gray-200"}`} />
          {errors.author && <p className="mt-1 text-xs text-red-600">{errors.author}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Category
          </label>
          <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Content <span className="text-red-500">*</span>
        </label>
        <textarea value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} placeholder="Write your post content here..." rows={5} className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none ${errors.content ? "border-red-300 bg-red-50" : "border-gray-200"}`} />
        {errors.content && <p className="mt-1 text-xs text-red-600">{errors.content}</p>}
        <p className="mt-1 text-xs text-gray-400 text-right">{form.content.length} characters</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Tags</label>
        <div className="flex gap-2">
          <input type="text" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={handleTagKeyDown} placeholder="Add a tag and press Enter..." className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          <button type="button" onClick={handleAddTag} className="px-4 py-2.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors" > Add </button>
        </div>
        {form.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {form.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-full" >
                #{tag}
                <button type="button" onClick={() => handleRemoveTag(tag)} className="text-indigo-400 hover:text-indigo-600" >
                  <IoClose />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
        <div>
          <p className="text-sm font-medium text-gray-700">Publish Status</p>
          <p className="text-xs text-gray-500 mt-0.5">
            {form.published ? "This post will be visible to all readers" : "Save as draft — only visible to you"}
          </p>
        </div>
        <button type="button" onClick={() => setForm((f) => ({ ...f, published: !f.published }))} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${form.published ? "bg-indigo-600" : "bg-gray-300"}`} >
          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${form.published ? "translate-x-6" : "translate-x-1"}`} />
        </button>
      </div>

      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
        <button type="button" onClick={() => router.back()} className="px-5 py-2.5 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors" >
          Cancel
        </button>
        <button type="submit" disabled={loading} className="px-5 py-2.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2" >
          {loading && (
            <TbTruckLoading />
          )}
          {isEdit ? "Update Post" : "Create Post"}
        </button>
      </div>
    </form>
  );
}
