"use client";

import { useEffect, useState } from "react";
import { blogs } from "@/lib/data";
import Link from "next/link";

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("bookmarks");
    if (data) {
      setBookmarks(JSON.parse(data));
    }
  }, []);

  const bookmarkedBlogs = blogs.filter((blog) =>
    bookmarks.includes(blog.id)
  );

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        Bookmarked Blogs
      </h1>

      <Link href="/">
        <button className="mb-6 border px-4 py-2 rounded">
          Back to Home
        </button>
      </Link>

      {bookmarkedBlogs.length === 0 && (
        <p>No bookmarks yet</p>
      )}

      {bookmarkedBlogs.map((blog) => (
        <div key={blog.id} className="mb-4">
          <Link href={`/blog/${blog.id}`}>
            <h3 className="text-lg font-semibold">
              {blog.title}
            </h3>
          </Link>
        </div>
      ))}
    </div>
  );
}


