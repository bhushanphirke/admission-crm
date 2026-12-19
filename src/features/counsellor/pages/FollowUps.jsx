
import { useState } from "react";
import {
  Search,
  Phone,
  Mail,
  CalendarDays,
  CheckCircle,
  Clock,
} from "lucide-react";

const initialFollowUps = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "9876543210",
    course: "B.Tech Computer Science",
    type: "Call",
    date: "2026-12-15",
    time: "10:30 AM",
    status: "Pending",
    remarks: "Discuss admission fees and eligibility.",
  },
  {
    id: 2,
    name: "Priya Verma",
    phone: "9876543211",
    course: "B.Tech AI & ML",
    type: "Email",
    date: "2026-12-15",
    time: "12:00 PM",
    status: "Completed",
    remarks: "Sent course brochure.",
  },
  {
    id: 3,
    name: "Amit Kumar",
    phone: "9876543212",
    course: "MBA",
    type: "Meeting",
    date: "2026-12-16",
    time: "11:00 AM",
    status: "Pending",
    remarks: "Campus visit discussion.",
  },
  {
    id: 4,
    name: "Sneha Patel",
    phone: "9876543213",
    course: "B.Tech IT",
    type: "Call",
    date: "2026-12-14",
    time: "03:00 PM",
    status: "Overdue",
    remarks: "Confirm application status.",
  },
  {
    id: 5,
    name: "Vikas Singh",
    phone: "9876543214",
    course: "BBA",
    type: "Email",
    date: "2026-12-17",
    time: "02:00 PM",
    status: "Pending",
    remarks: "Share scholarship information.",
  },
];

const statusStyles = {
  Pending: "bg-yellow-50 text-yellow-700",
  Completed: "bg-green-50 text-green-700",
  Overdue: "bg-red-50 text-red-600",
};

function FollowUps() {
  const [followUps, setFollowUps] = useState(initialFollowUps);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredFollowUps = followUps.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.phone.includes(search) ||
      item.course.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || item.status === status;

    return matchesSearch && matchesStatus;
  });

  const markCompleted = (id) => {
    setFollowUps((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "Completed" }
          : item
      )
    );
  };

  const pendingCount = followUps.filter(
    (item) => item.status === "Pending"
  ).length;

  const completedCount = followUps.filter(
    (item) => item.status === "Completed"
  ).length;

  const overdueCount = followUps.filter(
    (item) => item.status === "Overdue"
  ).length;

  const getTypeIcon = (type) => {
    if (type === "Call") return <Phone size={17} />;
    if (type === "Email") return <Mail size={17} />;
    return <CalendarDays size={17} />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Follow-ups
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage and track your scheduled student follow-ups.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {pendingCount}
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
              <p className="text-sm text-gray-500">Completed</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {completedCount}
              </h3>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Overdue</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {overdueCount}
              </h3>
            </div>
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <CalendarDays size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Follow-up Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">
              Scheduled Follow-ups
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              View and update your follow-up activities.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
              <Search size={17} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-sm outline-none sm:w-48"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Follow-up Type</th>
                <th className="px-5 py-4 font-semibold">Date & Time</th>
                <th className="px-5 py-4 font-semibold">Remarks</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredFollowUps.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {item.phone}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {item.course}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-orange-500">
                        {getTypeIcon(item.type)}
                      </span>
                      {item.type}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-700">{item.date}</p>
                    <p className="mt-1 text-xs text-gray-500">{item.time}</p>
                  </td>

                  <td className="max-w-56 px-5 py-4 text-sm text-gray-600">
                    {item.remarks}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    {item.status !== "Completed" && (
                      <button
                        onClick={() => markCompleted(item.id)}
                        className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-600 transition hover:bg-orange-100"
                      >
                        Mark Completed
                      </button>
                    )}
                  </td>
                </tr>
              ))}

              {filteredFollowUps.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    No follow-ups found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredFollowUps.length} of {followUps.length} follow-ups
        </div>
      </div>
    </div>
  );
}

export default FollowUps;
