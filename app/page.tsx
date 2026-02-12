"use client";

import { blogs } from "@/lib/data";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("bookmarks");
    if (data) {
      setBookmarks(JSON.parse(data));
    }
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">All Blogs</h1>

      <Link href="/bookmarks">
        <button className="mb-6 border px-4 py-2 rounded">
          View Bookmarks
        </button>
      </Link>

      {blogs.map((blog) => {
        const isBookmarked = bookmarks.includes(blog.id);

        return (
          <div
            key={blog.id}
            className="border p-4 rounded mb-4"
          >
            <Link href={`/blog/${blog.id}`}>
              <h2 className="text-lg font-semibold">
                {blog.title}
              </h2>
            </Link>
            <p>{blog.author}</p>
            <p>{blog.created_at}</p>
            <p>
              {isBookmarked ? "Bookmarked" : "Not Bookmarked"}
            </p>
          </div>
        );
      })}
    </div>
  );
}
