
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  CheckCircle2,
  Clock,
  Lock,
  Unlock,
  Eye,
  X,
  GraduationCap,
  ShieldCheck,
  FileCheck,
  Hash,
  CalendarDays,
} from "lucide-react";

const initialStudents = [
  {
    id: "APP2026001",
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "+91 9876543210",
    program: "B.Tech Computer Science",
    programCode: "BCS",
    academicYear: "2026",
    paymentStatus: "Verified",
    verificationStatus: "Verified",
    enrollmentStatus: "Pending",
    rollNumber: "",
    enrollmentDate: "",
  },
  {
    id: "APP2026002",
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "+91 9876543211",
    program: "BBA",
    programCode: "BBA",
    academicYear: "2026",
    paymentStatus: "Verified",
    verificationStatus: "Verified",
    enrollmentStatus: "Pending",
    rollNumber: "",
    enrollmentDate: "",
  },
  {
    id: "APP2026003",
    name: "Rahul Das",
    email: "rahul@gmail.com",
    phone: "+91 9876543212",
    program: "B.Tech Computer Science",
    programCode: "BCS",
    academicYear: "2026",
    paymentStatus: "Pending",
    verificationStatus: "Verified",
    enrollmentStatus: "Pending",
    rollNumber: "",
    enrollmentDate: "",
  },
  {
    id: "APP2026004",
    name: "Sneha Patil",
    email: "sneha@gmail.com",
    phone: "+91 9876543213",
    program: "MBA",
    programCode: "MBA",
    academicYear: "2026",
    paymentStatus: "Verified",
    verificationStatus: "Pending",
    enrollmentStatus: "Pending",
    rollNumber: "",
    enrollmentDate: "",
  },
  {
    id: "APP2026005",
    name: "Rohan Gupta",
    email: "rohan@gmail.com",
    phone: "+91 9876543214",
    program: "BBA",
    programCode: "BBA",
    academicYear: "2026",
    paymentStatus: "Verified",
    verificationStatus: "Verified",
    enrollmentStatus: "Finalized",
    rollNumber: "MIT2026BBA0001",
    enrollmentDate: "2026-12-20",
  },
];

