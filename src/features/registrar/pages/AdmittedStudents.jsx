
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  CheckCircle2,
  IndianRupee,
  CalendarDays,
  Eye,
  Download,
  Filter,
  X,
  GraduationCap,
} from "lucide-react";

const initialStudents = [
  {
    id: "APP2026001",
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "+91 9876543210",
    program: "B.Tech Computer Science",
    year: "2026-27",
    amount: 50000,
    admissionDate: "2026-12-10",
    paymentStatus: "Paid",
  },
  {
    id: "APP2026002",
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "+91 9876543211",
    program: "BBA",
    year: "2026-27",
    amount: 35000,
    admissionDate: "2026-12-12",
    paymentStatus: "Paid",
  },
  {
    id: "APP2026003",
    name: "Rahul Das",
    email: "rahul@gmail.com",
    phone: "+91 9876543212",
    program: "B.Tech Computer Science",
    year: "2026-27",
    amount: 50000,
    admissionDate: "2026-12-15",
    paymentStatus: "Paid",
  },
  {
    id: "APP2026004",
    name: "Sneha Patil",
    email: "sneha@gmail.com",
    phone: "+91 9876543213",
    program: "MBA",
    year: "2026-27",
    amount: 40000,
    admissionDate: "2026-12-18",
    paymentStatus: "Paid",
  },
];

export default function AdmittedStudents() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedProgram, setSelectedProgram] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query);

      const matchesYear =
        selectedYear === "All" || student.year === selectedYear;

      const matchesProgram =
        selectedProgram === "All" ||
        student.program === selectedProgram;

      return matchesSearch && matchesYear && matchesProgram;
    });
  }, [students, search, selectedYear, selectedProgram]);

  const totalAmount = students.reduce(
    (sum, student) => sum + student.amount,
    0
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Admitted Students
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage students whose admission fees have been received.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          <Download size={17} />
          Export / Print
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Admitted Students</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-800">
                {students.length}
              </h2>
            </div>
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
              <Users size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400">
            Students admitted after fee confirmation
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Payment Confirmed</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-800">
                {students.filter((s) => s.paymentStatus === "Paid").length}
              </h2>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400">
            Admission payments successfully received
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Fees Received</p>
              <h2 className="mt-2 text-2xl font-bold text-gray-800">
                {formatCurrency(totalAmount)}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <IndianRupee size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400">
            Total admission fee amount in this list
          </p>
        </div>
      </div>

      {/* Student Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5">
          <div>
            <h2 className="font-semibold text-gray-800">
              Admitted Students Directory
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredStudents.length} students found
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {/* Search */}
            <div className="relative md:col-span-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search name, ID or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* Academic Year */}
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-orange-400"
            >
              <option value="All">All Academic Years</option>
              <option value="2026-27">2026-27</option>
              <option value="2025-26">2025-26</option>
            </select>

            {/* Program */}
            <select
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-orange-400"
            >
              <option value="All">All Programs</option>
              {[...new Set(students.map((s) => s.program))].map(
                (program) => (
                  <option key={program} value={program}>
                    {program}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Application ID</th>
                <th className="px-5 py-4 font-semibold">Program</th>
                <th className="px-5 py-4 font-semibold">Academic Year</th>
                <th className="px-5 py-4 font-semibold">Admission Fee</th>
                <th className="px-5 py-4 font-semibold">Admission Date</th>
                <th className="px-5 py-4 font-semibold">Payment</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="transition hover:bg-orange-50/30"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {student.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {student.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-600">
                    {student.id}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {student.program}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {student.year}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                    {formatCurrency(student.amount)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDate(student.admissionDate)}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      <CheckCircle2 size={13} />
                      {student.paymentStatus}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => setSelectedStudent(student)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 px-3 py-2 text-xs font-semibold text-orange-600 transition hover:bg-orange-50"
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <Users className="mx-auto mb-3 text-gray-300" size={35} />
                    <p className="font-medium text-gray-600">
                      No admitted students found
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between bg-gradient-to-r from-[#FF851B] to-[#FF5A00] p-5 text-white">
              <div>
                <h2 className="text-lg font-semibold">Student Details</h2>
                <p className="mt-1 text-xs text-orange-50">
                  {selectedStudent.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg p-2 transition hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                <div className="rounded-full bg-orange-50 p-3 text-orange-600">
                  <GraduationCap size={25} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {selectedStudent.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {selectedStudent.program}
                  </p>
                </div>
              </div>

              {[
                ["Email", selectedStudent.email],
                ["Phone", selectedStudent.phone],
                ["Application ID", selectedStudent.id],
                ["Academic Year", selectedStudent.year],
                ["Admission Date", formatDate(selectedStudent.admissionDate)],
                ["Admission Fee", formatCurrency(selectedStudent.amount)],
                ["Payment Status", selectedStudent.paymentStatus],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col justify-between gap-1 sm:flex-row"
                >
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className="text-sm font-medium text-gray-800 sm:text-right">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end border-t border-gray-100 p-4">
              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
