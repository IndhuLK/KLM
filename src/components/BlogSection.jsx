import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import SEO from "./SEO";

const BlogSection = ({ isPage }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        // Fetch ALL blogs (avoids "requires index" error for simple queries)
        const querySnapshot = await getDocs(collection(db, "blogs"));
        const blogList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Filter for published blogs AND sort by date client-side
        const publishedBlogs = blogList
          .filter((blog) => blog.status === "published")
          .sort((a, b) => {
            const dateA = a.createdAt?.seconds ? new Date(a.createdAt.seconds * 1000) : new Date(a.createdAt || 0);
            const dateB = b.createdAt?.seconds ? new Date(b.createdAt.seconds * 1000) : new Date(b.createdAt || 0);
            return dateB - dateA; // Newest first
          })
          .slice(0, 3); // Take top 3

        setBlogs(publishedBlogs);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const formatDate = (dateInput) => {
    if (!dateInput) return "";
    const date = dateInput.seconds ? new Date(dateInput.seconds * 1000) : new Date(dateInput);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  if (loading)
    return (
      <div className="py-16 text-center text-gray-500">Loading blogs...</div>
    );

  if (blogs.length === 0) {
    return (
      <div className="py-16 text-center text-gray-500">
        No published blogs found.
      </div>
    );
  }

  return (
    <section className="py-12 px-6 bg-blue-50">
      {isPage && (
        <SEO
          title="Blog"
          description="Latest updates, news, and articles from KLM about school uniforms and education trends."
        />
      )}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-5xl font-bold mb-8 text-center">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb] to-[#c9a759] font-poppins">
            Latest Articles
          </span>
        </h2>

        {/* 🌟 MOBILE SLIDER (SWIPER) */}
        <div className="flex md:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            loop={blogs.length > 2}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: {
                slidesPerView: 1.1,
                centeredSlides: false,
                spaceBetween: 16,
              },
            }}
            className="w-full pb-10 px-4"
          >
            {blogs.map((blog) => (
              <SwiperSlide key={blog.id} className="!h-auto">
                <div className="bg-white rounded-2xl shadow overflow-hidden h-full min-w-full">
                  {(blog.thumbnail || blog.image) && (
                    <img
                      src={blog.thumbnail || blog.image}
                      alt={blog.title}
                      className="w-full h-80 object-cover"
                    />
                  )}
                  <div className="p-5 flex flex-col h-full">
                    <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2 group-hover:text-[#2563eb] transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-gray-500 text-xs mb-3 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                      {formatDate(blog.createdAt || blog.date)}
                    </p>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3 leading-relaxed">
                      {blog.description || blog.excerpt}
                    </p>

                    <Link
                      to={`/blog/${blog.slug || blog.id}`}
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className="text-sm font-medium text-[#2563eb] hover:text-[#1d4ed8] flex items-center gap-1"
                    >
                      Read more →
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* 🌟 DESKTOP GRID */}
        <div className="hidden md:grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-2xl shadow hover:shadow-md transition-all overflow-hidden"
            >
              {(blog.thumbnail || blog.image) && (
                <img
                  src={blog.thumbnail || blog.image}
                  alt={blog.title}
                  className="w-full h-58 object-contain"
                />
              )}
              <div className="p-5 flex flex-col h-full">
                <h3 className="font-bold text-gray-900 text-lg mb-2 line-clamp-2 group-hover:text-[#2563eb] transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-500 text-xs mb-3 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                  {formatDate(blog.createdAt || blog.date)}
                </p>
                <p className="text-gray-600 text-sm line-clamp-2 mb-3 leading-relaxed">
                  {blog.description || blog.excerpt}
                </p>
                <Link
                  to={`/blog/${blog.slug || blog.id}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="text-sm font-medium text-[#2563eb] hover:text-[#1d4ed8] flex items-center gap-1"
                >
                  Read more →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