export default function EnrollmentManagement() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const eligibleStudents = students.filter(
    (student) =>
      student.paymentStatus === "Verified" &&
      student.verificationStatus === "Verified" &&
      student.enrollmentStatus === "Pending"
  );

  const finalizedStudents = students.filter(
    (student) => student.enrollmentStatus === "Finalized"
  );

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.rollNumber.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Eligible" &&
          student.paymentStatus === "Verified" &&
          student.verificationStatus === "Verified" &&
          student.enrollmentStatus === "Pending") ||
        (statusFilter === "Pending" &&
          student.enrollmentStatus === "Pending") ||
        (statusFilter === "Finalized" &&
          student.enrollmentStatus === "Finalized");

      return matchesSearch && matchesStatus;
    });
  }, [students, search, statusFilter]);

  // Demo-only roll number generator.
  // Production roll numbers must be generated atomically by the backend.
  const generateRollNumber = (student) => {
    const existingNumbers = students
      .filter(
        (item) =>
          item.academicYear === student.academicYear &&
          item.programCode === student.programCode &&
          item.rollNumber
      )
      .map((item) => {
        const match = item.rollNumber.match(/(\d{4})$/);
        return match ? Number(match[1]) : 0;
      });

    const nextNumber = Math.max(0, ...existingNumbers) + 1;

    return `MIT${student.academicYear}${student.programCode}${String(
      nextNumber
    ).padStart(4, "0")}`;
  };

  const finalizeEnrollment = () => {
    if (!selectedStudent) return;

    if (
      selectedStudent.paymentStatus !== "Verified" ||
      selectedStudent.verificationStatus !== "Verified"
    ) {
      return;
    }

    const rollNumber = generateRollNumber(selectedStudent);
    const enrollmentDate = new Date().toISOString().split("T")[0];

    const updatedStudent = {
      ...selectedStudent,
      rollNumber,
      enrollmentDate,
      enrollmentStatus: "Finalized",
    };

    setStudents((previous) =>
      previous.map((student) =>
        student.id === selectedStudent.id ? updatedStudent : student
      )
    );

    setSelectedStudent(updatedStudent);
    setShowConfirm(false);
  };

  const statusBadge = (status) => {
    const styles = {
      Verified: "bg-green-50 text-green-700",
      Pending: "bg-yellow-50 text-yellow-700",
      Finalized: "bg-blue-50 text-blue-700",
    };

    return (
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
          styles[status] || "bg-gray-100 text-gray-600"
        }`}
      >
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Enrollment Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review eligibility, finalize student enrollment and generate roll numbers.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={students.length}
          icon={<Users size={23} />}
          color="orange"
        />

        <StatCard
          title="Eligible for Enrollment"
          value={eligibleStudents.length}
          icon={<CheckCircle2 size={23} />}
          color="green"
        />

        <StatCard
          title="Pending Enrollment"
          value={students.filter(
            (s) => s.enrollmentStatus === "Pending"
          ).length}
          icon={<Clock size={23} />}
          color="yellow"
        />

        <StatCard
          title="Finalized Enrollments"
          value={finalizedStudents.length}
          icon={<GraduationCap size={23} />}
          color="blue"
        />
      </div>

      {/* Important notice */}
      <div className="flex items-start gap-3 rounded-xl border border-orange-100 bg-orange-50 p-4">
        <ShieldCheck className="mt-0.5 shrink-0 text-orange-600" size={21} />
        <div>
          <h3 className="text-sm font-semibold text-gray-800">
            Enrollment eligibility requirements
          </h3>
          <p className="mt-1 text-xs leading-5 text-gray-600">
            Students can be finalized only after their documents are verified
            by the Verification Officer and their required admission payment
            has been confirmed by Finance Staff.
          </p>
        </div>
      </div>

      {/* Student table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="space-y-4 border-b border-gray-100 p-5">
          <div>
            <h2 className="font-semibold text-gray-800">
              Student Enrollment Records
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage student enrollment and registration eligibility.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student, application ID or roll number..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-orange-400"
            >
              <option value="All">All Enrollment Records</option>
              <option value="Eligible">Eligible for Enrollment</option>
              <option value="Pending">Pending Enrollment</option>
              <option value="Finalized">Finalized</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Application ID</th>
                <th className="px-5 py-4 font-semibold">Program</th>
                <th className="px-5 py-4 font-semibold">Payment</th>
                <th className="px-5 py-4 font-semibold">Documents</th>
                <th className="px-5 py-4 font-semibold">Enrollment</th>
                <th className="px-5 py-4 font-semibold">Roll Number</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => {
                const eligible =
                  student.paymentStatus === "Verified" &&
                  student.verificationStatus === "Verified" &&
                  student.enrollmentStatus === "Pending";

                return (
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

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {student.id}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {student.program}
                    </td>

                    <td className="px-5 py-4">
                      {statusBadge(student.paymentStatus)}
                    </td>

                    <td className="px-5 py-4">
                      {statusBadge(student.verificationStatus)}
                    </td>

                    <td className="px-5 py-4">
                      {statusBadge(student.enrollmentStatus)}
                    </td>

                    <td className="px-5 py-4">
                      {student.rollNumber ? (
                        <span className="text-sm font-semibold text-blue-700">
                          {student.rollNumber}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">
                          Not generated
                        </span>
                      )}
                    </td>

                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => {
                          setSelectedStudent(student);
                          setShowConfirm(false);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 px-3 py-2 text-xs font-semibold text-orange-600 hover:bg-orange-50"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <Users
                      className="mx-auto mb-3 text-gray-300"
                      size={35}
                    />
                    <p className="font-medium text-gray-600">
                      No enrollment records found
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student details modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-6 w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between bg-gradient-to-r from-[#FF851B] to-[#FF5A00] p-5 text-white">
              <div>
                <h2 className="text-lg font-semibold">
                  Enrollment Details
                </h2>
                <p className="mt-1 text-xs text-orange-50">
                  {selectedStudent.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg p-2 hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                  <GraduationCap size={26} />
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

              <div className="space-y-3">
                {[
                  ["Email", selectedStudent.email],
                  ["Phone", selectedStudent.phone],
                  ["Application ID", selectedStudent.id],
                  ["Academic Year", selectedStudent.academicYear],
                  ["Payment Status", selectedStudent.paymentStatus],
                  ["Document Status", selectedStudent.verificationStatus],
                  ["Enrollment Status", selectedStudent.enrollmentStatus],
                  ["Roll Number", selectedStudent.rollNumber || "Not generated"],
                  ["Enrollment Date", formatDate(selectedStudent.enrollmentDate)],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-2 sm:flex-row"
                  >
                    <span className="text-sm text-gray-500">{label}</span>
                    <span className="break-all text-sm font-medium text-gray-800 sm:text-right">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {selectedStudent.enrollmentStatus === "Finalized" ? (
                <div className="flex items-start gap-3 rounded-lg border border-green-100 bg-green-50 p-4">
                  <Lock className="mt-0.5 text-green-600" size={20} />
                  <div>
                    <p className="text-sm font-semibold text-green-800">
                      Enrollment Finalized
                    </p>
                    <p className="mt-1 text-xs text-green-700">
                      This student's enrollment has been finalized. The
                      student record is locked against further edits.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedStudent.paymentStatus !== "Verified" ||
                  selectedStudent.verificationStatus !== "Verified" ? (
                    <div className="rounded-lg border border-yellow-100 bg-yellow-50 p-4">
                      <p className="text-sm font-semibold text-yellow-800">
                        Enrollment cannot be finalized yet.
                      </p>
                      <p className="mt-1 text-xs text-yellow-700">
                        {selectedStudent.paymentStatus !== "Verified" &&
                          "Payment confirmation is still pending. "}
                        {selectedStudent.verificationStatus !== "Verified" &&
                          "Document verification is still pending."}
                      </p>
                    </div>
                  ) : (
                    <button
                      onClick={() => setShowConfirm(true)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
                    >
                      <ShieldCheck size={18} />
                      Finalize Enrollment
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="flex justify-end border-t border-gray-100 p-4">
              <button
                onClick={() => {
                  setSelectedStudent(null);
                  setShowConfirm(false);
                }}
                className="rounded-lg border border-gray-200 px-5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Final confirmation */}
      {showConfirm && selectedStudent && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-orange-50 text-orange-600">
              <Lock size={26} />
            </div>

            <h2 className="text-center text-lg font-bold text-gray-800">
              Finalize Student Enrollment?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              You are about to finalize enrollment for{" "}
              <strong className="text-gray-800">
                {selectedStudent.name}
              </strong>
              . A unique roll number will be generated and the student record
              will be locked against further edits.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={finalizeEnrollment}
                className="flex-1 rounded-lg bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                Confirm Enrollment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    yellow: "bg-yellow-50 text-yellow-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-2 truncate text-2xl font-bold text-gray-800">
            {value}
          </h2>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
