import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { collection, getDocs, deleteDoc, doc, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/config";
import { Edit, Trash2, Search, Filter, Eye, Calendar, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";

const PreviewBlog = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedTag, setSelectedTag] = useState("All");
  const [allTags, setAllTags] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setBlogs(data);
        setFilteredBlogs(data);

        // Extract all unique tags
        const tags = new Set();
        data.forEach(blog => {
          if (blog.tags && Array.isArray(blog.tags)) {
            blog.tags.forEach(tag => tags.add(tag));
          }
        });
        setAllTags(Array.from(tags));
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
    fetchBlogs();
  }, []);

  useEffect(() => {
    let result = blogs;

    // Filter by Search Term
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(
        (blog) =>
          blog.title?.toLowerCase().includes(lowerTerm) ||
          blog.description?.toLowerCase().includes(lowerTerm)
      );
    }

    // Filter by Status
    if (statusFilter !== "All") {
      result = result.filter((blog) => blog.status === statusFilter.toLowerCase());
    }

    // Filter by Tag
    if (selectedTag !== "All") {
      result = result.filter((blog) => blog.tags && blog.tags.includes(selectedTag));
    }

    setFilteredBlogs(result);
  }, [searchTerm, statusFilter, selectedTag, blogs]);

  const formatDate = (dateInput) => {
    if (!dateInput) return "";
    const date = dateInput.seconds ? new Date(dateInput.seconds * 1000) : new Date(dateInput);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      try {
        await deleteDoc(doc(db, "blogs", id));
        setBlogs(blogs.filter((b) => b.id !== id));
      } catch (error) {
        console.error("Error deleting blog:", error);
        alert("Failed to delete blog.");
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "published": return "bg-green-100 text-green-800 hover:bg-green-200";
      case "draft": return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200";
      default: return "bg-gray-100 text-gray-800 hover:bg-gray-200";
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6 lg:p-8 ml-0 md:ml-0 transition-all duration-300">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Published Blogs</h1>
            <p className="text-muted-foreground mt-1">Manage your blog posts, edit content, and track status.</p>
          </div>
          <Button onClick={() => navigate("/add-blog")} className="bg-[#EC3338] hover:bg-[#d12b2f] text-white">
            + Create New Blog
          </Button>
        </div>

        {/* Filters Section */}
        <Card className="mb-8 card-elevated">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search blogs by title or content..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                <select
                  className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border-gray-200 focus:ring-[#EC3338] outline-none"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>

                <select
                  className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border-gray-200 focus:ring-[#EC3338] outline-none"
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                >
                  <option value="All">All Tags</option>
                  {allTags.map(tag => (
                    <option key={tag} value={tag}>{tag}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map((blog) => (
              <Card key={blog.id} className="card-elevated group hover:shadow-lg transition-all duration-300 border-gray-100 overflow-hidden flex flex-col h-full">
                <div className="relative h-48 overflow-hidden">
                  {blog.thumbnail || blog.image ? (
                    <img
                      src={blog.thumbnail || blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <Badge className={`${getStatusColor(blog.status)} border-0 shadow-sm`}>
                      {blog.status ? blog.status.charAt(0).toUpperCase() + blog.status.slice(1) : "Draft"}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(blog.createdAt || blog.date)}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><User className="h-3 w-3" /> {blog.author || "Admin"}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#EC3338] transition-colors">
                    {blog.title}
                  </h3>

                  <div
                    className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1"
                    dangerouslySetInnerHTML={{ __html: blog.description || blog.content }}
                  />

                  {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {blog.tags.slice(0, 3).map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs font-normal">
                          {tag}
                        </Badge>
                      ))}
                      {blog.tags.length > 3 && (
                        <span className="text-xs text-gray-400">+{blog.tags.length - 3} more</span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/blog/${blog.slug || blog.id}`)}
                      className="text-gray-500 hover:text-[#EC3338]"
                    >
                      <Eye className="h-4 w-4 mr-1" /> View
                    </Button>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/edit-blog/${blog.id}`)}
                        className="h-8 px-3 border-gray-200 hover:border-[#EC3338] hover:text-[#EC3338]"
                      >
                        <Edit className="h-3.5 w-3.5 mr-1" /> Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(blog.id)}
                        className="h-8 px-3 text-gray-400 hover:text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
              <div className="mx-auto h-12 w-12 text-gray-300 mb-3">
                <Search className="h-full w-full" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">No blogs found</h3>
              <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
              <Button
                variant="link"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("All");
                  setSelectedTag("All");
                }}
                className="mt-2 text-[#EC3338]"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PreviewBlog;
