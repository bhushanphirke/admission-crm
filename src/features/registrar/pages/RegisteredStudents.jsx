
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  GraduationCap,
  CalendarDays,
  Eye,
  Download,
  X,
  LockKeyhole,
  CheckCircle2,
  Filter,
  Printer,
  Mail,
  Phone,
  Hash,
} from "lucide-react";

const initialStudents = [
  {
    id: 1,
    name: "Aarav Sharma",
    rollNumber: "MIT2026BCS0001",
    applicationId: "APP2026BCS001",
    email: "aarav.sharma@example.com",
    phone: "+91 9876543210",
    program: "B.Tech Computer Science",
    academicYear: "2026-27",
    enrollmentDate: "2026-12-10",
    category: "General",
    paymentStatus: "Verified",
    documentStatus: "Verified",
  },
  {
    id: 2,
    name: "Priya Verma",
    rollNumber: "MIT2026BCS0002",
    applicationId: "APP2026BCS002",
    email: "priya.verma@example.com",
    phone: "+91 9876543211",
    program: "B.Tech Computer Science",
    academicYear: "2026-27",
    enrollmentDate: "2026-12-11",
    category: "OBC",
    paymentStatus: "Verified",
    documentStatus: "Verified",
  },
  {
    id: 3,
    name: "Rohan Gupta",
    rollNumber: "MIT2026BAI0001",
    applicationId: "APP2026BAI001",
    email: "rohan.gupta@example.com",
    phone: "+91 9876543212",
    program: "B.Tech Artificial Intelligence",
    academicYear: "2026-27",
    enrollmentDate: "2026-12-12",
    category: "General",
    paymentStatus: "Verified",
    documentStatus: "Verified",
  },
  {
    id: 4,
    name: "Sneha Patil",
    rollNumber: "MIT2026BIT0001",
    applicationId: "APP2026BIT001",
    email: "sneha.patil@example.com",
    phone: "+91 9876543213",
    program: "B.Tech Information Technology",
    academicYear: "2026-27",
    enrollmentDate: "2026-12-13",
    category: "OBC",
    paymentStatus: "Verified",
    documentStatus: "Verified",
  },
  {
    id: 5,
    name: "Rahul Das",
    rollNumber: "MIT2026BME0001",
    applicationId: "APP2026BME001",
    email: "rahul.das@example.com",
    phone: "+91 9876543214",
    program: "B.Tech Mechanical Engineering",
    academicYear: "2026-27",
    enrollmentDate: "2026-12-15",
    category: "SC",
    paymentStatus: "Verified",
    documentStatus: "Verified",
  },
];

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function RegisteredStudents() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [programFilter, setProgramFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const programs = [...new Set(students.map((s) => s.program))];
  const years = [...new Set(students.map((s) => s.academicYear))];

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query) ||
        student.applicationId.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query);

      const matchesProgram =
        programFilter === "All" || student.program === programFilter;

      const matchesYear =
        yearFilter === "All" || student.academicYear === yearFilter;

      return matchesSearch && matchesProgram && matchesYear;
    });
  }, [students, search, programFilter, yearFilter]);

  const handleExport = () => {
    const headers = [
      "Student Name",
      "Roll Number",
      "Application ID",
      "Email",
      "Phone",
      "Program",
      "Academic Year",
      "Enrollment Date",
    ];

    const rows = filteredStudents.map((s) => [
      s.name,
      s.rollNumber,
      s.applicationId,
      s.email,
      s.phone,
      s.program,
      s.academicYear,
      s.enrollmentDate,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "registered-students.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const stats = [
    {
      label: "Total Registered",
      value: students.length,
      icon: Users,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Degree Programs",
      value: programs.length,
      icon: GraduationCap,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Academic Years",
      value: years.length,
      icon: CalendarDays,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Records Locked",
      value: students.length,
      icon: LockKeyhole,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <span>Registrar</span>
              <span>/</span>
              <span className="font-medium text-orange-600">
                Registered Students
              </span>
            </div>

            <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Registered Students
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View and manage the institution's finalized student records.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              <Printer size={17} />
              Print
            </button>

            <button
              onClick={handleExport}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-90"
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <h2 className="mt-2 text-2xl font-bold text-slate-800">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Directory */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Student Directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                All finalized and registered students.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, roll no..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-orange-400 sm:w-64"
                />
              </div>

              <select
                value={programFilter}
                onChange={(e) => setProgramFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400"
              >
                <option value="All">All Programs</option>
                {programs.map((program) => (
                  <option key={program} value={program}>
                    {program}
                  </option>
                ))}
              </select>

              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-orange-400"
              >
                <option value="All">All Years</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Student</th>
                  <th className="px-5 py-4 font-semibold">Roll Number</th>
                  <th className="px-5 py-4 font-semibold">Program</th>
                  <th className="px-5 py-4 font-semibold">Academic Year</th>
                  <th className="px-5 py-4 font-semibold">Enrollment Date</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-center font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-orange-50/30">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {student.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {student.applicationId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-orange-50 px-2.5 py-1.5 text-xs font-semibold text-orange-700">
                        {student.rollNumber}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {student.program}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {student.academicYear}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {formatDate(student.enrollmentDate)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                        <CheckCircle2 size={13} />
                        Registered
                      </span>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => setSelectedStudent(student)}
                        className="rounded-lg p-2 text-orange-600 hover:bg-orange-50"
                        title="View student"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-5 py-12 text-center text-sm text-slate-500"
                    >
                      No registered students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
            Showing {filteredStudents.length} of {students.length} registered students
          </div>
        </div>
      </div>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Student Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Finalized registration information
                </p>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              <div className="flex flex-col gap-4 rounded-xl bg-orange-50 p-4 sm:flex-row sm:items-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-orange-600">
                  <GraduationCap size={28} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-800">
                    {selectedStudent.name}
                  </h3>
                  <p className="text-sm text-slate-600">
                    {selectedStudent.program}
                  </p>
                </div>

                <span className="flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
                  <CheckCircle2 size={14} />
                  Registered
                </span>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-slate-800">
                  Registration Information
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    ["Roll Number", selectedStudent.rollNumber],
                    ["Application ID", selectedStudent.applicationId],
                    ["Academic Year", selectedStudent.academicYear],
                    ["Enrollment Date", formatDate(selectedStudent.enrollmentDate)],
                    ["Category", selectedStudent.category],
                    ["Program", selectedStudent.program],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-slate-50 p-3">
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-slate-800">
                  Contact Information
                </h3>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Mail size={17} className="text-orange-500" />
                    {selectedStudent.email}
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Phone size={17} className="text-orange-500" />
                    {selectedStudent.phone}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-semibold text-slate-800">
                  Verification Status
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    ["Payment", selectedStudent.paymentStatus],
                    ["Documents", selectedStudent.documentStatus],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between rounded-xl border border-green-100 p-3"
                    >
                      <span className="text-sm text-slate-600">{label}</span>
                      <span className="text-xs font-semibold text-green-700">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <LockKeyhole className="shrink-0 text-slate-500" size={20} />
                <div>
                  <p className="text-sm font-semibold text-slate-700">
                    Registration Record Locked
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    This record is read-only after enrollment finalization.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 p-5">
              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
              >
                Close
              </button>``
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
