import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "../firebase/config";
import { collection, getDoc, getDocs, doc, query, orderBy, where } from "firebase/firestore";
import SEO from "./SEO";

const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [allBlogs, setAllBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let blogData = null;

        // 1. Try fetching by slug
        const qSlug = query(collection(db, "blogs"), where("slug", "==", slug));
        const slugSnap = await getDocs(qSlug);

        if (!slugSnap.empty) {
          const doc = slugSnap.docs[0];
          blogData = { id: doc.id, ...doc.data() };
        } else {
          // 2. Fallback: Try fetching by ID (for old URLs)
          // Ensure slug is not empty and looks like an ID (optional check, but good for safety)
          if (slug) {
            const docRef = doc(db, "blogs", slug);
            try {
              const docSnap = await getDoc(docRef);
              if (docSnap.exists()) {
                blogData = { id: docSnap.id, ...docSnap.data() };
              }
            } catch (e) {
              // Ignore invalid ID errors
              console.log("Not a valid ID or document not found");
            }
          }
        }

        if (blogData) {
          setBlog(blogData);
        }

        const q = query(
          collection(db, "blogs"),
          where("status", "==", "published"),
          orderBy("createdAt", "desc")
        );
        const allSnap = await getDocs(q);
        const all = allSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setAllBlogs(all);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug]);

  const formatDate = (dateInput) => {
    if (!dateInput) return "";
    const date = dateInput.seconds ? new Date(dateInput.seconds * 1000) : new Date(dateInput);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!blog) return <div className="text-center py-20">Blog not found</div>;

  return (
    <div className="flex flex-col md:flex-row max-w-6xl mx-auto p-6 gap-8">
      <SEO
        title={blog.metaTitle || blog.title}
        description={blog.metaDescription || blog.description}
      />
      <div className="flex-1 bg-white rounded-xl shadow-md p-6">
        {blog.image && <img src={blog.image} alt={blog.altText || blog.title} className="w-full h-96 object-cover rounded-lg mb-6" />}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{blog.title}</h1>
        <p className="text-gray-500 text-sm mb-6">
          {formatDate(blog.createdAt || blog.date)}
        </p>

        {/* Render Rich Text Content */}
        <div
          className="text-gray-700 text-base leading-relaxed space-y-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-gray-900 [&>h3]:text-xl [&>h3]:font-semibold [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5 [&>a]:text-blue-600 [&>a]:underline [&>blockquote]:border-l-4 [&>blockquote]:border-gray-300 [&>blockquote]:pl-4 [&>blockquote]:italic"
          dangerouslySetInnerHTML={{ __html: blog.content || blog.description }}
        />
      </div>

      <aside className="w-full md:w-1/3 bg-white rounded-xl shadow-md p-6 h-fit sticky top-24">
        <h2 className="text-xl font-semibold text-[#EC3338] mb-4">Latest Blogs</h2>
        <div className="flex flex-col gap-4">
          {allBlogs.map((b) => (
            <Link
              key={b.id}
              to={`/blog/${b.slug || b.id}`}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${b.id === blog.id ? "bg-red-50 border border-red-100" : "hover:bg-gray-50"
                }`}
            >
              {b.image && <img src={b.image} alt={b.title} className="w-20 h-20 object-cover rounded-md flex-shrink-0" />}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">{b.title}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDate(b.createdAt || b.date)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
};

export default BlogDetails;
