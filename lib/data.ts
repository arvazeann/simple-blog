import { Blog } from "./types";

export const blogs: Blog[] = [];

for (let i = 1; i <= 20; i++) {
  blogs.push({
    id: i.toString(),
    title: "Blog Title " + i,
    author: "Author " + i,
    content: "This is the content of blog number " + i + ". This is just dummy text.",
    created_at: "2026-02-" + (i < 10 ? "0" + i : i),
  });
}

