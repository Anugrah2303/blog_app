import PostForm from "@/src/components/PostForm";
import Link from "next/link";
import { MdKeyboardArrowLeft } from "react-icons/md";

export default function NewPostPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/" className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors" >
          <MdKeyboardArrowLeft size={22} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Post</h1>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <PostForm />
      </div>
    </div>
  );
}
