import React, { useState } from "react";
import {
  Home,
  FilePlus2,
  Eye,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  User,
  FileText,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import logo from '/src/assets/logo1.jpeg';
import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState("Blog Management"); // Default open for easier access

  const menu = [
    { name: "Dashboard", icon: <Home className="w-5 h-5" />, path: "/dashboard" },
    {
      name: "Blog Management",
      icon: <FileText className="w-5 h-5" />,
      submenu: [
        { name: "Add Blog", path: "/add-blog" },
        { name: "Published Blogs", path: "/preview-blog" }
      ]
    },
    { name: "Form Entries", icon: <ChatBubbleLeftRightIcon className="w-5 h-5" />, path: "/form" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  const toggleSubmenu = (name) => {
    if (!isExpanded) setIsExpanded(true);
    setOpenSubmenu(openSubmenu === name ? null : name);
  };

  return (
    <>
      {/* 📱 Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-[100] flex justify-between items-center px-4 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-10 h-10 rounded-lg object-cover" />
          <span className="font-bold text-gray-800">Admin Panel</span>
        </div>
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 🟥 Sidebar Container */}
      <aside
        className={`
          fixed md:sticky top-0 h-screen
          bg-white border-r border-gray-100 shadow-xl md:shadow-none
          flex flex-col justify-between z-[100] transition-all duration-300 ease-in-out
          ${isExpanded ? "w-72" : "w-20"}
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
        `}
      >
        {/* Header Section */}
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${!isExpanded && "opacity-0 hidden"}`}>
            <img src={logo} alt="Logo" className="w-10 h-10 rounded-lg object-cover shadow-sm" />
            <div>
              <h1 className="font-bold text-gray-900 leading-tight">Admin Panel</h1>
              <p className="text-xs text-gray-500">Manage Content</p>
            </div>
          </div>

          {/* Desktop Toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-[#EC3338] border border-gray-200 transition-all absolute -right-4 top-8 shadow-sm"
          >
            {isExpanded ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 mt-6 space-y-2 overflow-y-auto">
          {menu.map((item) => (
            <div key={item.name}>
              {item.submenu ? (
                // Submenu Parent
                <div className="space-y-1">
                  <button
                    onClick={() => toggleSubmenu(item.name)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden
                      ${openSubmenu === item.name ? "bg-gray-50 text-gray-900" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`flex-shrink-0 transition-transform duration-200 ${!isExpanded && "mx-auto"}`}>
                        {item.icon}
                      </span>
                      <span className={`font-medium whitespace-nowrap transition-all duration-300 ${isExpanded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 absolute"}`}>
                        {item.name}
                      </span>
                    </div>
                    {isExpanded && (
                      <span className="text-gray-400">
                        {openSubmenu === item.name ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    )}
                  </button>

                  {/* Submenu Items */}
                  <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === item.name && isExpanded ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="pl-12 pr-2 space-y-1 py-1">
                      {item.submenu.map((subItem) => (
                        <NavLink
                          key={subItem.name}
                          to={subItem.path}
                          onClick={() => setIsMobileOpen(false)}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm font-medium rounded-lg transition-colors
                            ${isActive
                              ? "bg-[#EC3338]/10 text-[#EC3338]"
                              : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                            }`
                          }
                        >
                          {subItem.name}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                // Regular Menu Item
                <NavLink
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden
                    ${isActive
                      ? "bg-[#EC3338] text-white shadow-md shadow-red-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`
                  }
                >
                  <span className={`flex-shrink-0 transition-transform duration-200 ${!isExpanded && "mx-auto"}`}>
                    {item.icon}
                  </span>

                  <span className={`font-medium whitespace-nowrap transition-all duration-300 ${isExpanded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 absolute"}`}>
                    {item.name}
                  </span>

                  {/* Tooltip for collapsed state */}
                  {!isExpanded && (
                    <div className="absolute left-full ml-4 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                      {item.name}
                    </div>
                  )}
                </NavLink>
              )}
            </div>
          ))}
        </nav>

        {/* Footer / User Profile */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/50">
          <div className={`flex items-center gap-3 ${!isExpanded ? "justify-center" : ""}`}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-200 to-gray-100 flex items-center justify-center text-gray-500 shrink-0">
              <User className="w-5 h-5" />
            </div>

            {isExpanded && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">Administrator</p>
                <p className="text-xs text-gray-500 truncate">admin@klm.com</p>
              </div>
            )}

            <button
              onClick={handleLogout}
              className={`p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors ${!isExpanded && "hidden"}`}
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* 🩶 Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
