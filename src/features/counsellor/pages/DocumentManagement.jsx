
import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Upload,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRightLeft,
  X,
  Plus,
} from "lucide-react";

const initialDocuments = [
  {
    id: 1,
    studentName: "Aarav Sharma",
    studentId: "MIT2026001",
    course: "B.Tech Computer Science",
    documentName: "10th Marksheet",
    documentType: "Academic",
    uploadDate: "2026-12-12",
    status: "Verified",
    fileName: "aarav_10th_marksheet.pdf",
    remarks: "",
  },
  {
    id: 2,
    studentName: "Aarav Sharma",
    studentId: "MIT2026001",
    course: "B.Tech Computer Science",
    documentName: "12th Marksheet",
    documentType: "Academic",
    uploadDate: "2026-12-13",
    status: "Pending",
    fileName: "aarav_12th_marksheet.pdf",
    remarks: "",
  },
  {
    id: 3,
    studentName: "Priya Verma",
    studentId: "MIT2026002",
    course: "BBA",
    documentName: "Identity Proof",
    documentType: "Identity",
    uploadDate: "2026-12-14",
    status: "Rejected",
    fileName: "priya_id_proof.pdf",
    remarks: "Document image is not clear.",
  },
  {
    id: 4,
    studentName: "Rahul Das",
    studentId: "MIT2026003",
    course: "B.Tech Mechanical",
    documentName: "Transfer Certificate",
    documentType: "Academic",
    uploadDate: "2026-12-15",
    status: "Pending",
    fileName: "rahul_tc.pdf",
    remarks: "",
  },
];

const initialHandovers = [
  {
    id: 1,
    studentName: "Aarav Sharma",
    studentId: "MIT2026001",
    department: "Computer Science",
    date: "2026-12-16",
    status: "Submitted",
    remarks: "Admission documents submitted.",
  },
  {
    id: 2,
    studentName: "Priya Verma",
    studentId: "MIT2026002",
    department: "Management",
    date: "2026-12-17",
    status: "Pending",
    remarks: "Waiting for document verification.",
  },
];

