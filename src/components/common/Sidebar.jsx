
import { NavLink } from "react-router-dom";
import { navigation } from "../../config/navigation";
import { GraduationCap, LogOut } from "lucide-react";

const roleTitles = {
  super_admin: "Super Admin",
  marketing_manager: "Marketing Manager",
  counsellor: "Counsellor",
  verification_officer: "Verification Officer",
  finance: "Finance Department",
  registrar: "Registrar",
  academic_dept: "Academic Department",
};

function Sidebar({ role = "counsellor" }) {
  const menuItems = navigation[role] || [];

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
      {/* Logo and Brand */}
      <div className="flex h-20 items-center gap-3 border-b border-gray-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
          <GraduationCap size={24} />
        </div>

        <div>
          <h1 className="text-lg font-bold text-gray-900">
            MIT University
          </h1>
          <p className="text-xs text-gray-500">
            Shillong CRM Portal
          </p>
        </div>
      </div>

      {/* Role */}
      <div className="px-5 py-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        <div className="rounded-lg bg-orange-50 px-3 py-2">
          <p className="text-sm font-semibold text-orange-600">
            {roleTitles[role] || "User"}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-orange-500 text-white shadow-sm"
                    : "text-gray-600 hover:bg-orange-50 hover:text-orange-600"
                }`
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="border-t border-gray-100 p-4">
        <button
          onClick={() => {
            localStorage.removeItem("demoUser");
            window.location.href = "/login";
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
