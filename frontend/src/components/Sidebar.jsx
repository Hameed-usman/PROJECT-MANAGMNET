import React from "react";
import { NavLink, Link } from "react-router-dom";

import { 
  FaTachometerAlt, // Dashboard icon
  FaUserPlus,      // Add Customers icon
  FaClipboardList, // View Projects icon
} from "react-icons/fa";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: <FaTachometerAlt className="h-5 w-5" /> },
  { name: "Add-Customers", path: "/customers", icon: <FaUserPlus className="h-5 w-5" /> },
  { name: "View-Projects", path: "/projects", icon: <FaClipboardList className="h-5 w-5" /> },
];

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white shadow-lg h-screen fixed flex flex-col z-20">
      <div className="flex items-center justify-center h-20 border-b">
        <Link to="/" className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-blue-600 tracking-wide">TaskManager</span>

        </Link>
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-100 text-blue-700 font-semibold"
                      : "text-gray-700 hover:bg-blue-50"
                  }`
                }
                end={item.path === "/"}
              >
                {item.icon}
                <span className="ml-3">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {/* <div className="mt-auto p-4 text-xs text-gray-400 text-center">
        &copy; {new Date().getFullYear()} TaskManager
      </div> */}
    </aside>
  );
};

export default Sidebar;
