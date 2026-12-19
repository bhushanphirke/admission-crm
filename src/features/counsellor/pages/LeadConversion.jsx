
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  FileText,
  Users,
  CheckCircle2,
  Clock,
  X,
  Upload,
  Eye,
  ArrowRight,
  GraduationCap,
  Trash2,
} from "lucide-react";

const initialLeads = [
  {
    id: "LD-1001",
    name: "Aarav Sharma",
    email: "aarav@example.com",
    phone: "+91 9876543210",
    course: "B.Tech Computer Science",
    stage: "Interested",
  },
  {
    id: "LD-1002",
    name: "Priya Verma",
    email: "priya@example.com",
    phone: "+91 9876543211",
    course: "BBA",
    stage: "Application Interested",
  },
  {
    id: "LD-1003",
    name: "Rahul Das",
    email: "rahul@example.com",
    phone: "+91 9876543212",
    course: "BCA",
    stage: "Counselling Completed",
  },
];

const emptyForm = {
  program: "",
  academicYear: "2027-28",
  qualification: "",
  board: "",
  passingYear: "",
  percentage: "",
  address: "",
  remarks: "",
};

export default function LeadConversion() {
  const [leads, setLeads] = useState(initialLeads);
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("leads");
  const [selectedLead, setSelectedLead] = useState(null);
  const [viewApplication, setViewApplication] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [documents, setDocuments] = useState({
    marksheet: null,
    identity: null,
    photograph: null,
  });
  const [error, setError] = useState("");

  const eligibleLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(search.toLowerCase()) ||
        lead.id.toLowerCase().includes(search.toLowerCase()) ||
        lead.email.toLowerCase().includes(search.toLowerCase());

      return matchesSearch && !lead.converted;
    });
  }, [leads, search]);

  const openConversion = (lead) => {
    setSelectedLead(lead);
    setForm({
      ...emptyForm,
      program: lead.course || "",
    });
    setDocuments({
      marksheet: null,
      identity: null,
      photograph: null,
    });
    setError("");
  };

  const closeConversion = () => {
    setSelectedLead(null);
    setForm(emptyForm);
    setError("");
  };

  const handleDocumentChange = (e, field) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("Each document must be smaller than 5 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setDocuments((prev) => ({
      ...prev,
      [field]: file,
    }));
  };

  const removeDocument = (field) => {
    setDocuments((prev) => ({
      ...prev,
      [field]: null,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!selectedLead) return;

    if (
      !form.program.trim() ||
      !form.qualification.trim() ||
      !form.board.trim() ||
      !form.passingYear ||
      !form.percentage ||
      !form.address.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const percentage = Number(form.percentage);
    const passingYear = Number(form.passingYear);

    if (percentage < 0 || percentage > 100) {
      setError("Enter a valid percentage between 0 and 100.");
      return;
    }

    if (
      !Number.isInteger(passingYear) ||
      passingYear < 1950 ||
      passingYear > new Date().getFullYear() + 1
    ) {
      setError("Enter a valid passing year.");
      return;
    }

    const newApplication = {
      id: `APP-${Date.now()}`,
      leadId: selectedLead.id,
      studentName: selectedLead.name,
      email: selectedLead.email,
      phone: selectedLead.phone,
      program: form.program,
      academicYear: form.academicYear,
      qualification: form.qualification,
      board: form.board,
      passingYear: form.passingYear,
      percentage: form.percentage,
      address: form.address,
      remarks: form.remarks,
      documents: { ...documents },
      status: "Submitted",
      createdAt: new Date().toLocaleDateString(),
    };

    setApplications((prev) => [newApplication, ...prev]);

    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === selectedLead.id
          ? { ...lead, converted: true }
          : lead
      )
    );

    closeConversion();
    setActiveTab("applications");
  };

  const stats = [
    {
      label: "Eligible Leads",
      value: eligibleLeads.length,
      icon: Users,
    },
    {
      label: "Applications Created",
      value: applications.length,
      icon: FileText,
    },
    {
      label: "Submitted",
      value: applications.filter((app) => app.status === "Submitted").length,
      icon: CheckCircle2,
    },
    {
      label: "Pending Review",
      value: applications.filter((app) => app.status === "Pending Review").length,
      icon: Clock,
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Lead to Application Conversion
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Convert interested students into official admission applications.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-800">
                    {stat.value}
                  </h2>
                </div>
                <div className="rounded-xl bg-orange-50 p-3 text-[#FF6B0B]">
                  <Icon size={21} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-gray-200">
        <button
          onClick={() => setActiveTab("leads")}
          className={`border-b-2 pb-3 text-sm font-semibold transition ${
            activeTab === "leads"
              ? "border-[#FF6B0B] text-[#FF6B0B]"
              : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          Eligible Leads
        </button>

        <button
          onClick={() => setActiveTab("applications")}
          className={`border-b-2 pb-3 text-sm font-semibold transition ${
            activeTab === "applications"
              ? "border-[#FF6B0B] text-[#FF6B0B]"
              : "border-transparent text-gray-500 hover:text-gray-800"
          }`}
        >
          Applications ({applications.length})
        </button>
      </div>

      {/* Search */}
      <div className="relative rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
        <Search
          size={18}
          className="absolute left-7 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by student name, lead ID or email..."
          className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-400"
        />
      </div>

      {/* Eligible Leads */}
      {activeTab === "leads" && (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-800">
              Students Ready for Conversion
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Select a student to start an application.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Lead ID</th>
                  <th className="px-5 py-4">Interested Program</th>
                  <th className="px-5 py-4">Lead Stage</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {eligibleLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {lead.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {lead.email}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {lead.id}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {lead.course}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                        {lead.stage}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => openConversion(lead)}
                        className="inline-flex items-center gap-2 rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-[#F36B0B] transition hover:bg-orange-100"
                      >
                        Convert
                        <ArrowRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}

                {eligibleLeads.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No eligible leads found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Applications */}
      {activeTab === "applications" && (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-800">
              Created Applications
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Applications created through lead conversion.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Application ID</th>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Program</th>
                  <th className="px-5 py-4">Created Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-700">
                      {app.id}
                    </td>
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {app.studentName}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {app.program}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {app.createdAt}
                    </td>
                    <td className="px-5 py-4">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                        {app.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setViewApplication(app)}
                        className="rounded-lg p-2 text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                        title="View application"
                      >
                        <Eye size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {applications.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No applications created yet. Convert an eligible lead
                      to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Conversion Form Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Create Admission Application
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Lead: {selectedLead.name} · {selectedLead.id}
                </p>
              </div>

              <button
                onClick={closeConversion}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-5">
              {/* Student Details */}
              <section>
                <div className="mb-4 flex items-center gap-2">
                  <Users size={18} className="text-[#FF6B0B]" />
                  <h3 className="font-semibold text-gray-800">
                    Student Information
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>Student Name</label>
                    <input
                      disabled
                      value={selectedLead.name}
                      className={`${inputClass} bg-gray-50`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Email Address</label>
                    <input
                      disabled
                      value={selectedLead.email}
                      className={`${inputClass} bg-gray-50`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Phone Number</label>
                    <input
                      disabled
                      value={selectedLead.phone}
                      className={`${inputClass} bg-gray-50`}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Academic Year *</label>
                    <select
                      required
                      value={form.academicYear}
                      onChange={(e) =>
                        setForm({ ...form, academicYear: e.target.value })
                      }
                      className={inputClass}
                    >
                      <option value="2026-27">2026-27</option>
                      <option value="2027-28">2027-28</option>
                      <option value="2028-29">2028-29</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Program Details */}
              <section className="border-t border-gray-100 pt-5">
                <div className="mb-4 flex items-center gap-2">
                  <GraduationCap size={19} className="text-[#FF6B0B]" />
                  <h3 className="font-semibold text-gray-800">
                    Program Information
                  </h3>
                </div>

                <div>
                  <label className={labelClass}>Applied Program *</label>
                  <select
                    required
                    value={form.program}
                    onChange={(e) =>
                      setForm({ ...form, program: e.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">Select program</option>
                    <option>B.Tech Computer Science</option>
                    <option>B.Tech Information Technology</option>
                    <option>BBA</option>
                    <option>BCA</option>
                    <option>MBA</option>
                    <option>MCA</option>
                  </select>
                </div>
              </section>

              {/* Academic Details */}
              <section className="border-t border-gray-100 pt-5">
                <div className="mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-[#FF6B0B]" />
                  <h3 className="font-semibold text-gray-800">
                    Previous Academic Details
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Qualification *
                    </label>
                    <select
                      required
                      value={form.qualification}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          qualification: e.target.value,
                        })
                      }
                      className={inputClass}
                    >
                      <option value="">Select qualification</option>
                      <option>10th</option>
                      <option>12th</option>
                      <option>Diploma</option>
                      <option>Graduation</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass}>Board / University *</label>
                    <input
                      required
                      value={form.board}
                      onChange={(e) =>
                        setForm({ ...form, board: e.target.value })
                      }
                      placeholder="Enter board or university"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Passing Year *</label>
                    <input
                      required
                      type="number"
                      min="1950"
                      max={new Date().getFullYear() + 1}
                      value={form.passingYear}
                      onChange={(e) =>
                        setForm({ ...form, passingYear: e.target.value })
                      }
                      placeholder="e.g. 2026"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Percentage *</label>
                    <input
                      required
                      type="number"
                      min="0"
                      max="100"
                      step="0.01"
                      value={form.percentage}
                      onChange={(e) =>
                        setForm({ ...form, percentage: e.target.value })
                      }
                      placeholder="e.g. 85.50"
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              {/* Documents */}
              <section className="border-t border-gray-100 pt-5">
                <div className="mb-4 flex items-center gap-2">
                  <Upload size={18} className="text-[#FF6B0B]" />
                  <h3 className="font-semibold text-gray-800">
                    Supporting Documents
                  </h3>
                </div>

                <p className="mb-4 text-xs text-gray-500">
                  PDF, JPG or PNG files. Maximum 5 MB per file. Upload
                  requirements can be finalized with the admissions backend.
                </p>

                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { key: "marksheet", label: "Marksheet" },
                    { key: "identity", label: "Identity Proof" },
                    { key: "photograph", label: "Photograph" },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="rounded-xl border border-dashed border-gray-300 p-4"
                    >
                      <p className="mb-3 text-sm font-medium text-gray-700">
                        {item.label}
                      </p>

                      {documents[item.key] ? (
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs text-green-700">
                            {documents[item.key].name}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeDocument(item.key)}
                            className="shrink-0 text-red-500 hover:text-red-700"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ) : (
                        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg bg-orange-50 px-3 py-4 text-center text-xs font-medium text-[#F36B0B] hover:bg-orange-100">
                          <Upload size={19} />
                          Choose file
                          <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            className="hidden"
                            onChange={(e) =>
                              handleDocumentChange(e, item.key)
                            }
                          />
                        </label>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Address and Remarks */}
              <section className="border-t border-gray-100 pt-5">
                <h3 className="mb-4 font-semibold text-gray-800">
                  Additional Information
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Address *</label>
                    <textarea
                      required
                      rows={2}
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      placeholder="Enter student's address"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Remarks</label>
                    <textarea
                      rows={3}
                      value={form.remarks}
                      onChange={(e) =>
                        setForm({ ...form, remarks: e.target.value })
                      }
                      placeholder="Additional notes..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </section>

              {error && (
                <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              <div className="flex flex-col-reverse justify-end gap-3 border-t pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeConversion}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
                >
                  Create Application
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Application Details Modal */}
      {viewApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="font-bold text-gray-800">
                  Application Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {viewApplication.id}
                </p>
              </div>
              <button
                onClick={() => setViewApplication(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Student Name", viewApplication.studentName],
                ["Email", viewApplication.email],
                ["Phone", viewApplication.phone],
                ["Program", viewApplication.program],
                ["Academic Year", viewApplication.academicYear],
                ["Qualification", viewApplication.qualification],
                ["Board / University", viewApplication.board],
                ["Passing Year", viewApplication.passingYear],
                ["Percentage", `${viewApplication.percentage}%`],
                ["Address", viewApplication.address],
                ["Status", viewApplication.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col gap-1 border-b border-gray-100 pb-3 sm:flex-row sm:justify-between"
                >
                  <span className="text-sm text-gray-500">{label}</span>
                  <span className="text-sm font-medium text-gray-800 sm:max-w-[65%] sm:text-right">
                    {value}
                  </span>
                </div>
              ))}

              <div>
                <p className="mb-2 text-sm text-gray-500">Selected Documents</p>
                {Object.entries(viewApplication.documents).map(
                  ([key, file]) => (
                    <p key={key} className="text-sm text-gray-700">
                      {key}: {file?.name || "Not uploaded"}
                    </p>
                  )
                )}
              </div>

              {viewApplication.remarks && (
                <div>
                  <p className="text-sm text-gray-500">Remarks</p>
                  <p className="mt-1 text-sm text-gray-700">
                    {viewApplication.remarks}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
