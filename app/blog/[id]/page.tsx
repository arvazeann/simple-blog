"use client";

import { useParams } from "next/navigation";
import { blogs } from "@/lib/data";
import { useEffect, useState } from "react";

export default function BlogDetail() {
  const params = useParams();
  const id = params.id as string;

  const blog = blogs.find((b) => b.id === id);

  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("bookmarks");
    if (data) {
      const parsed = JSON.parse(data);
      setBookmarks(parsed);
      setIsBookmarked(parsed.includes(id));
    }
  }, [id]);

  if (!blog) {
    return <div className="p-8">Blog not found</div>;
  }

  const handleBookmark = () => {
    let updated: string[];

    if (bookmarks.includes(id)) {
      updated = bookmarks.filter((item) => item !== id);
    } else {
      updated = [...bookmarks, id];
    }

    localStorage.setItem("bookmarks", JSON.stringify(updated));
    setBookmarks(updated);
    setIsBookmarked(updated.includes(id));
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">{blog.title}</h1>
      <p>{blog.author}</p>
      <p>{blog.created_at}</p>
      <p className="mt-4">{blog.content}</p>

      <button
        onClick={handleBookmark}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        {isBookmarked ? "Remove from Bookmark" : "Add to Bookmark"}
      </button>
    </div>
  );
}
