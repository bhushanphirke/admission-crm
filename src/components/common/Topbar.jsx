
import { Search, Bell, UserCircle } from "lucide-react";

function Topbar({ title = "Dashboard" }) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-6">
      {/* Page Title */}
      <div>
        <h1 className="text-xl font-bold text-gray-900">
          {title}
        </h1>
        <p className="text-xs text-gray-500">
          MIT University Shillong CRM
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 md:flex">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-44 bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-gray-500 hover:bg-orange-50 hover:text-orange-600">
          <Bell size={21} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-2 border-l border-gray-200 pl-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-600">
            <UserCircle size={23} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Demo User
            </p>
            <p className="text-xs text-gray-500">
              CRM User
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
