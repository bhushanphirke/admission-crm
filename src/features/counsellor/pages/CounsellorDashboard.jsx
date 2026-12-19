
import {
  Users,
  UserPlus,
  Phone,
  CalendarCheck,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const stats = [
  {
    title: "Total Leads",
    value: "248",
    change: "+12% this month",
    icon: Users,
  },
  {
    title: "New Leads",
    value: "36",
    change: "+8% this month",
    icon: UserPlus,
  },
  {
    title: "Contacted",
    value: "124",
    change: "50% of total leads",
    icon: Phone,
  },
  {
    title: "Follow-ups Today",
    value: "08",
    change: "3 pending",
    icon: CalendarCheck,
  },
];

const leads = [
  {
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    course: "B.Tech CSE",
    status: "New",
  },
  {
    name: "Priya Verma",
    email: "priya@gmail.com",
    course: "B.Tech AIML",
    status: "Contacted",
  },
  {
    name: "Amit Kumar",
    email: "amit@gmail.com",
    course: "MBA",
    status: "Nurturing",
  },
  {
    name: "Sneha Patel",
    email: "sneha@gmail.com",
    course: "B.Tech CSE",
    status: "Applied",
  },
];

const chartData = [
  { month: "Jul", leads: 25 },
  { month: "Aug", leads: 38 },
  { month: "Sep", leads: 32 },
  { month: "Oct", leads: 50 },
  { month: "Nov", leads: 45 },
  { month: "Dec", leads: 65 },
];

function StatusBadge({ status }) {
  const styles = {
    New: "bg-blue-50 text-blue-600",
    Contacted: "bg-orange-50 text-orange-600",
    Nurturing: "bg-purple-50 text-purple-600",
    Applied: "bg-green-50 text-green-600",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${
        styles[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}

function CounsellorDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Welcome back!
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Here's what's happening with your leads today.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <div className="rounded-lg bg-orange-50 p-2 text-orange-500">
                  <Icon size={20} />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-gray-900">
                {stat.value}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Chart and Status */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-2">
          <h3 className="font-semibold text-gray-900">
            Lead Overview
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Monthly lead generation
          </p>

          <div className="mt-6 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="leads"
                  fill="#FF851B"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="font-semibold text-gray-900">
            Lead Summary
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Current pipeline
          </p>

          <div className="mt-6 space-y-5">
            {[
              { label: "New", count: 36, color: "bg-blue-500" },
              { label: "Contacted", count: 124, color: "bg-orange-500" },
              { label: "Nurturing", count: 58, color: "bg-purple-500" },
              { label: "Applied", count: 30, color: "bg-green-500" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.label}
                  </span>
                  <span className="font-semibold text-gray-800">
                    {item.count}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-gray-100">
                  <div
                    className={`h-2 rounded-full ${item.color}`}
                    style={{
                      width: `${(item.count / 248) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h3 className="font-semibold text-gray-900">
              Recent Leads
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Latest students added to your pipeline
            </p>
          </div>

          <button className="text-sm font-semibold text-orange-600 hover:text-orange-700">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3 font-medium">Student</th>
                <th className="px-5 py-3 font-medium">Course</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {leads.map((lead) => (
                <tr key={lead.email} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {lead.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {lead.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {lead.course}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={lead.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CounsellorDashboard;
