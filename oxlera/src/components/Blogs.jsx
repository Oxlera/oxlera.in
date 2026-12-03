import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getAllBlogs, getAllCategories } from "../utils/blogsLoader";

function Blogs() {
  const posts = getAllBlogs();
  const categories = getAllCategories();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="relative min-h-screen bg-[#fbfdfc] pt-32 pb-24 px-5 sm:px-8">

      {/* AMBIENT BACKGROUND GLOW */}
      <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-emerald-300/10 blur-[160px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-500/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="mb-12 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-emerald-400" />
            <span className="text-emerald-800 font-bold tracking-[0.25em] uppercase text-xs">
              Knowledge & Insights
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-[1.08] tracking-tight">
            Latest{" "}
            <span className="text-emerald-800 font-serif italic font-normal">
              Blogs
            </span>
          </h1>

          <p className="mt-5 text-slate-600 text-lg leading-relaxed">
            In-depth perspectives on industrial decarbonisation, ESG frameworks, carbon accounting, and climate tech innovation.
          </p>
        </div>

        {/* FILTERS & SEARCH */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10 pb-6 border-b border-emerald-100/60">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-emerald-900 text-white shadow-md"
                    : "bg-white/80 text-slate-600 hover:bg-emerald-50 hover:text-emerald-900 border border-emerald-100/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="w-full md:w-72">
            <input
              type="text"
              placeholder="Search articles or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-white border border-emerald-100/70 focus:border-emerald-600 outline-none transition-all placeholder:text-slate-400"
            />
          </div>

        </div>

        {/* POSTS GRID */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-white/60 rounded-3xl border border-emerald-100 p-8">
            <p className="text-slate-600 text-lg">No articles found matching your criteria.</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="mt-4 px-5 py-2.5 bg-emerald-900 text-white text-sm font-semibold rounded-xl hover:bg-black transition-all"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between bg-white/80 backdrop-blur-sm rounded-3xl p-7 border border-emerald-100/60 shadow-sm hover:shadow-xl hover:shadow-emerald-900/10 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  {/* Top Bar: Category & Read Time */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                      {post.category}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-emerald-900 transition-colors leading-snug">
                    <Link to={`/blogs/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  {/* Author & Date */}
                  <div className="text-xs text-slate-500 font-medium mb-4">
                    <span className="font-semibold text-slate-800">{post.author}</span> •{" "}
                    {new Date(post.publishDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>

                  {/* Tags */}
                  <div className="flex gap-1.5 flex-wrap mb-5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold px-2 py-0.5 bg-slate-50 border border-slate-100 text-slate-500 rounded-md uppercase tracking-wide"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Read More Link */}
                  <Link
                    to={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
                  >
                    Read article
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Blogs;
