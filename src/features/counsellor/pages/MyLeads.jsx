
import { useState } from "react";
import { Search, Plus, Eye, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialLeads = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    course: "B.Tech CSE",
    source: "Website",
    status: "New",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "9876543211",
    course: "B.Tech AIML",
    source: "Google Ads",
    status: "Contacted",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@gmail.com",
    phone: "9876543212",
    course: "MBA",
    source: "School Visit",
    status: "Nurturing",
  },
  {
    id: 4,
    name: "Sneha Patel",
    email: "sneha@gmail.com",
    phone: "9876543213",
    course: "B.Tech CSE",
    source: "Referral",
    status: "Applied",
  },
  {
    id: 5,
    name: "Vikas Singh",
    email: "vikas@gmail.com",
    phone: "9876543214",
    course: "BBA",
    source: "Website",
    status: "New",
  },
];

const statusStyles = {
  New: "bg-blue-50 text-blue-600",
  Contacted: "bg-orange-50 text-orange-600",
  Nurturing: "bg-purple-50 text-purple-600",
  Applied: "bg-green-50 text-green-600",
};

function MyLeads() {
  const [leads] = useState(initialLeads);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const navigate = useNavigate();

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.email.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search);

    const matchesStatus =
      status === "All" || lead.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            My Leads
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track your assigned student leads.
          </p>
        </div>

        <button
         onClick={() => navigate("/counsellor/leads/add")}
          className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
          <Plus size={18} />
          Add Lead
        </button>
      </div>

      {/* Total Count */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <p className="text-sm text-gray-500">Total Leads</p>
        <h3 className="mt-2 text-3xl font-bold text-gray-900">
          {leads.length}
        </h3>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search name, email or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-sm outline-none"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500"
        >
          <option value="All">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Nurturing">Nurturing</option>
          <option value="Applied">Applied</option>
        </select>
      </div>

      {/* Leads Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <h3 className="font-semibold text-gray-900">
            Lead Records
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredLeads.length} of {leads.length} leads
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3">Student</th>
                <th className="px-5 py-3">Phone</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Source</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {lead.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {lead.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {lead.phone}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {lead.course}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {lead.source}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusStyles[lead.status]
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <button
                        title="View Lead"
                        className="text-gray-500 hover:text-orange-600"
                        onClick={() => navigate(`/counsellor/leads/${lead.id}`)}
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Edit Lead"
                        className="text-gray-500 hover:text-orange-600"
                        onClick={() => navigate(`/counsellor/leads/${lead.id}/edit`)}
                      >
                        <Pencil size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredLeads.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-10 text-center text-gray-500"
                  >
                    No leads found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MyLeads;
