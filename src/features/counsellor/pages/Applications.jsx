
import { useState } from "react";
import { Search, Eye, FileText, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialApplications = [
  {
    id: "APP2026001",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    course: "B.Tech Computer Science",
    date: "2026-12-10",
    status: "Submitted",
  },
  {
    id: "APP2026002",
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "9876543211",
    course: "B.Tech AI & ML",
    date: "2026-12-11",
    status: "Under Review",
  },
  {
    id: "APP2026003",
    name: "Amit Kumar",
    email: "amit@gmail.com",
    phone: "9876543212",
    course: "MBA",
    date: "2026-12-12",
    status: "Approved",
  },
  {
    id: "APP2026004",
    name: "Sneha Patel",
    email: "sneha@gmail.com",
    phone: "9876543213",
    course: "B.Tech IT",
    date: "2026-12-13",
    status: "Rejected",
  },
  {
    id: "APP2026005",
    name: "Vikas Singh",
    email: "vikas@gmail.com",
    phone: "9876543214",
    course: "BBA",
    date: "2026-12-14",
    status: "Submitted",
  },
];

const statusStyles = {
  Submitted: "bg-blue-50 text-blue-600",
  "Under Review": "bg-yellow-50 text-yellow-700",
  Approved: "bg-green-50 text-green-700",
  Rejected: "bg-red-50 text-red-600",
};

function Applications() {
  const [applications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const navigate = useNavigate();

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(search.toLowerCase()) ||
      app.id.toLowerCase().includes(search.toLowerCase()) ||
      app.course.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = status === "All" || app.status === status;

    return matchesSearch && matchesStatus;
  });

  const submittedCount = applications.filter(
    (app) => app.status === "Submitted"
  ).length;

  const reviewCount = applications.filter(
    (app) => app.status === "Under Review"
  ).length;

  const approvedCount = applications.filter(
    (app) => app.status === "Approved"
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Applications
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Track and manage student admission applications.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Applications</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {applications.length}
              </h3>
            </div>
            <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
              <FileText size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Submitted</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {submittedCount}
              </h3>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <FileText size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Under Review</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {reviewCount}
              </h3>
            </div>
            <div className="rounded-xl bg-yellow-50 p-3 text-yellow-600">
              <Clock size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Approved</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {approvedCount}
              </h3>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">
              All Applications
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Search and review student applications.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
              <Search size={17} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search applications..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-sm outline-none sm:w-52"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Application ID</th>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Course</th>
                <th className="px-5 py-4 font-semibold">Applied Date</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredApplications.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 text-sm font-semibold text-orange-600">
                    {app.id}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {app.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {app.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {app.course}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {app.date}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[app.status]}`}
                    >
                      {app.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() =>
                        navigate(`/counsellor/applications/${app.id}`)
                      }
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-orange-50 hover:text-orange-600"
                      title="View application"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredApplications.length} of {applications.length} applications
        </div>
      </div>
    </div>
  );
}

export default Applications;
