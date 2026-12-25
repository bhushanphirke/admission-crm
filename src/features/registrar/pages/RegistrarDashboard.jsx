
import { useState } from "react";
import {
  Search,
  Users,
  CheckCircle2,
  Clock,
  Lock,
  Eye,
  X,
  CreditCard,
  GraduationCap,
  FileCheck,
  ShieldCheck,
} from "lucide-react";

const initialStudents = [
  {
    id: 1,
    name: "Aarav Sharma",
    applicationId: "APP2026001",
    email: "aarav@gmail.com",
    program: "B.Tech Computer Science",
    courseCode: "BCS",
    academicYear: "2026",
    paymentStatus: "Paid",
    enrollmentStatus: "Pending",
    rollNumber: null,
    payments: [
      { type: "Prospectus Fee", amount: 500, reference: "TXN1001", date: "12 Dec 2026", status: "Paid" },
      { type: "Admission Fee", amount: 25000, reference: "TXN1002", date: "15 Dec 2026", status: "Paid" },
      { type: "Caution Deposit", amount: 5000, reference: "TXN1003", date: "16 Dec 2026", status: "Paid" },
    ],
  },
  {
    id: 2,
    name: "Priya Verma",
    applicationId: "APP2026002",
    email: "priya@gmail.com",
    program: "B.Tech Information Technology",
    courseCode: "BIT",
    academicYear: "2026",
    paymentStatus: "Paid",
    enrollmentStatus: "Pending",
    rollNumber: null,
    payments: [
      { type: "Prospectus Fee", amount: 500, reference: "TXN2001", date: "10 Dec 2026", status: "Paid" },
      { type: "Admission Fee", amount: 25000, reference: "TXN2002", date: "14 Dec 2026", status: "Paid" },
    ],
  },
  {
    id: 3,
    name: "Rahul Das",
    applicationId: "APP2026003",
    email: "rahul@gmail.com",
    program: "B.Tech Computer Science",
    courseCode: "BCS",
    academicYear: "2026",
    paymentStatus: "Pending",
    enrollmentStatus: "Pending",
    rollNumber: null,
    payments: [
      { type: "Prospectus Fee", amount: 500, reference: "TXN3001", date: "11 Dec 2026", status: "Paid" },
      { type: "Admission Fee", amount: 25000, reference: "TXN3002", date: "17 Dec 2026", status: "Pending" },
    ],
  },
];

const formatAmount = (amount) =>
  `₹${amount.toLocaleString("en-IN")}`;

