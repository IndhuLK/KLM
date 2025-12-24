import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import {
  Users,
  FileText,
  Search,
  TrendingUp,
  Calendar,
  ArrowUpRight,
  Sparkles
} from "lucide-react";
import { db } from "../firebase/config";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

const Dashboard = () => {
  const [stats, setStats] = useState({
    blogs: 0,
    enquiries: 0
  });
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const blogsRef = collection(db, "blogs");
        const q = query(blogsRef, orderBy("createdAt", "desc"));
        const blogsSnapshot = await getDocs(q);

        const blogsList = blogsSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          date: doc.data().date || new Date().toLocaleDateString()
        }));

        setBlogs(blogsList);
        setFilteredBlogs(blogsList);

        const enquiriesRef = collection(db, "bulkbridge_leads");
        const enquiriesSnapshot = await getDocs(enquiriesRef);

        setStats({
          blogs: blogsSnapshot.size,
          enquiries: enquiriesSnapshot.size
        });

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const results = blogs.filter(blog =>
      blog.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredBlogs(results);
  }, [searchTerm, blogs]);

  const StatCard = ({ title, value, icon: Icon, color, trend, delay }) => (
    <div
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
      style={{ animationDelay: delay }}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 mt-2">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${color} bg-opacity-10 shadow-sm`}>
          <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')} text-white`} />
        </div>
      </div>

    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar />

      <main className="flex-1 relative overflow-hidden">
        {/* 🎨 Decorative Background Blob */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-r from-gray-900 to-gray-800 z-0">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#EC3338] rounded-full blur-3xl opacity-20"></div>
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="relative z-10 px-4 md:px-8 py-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 text-white">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
                Dashboard <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
              </h1>
              <p className="text-gray-300 mt-2 text-lg">Welcome back, Admin! Here's what's happening today.</p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 self-start md:self-auto">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-white">Live Updates</span>
            </div>
          </div>

          {/* Stats Grid - Overlapping Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <StatCard
              title="Published Blogs"
              value={stats.blogs}
              icon={FileText}
              color="bg-orange-500"
              trend="+4 new"
              delay="0ms"
            />
            <StatCard
              title="Total Enquiries"
              value={stats.enquiries}
              icon={Users}
              color="bg-[#EC3338]"
              trend="+8.2%"
              delay="100ms"
            />
          </div>

          {/* Recent Blogs Section */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gray-50/30">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Recent Blog Posts</h2>
                <p className="text-sm text-gray-500 mt-1">Manage your latest content</p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-72 group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-[#EC3338] transition-colors" />
                <input
                  type="text"
                  placeholder="Search posts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#EC3338]/20 focus:border-[#EC3338] transition-all shadow-sm"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Post Details</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr>
                      <td colSpan="4" className="px-6 py-12 text-center text-gray-500">
                        <div className="animate-pulse flex flex-col items-center">
                          <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                          <div className="h-3 w-24 bg-gray-200 rounded"></div>
                        </div>
                      </td>
                    </tr>
                  ) : filteredBlogs.length > 0 ? (
                    filteredBlogs.map((blog) => (
                      <tr key={blog.id} className="hover:bg-gray-50/80 transition-colors group cursor-pointer">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-xl bg-gray-100 overflow-hidden shrink-0 border border-gray-200 shadow-sm group-hover:shadow-md transition-all">
                              {blog.image ? (
                                <img src={blog.image} alt="" className="h-full w-full object-cover" />
                              ) : (
                                <div className="h-full w-full flex items-center justify-center bg-gray-50">
                                  <FileText className="w-6 h-6 text-gray-300" />
                                </div>
                              )}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 line-clamp-1 group-hover:text-[#EC3338] transition-colors">{blog.title}</p>
                              <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{blog.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            {blog.date}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                            Published
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 text-gray-400 hover:text-[#EC3338] hover:bg-red-50 rounded-lg transition-all transform hover:scale-110">
                            <ArrowUpRight className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center justify-center text-gray-500">
                          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                            <Search className="w-8 h-8 text-gray-400" />
                          </div>
                          <p className="font-bold text-gray-900 text-lg">No posts found</p>
                          <p className="text-sm text-gray-500 mt-1">We couldn't find any posts matching "{searchTerm}"</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
              <p className="text-sm text-gray-500 font-medium">
                Showing <span className="font-bold text-gray-900">{filteredBlogs.length}</span> posts
              </p>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs font-medium text-gray-500 hover:text-gray-900 disabled:opacity-50">Previous</button>
                <button className="px-3 py-1 text-xs font-medium text-gray-500 hover:text-gray-900 disabled:opacity-50">Next</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
