
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  School,
  Presentation,
  CalendarDays,
  Users,
  MapPin,
  Clock,
  Eye,
  Pencil,
  X,
} from "lucide-react";

export default function SchoolActivities() {
  const [activities, setActivities] = useState([
    {
      id: 1,
      title: "Career Guidance Session",
      institution: "Delhi Public School",
      type: "School Visit",
      date: "2026-12-22",
      location: "Shillong",
      participants: 120,
      status: "Scheduled",
      description: "Career guidance and admission awareness session.",
    },
    {
      id: 2,
      title: "Engineering Awareness Seminar",
      institution: "St. Edmund's School",
      type: "Institutional Seminar",
      date: "2026-12-15",
      location: "Shillong",
      participants: 85,
      status: "Completed",
      description: "Introduction to engineering courses and career opportunities.",
    },
    {
      id: 3,
      title: "School Admission Outreach",
      institution: "Pine Mount School",
      type: "School Visit",
      date: "2026-12-27",
      location: "Shillong",
      participants: 60,
      status: "Scheduled",
      description: "Student engagement and admission outreach.",
    },
  ]);

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    institution: "",
    type: "School Visit",
    date: "",
    location: "",
    participants: "",
    description: "",
  };

  const [form, setForm] = useState(emptyForm);

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "School Visits" &&
          activity.type === "School Visit") ||
        (activeTab === "Seminars" &&
          activity.type === "Institutional Seminar");

      const matchesSearch =
        activity.title.toLowerCase().includes(search.toLowerCase()) ||
        activity.institution.toLowerCase().includes(search.toLowerCase());

      return matchesTab && matchesSearch;
    });
  }, [activities, activeTab, search]);

  const completedCount = activities.filter(
    (a) => a.status === "Completed"
  ).length;

  const upcomingCount = activities.filter(
    (a) => a.status === "Scheduled"
  ).length;

  const studentsReached = activities
    .filter((a) => a.status === "Completed")
    .reduce((total, a) => total + Number(a.participants || 0), 0);

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (activity) => {
    setForm({
      ...activity,
      participants: String(activity.participants),
    });
    setEditingId(activity.id);
    setShowForm(true);
    setSelectedActivity(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setActivities((prev) =>
        prev.map((activity) =>
          activity.id === editingId
            ? {
                ...activity,
                ...form,
                participants: Number(form.participants),
              }
            : activity
        )
      );
    } else {
      setActivities((prev) => [
        {
          ...form,
          id: Date.now(),
          participants: Number(form.participants),
          status: "Scheduled",
        },
        ...prev,
      ]);
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            School Activities
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage school visits, institutional seminars and student engagement.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:-translate-y-0.5"
        >
          <Plus size={18} />
          Schedule Activity
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Activities",
            value: activities.length,
            icon: CalendarDays,
            color: "text-orange-600",
            bg: "bg-orange-50",
          },
          {
            title: "School Visits",
            value: activities.filter((a) => a.type === "School Visit").length,
            icon: School,
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            title: "Seminars",
            value: activities.filter(
              (a) => a.type === "Institutional Seminar"
            ).length,
            icon: Presentation,
            color: "text-purple-600",
            bg: "bg-purple-50",
          },
          {
            title: "Students Reached",
            value: studentsReached,
            icon: Users,
            color: "text-green-600",
            bg: "bg-green-50",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{item.title}</p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900">
                  {item.value}
                </h2>
              </div>
              <div className={`rounded-xl p-3 ${item.bg}`}>
                <item.icon size={22} className={item.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Activity List */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              Activity Records
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Track and manage your institutional activities.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search activities..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-orange-400"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 overflow-x-auto border-b border-gray-100 px-5">
          {["All", "School Visits", "Seminars"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap border-b-2 py-4 text-sm font-medium transition ${
                activeTab === tab
                  ? "border-orange-500 text-orange-600"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Activity</th>
                <th className="px-6 py-4 font-medium">Institution</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Participants</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredActivities.map((activity) => (
                <tr key={activity.id} className="hover:bg-gray-50/70">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {activity.type}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {activity.institution}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(
                      `${activity.date}T00:00:00`
                    ).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {activity.participants}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        activity.status === "Completed"
                          ? "bg-green-50 text-green-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedActivity(activity)}
                        title="View activity"
                        className="rounded-lg p-2 text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => openEditForm(activity)}
                        title="Edit activity"
                        className="rounded-lg p-2 text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                      >
                        <Pencil size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredActivities.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <CalendarDays
                      size={32}
                      className="mx-auto mb-3 text-gray-300"
                    />
                    <p className="font-medium text-gray-700">
                      No activities found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try another search or schedule a new activity.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-6 py-4 text-sm text-gray-500">
          Showing {filteredActivities.length} of {activities.length} activities
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="font-semibold text-gray-900">
                  {editingId ? "Edit Activity" : "Schedule New Activity"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Enter the institutional activity details.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Activity Title *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="Enter activity title"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Activity Type *
                  </label>
                  <select
                    required
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option>School Visit</option>
                    <option>Institutional Seminar</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    School / Institution *
                  </label>
                  <input
                    required
                    value={form.institution}
                    onChange={(e) =>
                      setForm({ ...form, institution: e.target.value })
                    }
                    placeholder="Institution name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Activity Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Location *
                  </label>
                  <input
                    required
                    value={form.location}
                    onChange={(e) =>
                      setForm({ ...form, location: e.target.value })
                    }
                    placeholder="Enter location"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Expected Participants *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={form.participants}
                    onChange={(e) =>
                      setForm({ ...form, participants: e.target.value })
                    }
                    placeholder="Number of students"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe the activity..."
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-6 py-2.5 text-sm font-semibold text-white"
                >
                  {editingId ? "Save Changes" : "Schedule Activity"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Activity Modal */}
      {selectedActivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <h2 className="font-semibold text-gray-900">
                Activity Details
              </h2>
              <button
                onClick={() => setSelectedActivity(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {selectedActivity.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedActivity.type}
                </p>
              </div>

              <div className="space-y-3 text-sm text-gray-600">
                <p className="flex items-center gap-2">
                  <School size={17} className="text-orange-500" />
                  {selectedActivity.institution}
                </p>
                <p className="flex items-center gap-2">
                  <CalendarDays size={17} className="text-orange-500" />
                  {selectedActivity.date}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={17} className="text-orange-500" />
                  {selectedActivity.location}
                </p>
                <p className="flex items-center gap-2">
                  <Users size={17} className="text-orange-500" />
                  {selectedActivity.participants} participants
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={17} className="text-orange-500" />
                  {selectedActivity.status}
                </p>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <p className="mb-1 text-xs font-semibold uppercase text-gray-500">
                  Description
                </p>
                <p className="text-sm text-gray-700">
                  {selectedActivity.description || "No description provided."}
                </p>
              </div>

              <button
                onClick={() => openEditForm(selectedActivity)}
                className="w-full rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] py-3 text-sm font-semibold text-white"
              >
                Edit Activity
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