export default function RegistrarDashboard() {
  const [students, setStudents] = useState(initialStudents);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showConfirm, setShowConfirm] = useState(false);

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.applicationId.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      student.enrollmentStatus === filter;

    return matchesSearch && matchesFilter;
  });

  const pendingCount = students.filter(
    (student) => student.enrollmentStatus === "Pending"
  ).length;

  const registeredCount = students.filter(
    (student) => student.enrollmentStatus === "Registered"
  ).length;

  const paidCount = students.filter(
    (student) => student.paymentStatus === "Paid"
  ).length;

  const openStudent = (student) => {
    setSelectedStudent(student);
  };

  const generateRollNumber = (student) => {
    // Demo only. The backend must generate and guarantee unique roll numbers.
    const registeredInProgram = students.filter(
      (item) =>
        item.courseCode === student.courseCode &&
        item.enrollmentStatus === "Registered"
    ).length;

    const sequence = String(registeredInProgram + 1).padStart(4, "0");

    return `MIT${student.academicYear}${student.courseCode}${sequence}`;
  };

  const finalizeEnrollment = () => {
    if (!selectedStudent || selectedStudent.paymentStatus !== "Paid") {
      return;
    }

    const rollNumber = generateRollNumber(selectedStudent);

    setStudents((previous) =>
      previous.map((student) =>
        student.id === selectedStudent.id
          ? {
              ...student,
              enrollmentStatus: "Registered",
              rollNumber,
            }
          : student
      )
    );

    setSelectedStudent((previous) => ({
      ...previous,
      enrollmentStatus: "Registered",
      rollNumber,
    }));

    setShowConfirm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-orange-600">Registrar</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Registrar Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Review payments and finalize student enrollment.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-orange-100 bg-orange-50 px-4 py-3">
          <ShieldCheck className="text-orange-600" size={21} />
          <div>
            <p className="text-sm font-semibold text-gray-800">
              Registrar Access
            </p>
            <p className="text-xs text-gray-500">
              Enrollment Management
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={students.length}
          icon={Users}
        />
        <StatCard
          title="Pending Enrollment"
          value={pendingCount}
          icon={Clock}
        />
        <StatCard
          title="Payments Completed"
          value={paidCount}
          icon={CreditCard}
        />
        <StatCard
          title="Registered Students"
          value={registeredCount}
          icon={GraduationCap}
        />
      </div>

      {/* Enrollment Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Enrollment Applications
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Review payment records before confirming enrollment.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student..."
                className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-orange-400 sm:w-64"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-orange-400"
            >
              <option value="All">All Applications</option>
              <option value="Pending">Pending</option>
              <option value="Registered">Registered</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Application ID</th>
                <th className="px-5 py-4 font-semibold">Program</th>
                <th className="px-5 py-4 font-semibold">Payment</th>
                <th className="px-5 py-4 font-semibold">Enrollment</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {student.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {student.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {student.applicationId}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {student.program}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={student.paymentStatus} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={student.enrollmentStatus} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => openStudent(student)}
                      className="inline-flex items-center gap-2 rounded-lg border border-orange-200 px-3 py-2 text-sm font-medium text-orange-600 transition hover:bg-orange-50"
                    >
                      <Eye size={16} />
                      View Details
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center text-sm text-gray-500">
                    No applications found.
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
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Enrollment Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedStudent.applicationId}
                </p>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              {/* Student Information */}
              <section>
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
                  <GraduationCap size={18} className="text-orange-500" />
                  Student Information
                </h3>

                <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
                  <Info label="Student Name" value={selectedStudent.name} />
                  <Info label="Email" value={selectedStudent.email} />
                  <Info label="Program" value={selectedStudent.program} />
                  <Info label="Academic Year" value={selectedStudent.academicYear} />
                </div>
              </section>

              {/* Payment History */}
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                    <CreditCard size={18} className="text-orange-500" />
                    Complete Payment History
                  </h3>
                  <StatusBadge status={selectedStudent.paymentStatus} />
                </div>

                <div className="overflow-x-auto rounded-xl border border-gray-100">
                  <table className="w-full min-w-[500px] text-left text-sm">
                    <thead className="bg-gray-50 text-xs text-gray-500">
                      <tr>
                        <th className="px-4 py-3">Fee Type</th>
                        <th className="px-4 py-3">Reference</th>
                        <th className="px-4 py-3">Amount</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {selectedStudent.payments.map((payment, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 text-gray-700">
                            {payment.type}
                            <p className="mt-1 text-xs text-gray-400">
                              {payment.date}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-gray-500">
                            {payment.reference}
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-800">
                            {formatAmount(payment.amount)}
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={payment.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Registration Status */}
              <section className="rounded-xl border border-gray-100 p-4">
                <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
                  <FileCheck size={18} className="text-orange-500" />
                  Enrollment Status
                </h3>

                {selectedStudent.enrollmentStatus === "Registered" ? (
                  <div className="rounded-xl bg-green-50 p-4">
                    <div className="flex items-center gap-2 font-semibold text-green-700">
                      <CheckCircle2 size={19} />
                      Enrollment Finalized
                    </div>
                    <p className="mt-2 text-sm text-green-700">
                      Student Roll Number:{" "}
                      <strong>{selectedStudent.rollNumber}</strong>
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-xs text-green-700">
                      <Lock size={14} />
                      Student record is locked against further edits.
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-gray-500">
                      {selectedStudent.paymentStatus === "Paid"
                        ? "All listed payments are marked as paid. You can finalize this student's enrollment."
                        : "Enrollment cannot be finalized because payment verification is incomplete."}
                    </p>

                    <button
                      disabled={selectedStudent.paymentStatus !== "Paid"}
                      onClick={() => setShowConfirm(true)}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ShieldCheck size={18} />
                      Finalize Enrollment
                    </button>
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Final Confirmation */}
      {showConfirm && selectedStudent && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-orange-600">
              <ShieldCheck size={25} />
            </div>

            <h2 className="text-lg font-bold text-gray-900">
              Confirm Enrollment?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              You are about to finalize the enrollment of{" "}
              <strong className="text-gray-800">{selectedStudent.name}</strong>.
              A roll number will be assigned and the record will be locked.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={finalizeEnrollment}
                className="flex-1 rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-4 py-3 text-sm font-semibold text-white hover:opacity-90"
              >
                Confirm & Register
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Paid: "bg-green-50 text-green-700",
    Registered: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
    Rejected: "bg-red-50 text-red-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-gray-800">
        {value}
      </p>
    </div>
  );
}
