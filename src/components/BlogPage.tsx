import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { IBlogpost } from "../interfaces/IBlogPost";
import { blogService } from "../services/blogs.service";
import { useTheme } from "../context/ThemeContext";

export default function BlogPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<IBlogpost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;

    const fetchBlog = async () => {
      const blogId = Number(id);
      if (!Number.isInteger(blogId) || blogId <= 0) {
        setBlog(null);
        setError("This blog could not be found.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const blogs = await blogService.getBlogs();
        if (isCurrent) {
          setBlog(blogs.find((post) => post.id === blogId) ?? null);
        }
      } catch (fetchError) {
        console.error("Failed to fetch blog:", fetchError);
        if (isCurrent) {
          setError("Unable to load this blog. Please try again later.");
        }
      } finally {
        if (isCurrent) setLoading(false);
      }
    };

    void fetchBlog();
    return () => {
      isCurrent = false;
    };
  }, [id]);

  if (loading) {
    return <p className={`mx-auto mt-8 max-w-3xl px-4 ${isDark ? "text-white/70" : "text-zinc-600"}`}>Loading blog...</p>;
  }

  if (error || !blog) {
    return (
      <main className="mx-auto mt-8 max-w-3xl px-4">
        <p className="text-red-400">{error ?? "This blog could not be found."}</p>
        <Link to="/home" className="mt-4 inline-block text-twitter hover:underline">
          Back to blogs
        </Link>
      </main>
    );
  }

  const publishedDate = new Date(blog.publishedAt).toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <main className="mx-auto my-8 w-full max-w-3xl px-4">
      <Link to="/home" className="mb-6 inline-block text-sm text-twitter hover:underline">
        &larr; Back to blogs
      </Link>
      <article className={`overflow-hidden rounded-2xl border ${isDark ? "border-white/10 bg-slate-900/50" : "border-zinc-200 bg-white shadow-sm"}`}>
        {blog.imageUrl && (
          <img
            src={`${import.meta.env.VITE_BACKEND_URL}${blog.imageUrl}`}
            alt={blog.title}
            className="max-h-[28rem] w-full object-cover"
          />
        )}
        <div className="p-6 sm:p-8">
          <p className={`text-sm ${isDark ? "text-white/60" : "text-zinc-500"}`}>
            By {blog.user?.username ?? "Unknown author"} <span aria-hidden="true">·</span>{" "}
            <time dateTime={blog.publishedAt}>{publishedDate}</time>
          </p>
          <h1 className={`mt-3 text-3xl font-bold leading-tight sm:text-4xl ${isDark ? "text-white" : "text-zinc-900"}`}>
            {blog.title}
          </h1>
          <p className={`mt-6 whitespace-pre-wrap text-base leading-8 ${isDark ? "text-white/85" : "text-zinc-700"}`}>
            {blog.description}
          </p>
          <p className={`mt-8 border-t pt-4 text-sm ${isDark ? "border-white/10 text-white/50" : "border-zinc-200 text-zinc-500"}`}>
            {blog.viewCount} {blog.viewCount === 1 ? "view" : "views"}
          </p>
        </div>
      </article>
    </main>
  );
}