const statusStyles = {
  Verified: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-700",
  Rejected: "bg-red-50 text-red-700",
  Submitted: "bg-blue-50 text-blue-700",
  Received: "bg-green-50 text-green-700",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
        statusStyles[status] || "bg-gray-100 text-gray-700"
      }`}
    >
      {status}
    </span>
  );
}

export default function DocumentManagement() {
  const [activeTab, setActiveTab] = useState("documents");
  const [documents, setDocuments] = useState(initialDocuments);
  const [handovers, setHandovers] = useState(initialHandovers);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedDocument, setSelectedDocument] = useState(null);
  const [showUpload, setShowUpload] = useState(false);
  const [showHandover, setShowHandover] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const [uploadForm, setUploadForm] = useState({
    studentName: "",
    studentId: "",
    course: "",
    documentName: "",
    documentType: "Academic",
  });

  const [handoverForm, setHandoverForm] = useState({
    studentName: "",
    studentId: "",
    department: "",
    remarks: "",
  });

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

  // Filter documents
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch =
        doc.studentName.toLowerCase().includes(search.toLowerCase()) ||
        doc.studentId.toLowerCase().includes(search.toLowerCase()) ||
        doc.documentName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || doc.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [documents, search, statusFilter]);

  // Dashboard statistics
  const stats = [
    {
      label: "Total Documents",
      value: documents.length,
      icon: FileText,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Verified",
      value: documents.filter((d) => d.status === "Verified").length,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      label: "Pending Verification",
      value: documents.filter((d) => d.status === "Pending").length,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Rejected",
      value: documents.filter((d) => d.status === "Rejected").length,
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  // Open upload form for a selected student
  const openUploadForStudent = (doc) => {
    setUploadForm({
      studentName: doc.studentName,
      studentId: doc.studentId,
      course: doc.course,
      documentName: "",
      documentType: "Academic",
    });

    setSelectedFile(null);
    setShowUpload(true);
  };

  // Update document verification status
  const updateDocumentStatus = (id, status, remarks = "") => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id ? { ...doc, status, remarks } : doc
      )
    );

    setSelectedDocument(null);
  };

  // Upload document
  const handleUpload = (e) => {
    e.preventDefault();

    if (!selectedFile) {
      alert("Please select a document.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5 MB.");
      return;
    }

    const newDocument = {
      id: Date.now(),
      ...uploadForm,
      uploadDate: new Date().toISOString().split("T")[0],
      status: "Pending",
      fileName: selectedFile.name,
      remarks: "",
      file: selectedFile,
    };

    setDocuments((prev) => [newDocument, ...prev]);

    setShowUpload(false);
    setSelectedFile(null);

    setUploadForm({
      studentName: "",
      studentId: "",
      course: "",
      documentName: "",
      documentType: "Academic",
    });
  };

  // Create department handover
  const handleHandover = (e) => {
    e.preventDefault();

    const newHandover = {
      id: Date.now(),
      ...handoverForm,
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
    };

    setHandovers((prev) => [newHandover, ...prev]);

    setShowHandover(false);

    setHandoverForm({
      studentName: "",
      studentId: "",
      department: "",
      remarks: "",
    });
  };

  // Update handover status
  const updateHandoverStatus = (id, status) => {
    setHandovers((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  // Open rejection prompt
  const handleRejectDocument = () => {
    const reason = window.prompt("Enter rejection reason:");

    if (!reason || !reason.trim()) {
      return;
    }

    updateDocumentStatus(
      selectedDocument.id,
      "Rejected",
      reason.trim()
    );
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Document Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage student documents, verification and department handovers.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setUploadForm({
                studentName: "",
                studentId: "",
                course: "",
                documentName: "",
                documentType: "Academic",
              });
              setSelectedFile(null);
              setShowUpload(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-orange-600"
          >
            <Upload size={17} />
            Upload Document
          </button>

          <button
            onClick={() => setShowHandover(true)}
            className="flex items-center gap-2 rounded-lg border border-orange-200 bg-white px-4 py-2.5 text-sm font-medium text-orange-600 transition hover:bg-orange-50"
          >
            <ArrowRightLeft size={17} />
            New Handover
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
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {stat.label}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-gray-800">
                    {stat.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.bg}`}>
                  <Icon className={stat.color} size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("documents")}
          className={`border-b-2 px-1 pb-3 text-sm font-semibold ${
            activeTab === "documents"
              ? "border-orange-500 text-orange-600"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Student Documents
        </button>

        <button
          onClick={() => setActiveTab("handovers")}
          className={`border-b-2 px-1 pb-3 text-sm font-semibold ${
            activeTab === "handovers"
              ? "border-orange-500 text-orange-600"
              : "border-transparent text-gray-500 hover:text-gray-700"
          }`}
        >
          Department Handovers
        </button>
      </div>

      {/* Student Documents */}
      {activeTab === "documents" && (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

          {/* Search and filter */}
          <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-gray-800">
                Student Documents
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Review and verify submitted admission documents.
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search student or document..."
                  className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-orange-400 sm:w-64"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-orange-400"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Verified">Verified</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Document Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Document</th>
                  <th className="px-5 py-4">Upload Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredDocuments.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50">

                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {doc.studentName}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {doc.studentId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-700">
                        {doc.documentName}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {doc.fileName}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {doc.uploadDate}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={doc.status} />
                    </td>

                    {/* Updated Action Column */}
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">

                        <button
                          onClick={() => openUploadForStudent(doc)}
                          className="flex items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-2 text-xs font-medium text-white transition hover:bg-orange-600"
                        >
                          <Plus size={14} />
                          Add Document
                        </button>

                        <button
                          onClick={() => setSelectedDocument(doc)}
                          className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:border-orange-300 hover:text-orange-600"
                        >
                          <Eye size={15} />
                          Review
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}

                {filteredDocuments.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-10 text-center text-gray-500"
                    >
                      No documents found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Department Handovers */}
      {activeTab === "handovers" && (
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

          <div className="border-b border-gray-100 p-4">
            <h2 className="font-semibold text-gray-800">
              Department Handover Records
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Track digital admission files sent to academic departments.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Department</th>
                  <th className="px-5 py-4">Handover Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Update Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {handovers.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">

                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {item.studentName}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.studentId}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.department}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.date}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <select
                        value={item.status}
                        onChange={(e) =>
                          updateHandoverStatus(
                            item.id,
                            e.target.value
                          )
                        }
                        className="rounded-lg border border-gray-200 px-2 py-2 text-xs outline-none focus:border-orange-400"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Submitted">Submitted</option>
                        <option value="Received">Received</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {handovers.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-10 text-center text-gray-500"
                    >
                      No handover records available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Document Review Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                Document Review
              </h2>

              <button
                onClick={() => setSelectedDocument(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3 rounded-lg bg-gray-50 p-4 text-sm">
              <p>
                <strong>Student:</strong> {selectedDocument.studentName}
              </p>

              <p>
                <strong>Student ID:</strong> {selectedDocument.studentId}
              </p>

              <p>
                <strong>Course:</strong> {selectedDocument.course}
              </p>

              <p>
                <strong>Document:</strong> {selectedDocument.documentName}
              </p>

              <p>
                <strong>File:</strong> {selectedDocument.fileName}
              </p>

              <p className="flex items-center gap-2">
                <strong>Status:</strong>
                <StatusBadge status={selectedDocument.status} />
              </p>
            </div>

            {selectedDocument.remarks && (
              <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                <strong>Remarks:</strong> {selectedDocument.remarks}
              </p>
            )}

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                onClick={handleRejectDocument}
                className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                Reject
              </button>

              <button
                onClick={() =>
                  updateDocumentStatus(
                    selectedDocument.id,
                    "Verified"
                  )
                }
                className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                Mark Verified
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {showUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <form
            onSubmit={handleUpload}
            className="my-4 w-full max-w-lg space-y-4 rounded-xl bg-white p-6 shadow-xl"
          >

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                Upload Student Document
              </h2>

              <button
                type="button"
                onClick={() => setShowUpload(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Student Name
              </label>

              <input
                required
                placeholder="Student name"
                value={uploadForm.studentName}
                onChange={(e) =>
                  setUploadForm({
                    ...uploadForm,
                    studentName: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Student ID
              </label>

              <input
                required
                placeholder="Student ID"
                value={uploadForm.studentId}
                onChange={(e) =>
                  setUploadForm({
                    ...uploadForm,
                    studentId: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Course / Program
              </label>

              <input
                required
                placeholder="Course / Program"
                value={uploadForm.course}
                onChange={(e) =>
                  setUploadForm({
                    ...uploadForm,
                    course: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Document Name
              </label>

              <input
                required
                placeholder="e.g. 12th Marksheet"
                value={uploadForm.documentName}
                onChange={(e) =>
                  setUploadForm({
                    ...uploadForm,
                    documentName: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Document Type
              </label>

              <select
                value={uploadForm.documentType}
                onChange={(e) =>
                  setUploadForm({
                    ...uploadForm,
                    documentType: e.target.value,
                  })
                }
                className={inputClass}
              >
                <option value="Academic">Academic</option>
                <option value="Identity">Identity</option>
                <option value="Personal">Personal</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Select Document
              </label>

              <input
                required
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  setSelectedFile(e.target.files?.[0] || null)
                }
                className={inputClass}
              />

              <p className="mt-1 text-xs text-gray-500">
                Accepted formats: PDF, JPG and PNG. Maximum size: 5 MB.
              </p>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-orange-500 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Upload Document
            </button>
          </form>
        </div>
      )}

      {/* Department Handover Modal */}
      {showHandover && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleHandover}
            className="w-full max-w-lg space-y-4 rounded-xl bg-white p-6 shadow-xl"
          >

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                Department Handover
              </h2>

              <button
                type="button"
                onClick={() => setShowHandover(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <input
              required
              placeholder="Student name"
              value={handoverForm.studentName}
              onChange={(e) =>
                setHandoverForm({
                  ...handoverForm,
                  studentName: e.target.value,
                })
              }
              className={inputClass}
            />

            <input
              required
              placeholder="Student ID"
              value={handoverForm.studentId}
              onChange={(e) =>
                setHandoverForm({
                  ...handoverForm,
                  studentId: e.target.value,
                })
              }
              className={inputClass}
            />

            <select
              required
              value={handoverForm.department}
              onChange={(e) =>
                setHandoverForm({
                  ...handoverForm,
                  department: e.target.value,
                })
              }
              className={inputClass}
            >
              <option value="">Select academic department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">
                Information Technology
              </option>
              <option value="Mechanical Engineering">
                Mechanical Engineering
              </option>
              <option value="Electrical Engineering">
                Electrical Engineering
              </option>
              <option value="Management">Management</option>
              <option value="Science and Humanities">
                Science and Humanities
              </option>
            </select>

            <textarea
              rows="3"
              placeholder="Handover remarks (optional)"
              value={handoverForm.remarks}
              onChange={(e) =>
                setHandoverForm({
                  ...handoverForm,
                  remarks: e.target.value,
                })
              }
              className={inputClass}
            />

            <div className="rounded-lg bg-orange-50 p-3 text-xs text-orange-700">
              Review all required documents before submitting a student's
              admission file to the department.
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-orange-500 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
            >
              Submit Handover
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
