import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getBlogBySlug } from "../utils/blogsLoader";
import MarkdownRenderer from "./MarkdownRenderer";

function BlogDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const blog = getBlogBySlug(slug);

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!blog) {
    return (
      <section className="relative min-h-[80vh] flex items-center justify-center pt-32 pb-20 px-6">
        <div className="max-w-md mx-auto text-center bg-white/80 backdrop-blur-xl p-10 rounded-3xl border border-emerald-100 shadow-xl">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-2xl">
            404
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">
            Article Not Found
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            The blog article you are looking for does not exist or may have been moved.
          </p>
          <Link
            to="/publications/blogs"
            className="inline-flex px-6 py-3 bg-emerald-900 text-white font-bold rounded-xl hover:bg-black transition-all shadow-md text-sm"
          >
            ← Back to all articles
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen bg-[#fbfdfc] pt-32 pb-24 px-5 sm:px-8">

      {/* AMBIENT BACKGROUND GLOW */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-emerald-300/10 blur-[180px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative max-w-4xl mx-auto">

        {/* Back Link */}
        <Link
          to="/publications/blogs"
          className="inline-flex items-center gap-2 mb-10 text-sm font-semibold text-slate-500 hover:text-emerald-900 transition-colors group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          Back to all articles
        </Link>

        {/* Article Meta Header */}
        <div className="mb-12">
          
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-widest">
              {blog.category}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {blog.readTime}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 leading-[1.12] tracking-tight">
            {blog.title}
          </h1>

          {blog.excerpt && (
            <p className="mt-6 text-xl text-slate-600 leading-relaxed font-normal">
              {blog.excerpt}
            </p>
          )}

          {/* Author & Published Info */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-emerald-900 text-white flex items-center justify-center font-bold text-base shadow-sm">
                {blog.author?.charAt(0) || "O"}
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">
                  {blog.author}
                </div>
                <div className="text-xs text-slate-500">
                  Published on{" "}
                  {new Date(blog.publishDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 bg-white border border-emerald-100 rounded-full text-slate-600 font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Content Divider */}
        <div className="h-px bg-emerald-100/80 mb-12" />

        {/* Article Body (Markdown) */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-7 sm:p-12 border border-emerald-100/60 shadow-sm">
          <MarkdownRenderer content={blog.content} />
        </div>

        {/* Footer Back & CTA */}
        <div className="mt-14 pt-8 border-t border-emerald-100 flex items-center justify-between">
          <Link
            to="/publications/blogs"
            className="text-sm font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            ← View all articles
          </Link>

          <Link
            to="/contact"
            className="px-6 py-2.5 bg-emerald-900 text-white text-xs font-bold rounded-full hover:bg-black transition-all shadow-md"
          >
            Contact our advisory team
          </Link>
        </div>

      </div>
    </section>
  );
}

export default BlogDetails;
