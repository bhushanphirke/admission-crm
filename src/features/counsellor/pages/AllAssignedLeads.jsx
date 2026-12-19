
import { useState } from "react";
import { Search, Eye, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialLeads = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    course: "B.Tech Computer Science",
    counsellor: "Amit Verma",
    status: "New",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "9876543211",
    course: "B.Tech AI & ML",
    counsellor: "Neha Sharma",
    status: "Contacted",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@gmail.com",
    phone: "9876543212",
    course: "MBA",
    counsellor: "Amit Verma",
    status: "Nurturing",
  },
  {
    id: 4,
    name: "Sneha Patel",
    email: "sneha@gmail.com",
    phone: "9876543213",
    course: "B.Tech IT",
    counsellor: "Rohit Singh",
    status: "Applied",
  },
  {
    id: 5,
    name: "Vikas Singh",
    email: "vikas@gmail.com",
    phone: "9876543214",
    course: "BBA",
    counsellor: "Neha Sharma",
    status: "New",
  },
];

const statusStyles = {
  New: "bg-blue-50 text-blue-600",
  Contacted: "bg-purple-50 text-purple-600",
  Nurturing: "bg-yellow-50 text-yellow-700",
  Applied: "bg-green-50 text-green-600",
};

function AllAssignedLeads() {
  const [leads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const navigate = useNavigate();

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      lead.counsellor.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = status === "All" || lead.status === status;

    return matchesSearch && matchesStatus;
  });

  const counsellorCount = new Set(
    leads.map((lead) => lead.counsellor)
  ).size;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          All Assigned Leads
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          View leads assigned across the counselling team.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Assigned Leads</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {leads.length}
              </h3>
            </div>
            <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
              <Users size={23} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Counsellors</p>
              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {counsellorCount}
              </h3>
            </div>
            <div className="rounded-xl bg-orange-50 p-3 text-orange-500">
              <Users size={23} />
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Assigned Leads</h3>
            <p className="mt-1 text-sm text-gray-500">
              Search leads or filter by their current status.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
              <Search size={17} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search leads or counsellor..."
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
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Nurturing">Nurturing</option>
              <option value="Applied">Applied</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Lead</th>
                <th className="px-5 py-4 font-semibold">Phone</th>
                <th className="px-5 py-4 font-semibold">Course</th>
                <th className="px-5 py-4 font-semibold">Assigned Counsellor</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {lead.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {lead.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {lead.phone}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {lead.course}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-700">
                    {lead.counsellor}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyles[lead.status]
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() =>
                        navigate(`/counsellor/leads/${lead.id}`)
                      }
                      className="rounded-lg p-2 text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                      title="View lead"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-10 text-center text-sm text-gray-500"
                  >
                    No leads found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredLeads.length} of {leads.length} leads
        </div>
      </div>
    </div>
  );
}

export default AllAssignedLeads;
