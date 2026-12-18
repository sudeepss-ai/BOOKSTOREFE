import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  LogOut
} from "lucide-react";

const AdminSidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard
    },
    {
      name: "Users",
      path: "/admin-users",
      icon: Users
    },
    {
      name: "Books",
      path: "/admin-books",
      icon: BookOpen
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="w-64 min-h-screen shrink-0 bg-white border-r border-gray-200 flex flex-col p-5 shadow-sm">

      {/* Logo */}
      <div className="mb-10 px-2">
        <h2 className="text-2xl font-bold text-gray-900">
          Book<span className="text-lime-600">Store</span>
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Admin Panel
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">

        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 px-4 mb-4">
          Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${
                  isActive
                    ? "bg-lime-100 text-lime-800 font-semibold"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </nav>

      {/* Logout */}
      <div className="border-t border-gray-200 pt-5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium">Log Out</span>
        </button>
      </div>

    </div>
  );
};

export default AdminSidebar;