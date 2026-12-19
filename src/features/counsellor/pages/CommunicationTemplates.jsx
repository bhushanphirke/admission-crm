
import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  MessageSquare,
  Phone,
  Mail,
  MessageCircle,
  Copy,
  Pencil,
  Trash2,
  Eye,
  X,
  Filter,
} from "lucide-react";

const initialTemplates = [
  {
    id: "1",
    name: "Initial Student Follow-up",
    channel: "WhatsApp",
    category: "Follow-up",
    subject: "",
    message:
      "Hello {{studentName}}, thank you for your interest in MIT University Shillong. I am {{counsellorName}}. Let me know when we can discuss your admission.",
    status: "Active",
  },
  {
    id: "2",
    name: "Application Reminder",
    channel: "SMS",
    category: "Reminder",
    subject: "",
    message:
      "Dear {{studentName}}, please complete your application for {{courseName}}. Contact {{counsellorName}} for assistance.",
    status: "Active",
  },
  {
    id: "3",
    name: "Admission Information",
    channel: "Email",
    category: "Admission",
    subject: "Admission Information - MIT Shillong",
    message:
      "Dear {{studentName}}, thank you for choosing MIT University Shillong. We are happy to assist you with the admission process for {{courseName}}.",
    status: "Active",
  },
  {
    id: "4",
    name: "Calling Script",
    channel: "Phone",
    category: "Follow-up",
    subject: "",
    message:
      "Hello {{studentName}}, this is {{counsellorName}} calling from MIT University Shillong. I am following up regarding your admission enquiry.",
    status: "Active",
  },
];

const emptyForm = {
  name: "",
  channel: "WhatsApp",
  category: "Follow-up",
  subject: "",
  message: "",
  status: "Active",
};

const channelStyles = {
  WhatsApp: {
    icon: MessageCircle,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  SMS: {
    icon: MessageSquare,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  Email: {
    icon: Mail,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
  Phone: {
    icon: Phone,
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
};

export default function CommunicationTemplates() {
  const [templates, setTemplates] = useState(initialTemplates);
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState("All");
  const [modal, setModal] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesSearch =
        template.name.toLowerCase().includes(search.toLowerCase()) ||
        template.category.toLowerCase().includes(search.toLowerCase());

      const matchesChannel =
        channelFilter === "All" || template.channel === channelFilter;

      return matchesSearch && matchesChannel;
    });
  }, [templates, search, channelFilter]);

  const openAddModal = () => {
    setForm(emptyForm);
    setSelectedTemplate(null);
    setModal("form");
  };

  const openEditModal = (template) => {
    setSelectedTemplate(template);
    setForm({ ...template });
    setModal("form");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.message.trim()) return;

    if (selectedTemplate) {
      setTemplates((prev) =>
        prev.map((item) =>
          item.id === selectedTemplate.id
            ? { ...item, ...form }
            : item
        )
      );
    } else {
      setTemplates((prev) => [
        { ...form, id: crypto.randomUUID() },
        ...prev,
      ]);
    }

    setModal("");
    setSelectedTemplate(null);
    setForm(emptyForm);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this template?")) {
      return;
    }

    setTemplates((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopy = async (message) => {
    try {
      await navigator.clipboard.writeText(message);
      alert("Template copied successfully!");
    } catch {
      alert("Unable to copy template. Please copy it manually.");
    }
  };

  const openViewModal = (template) => {
    setSelectedTemplate(template);
    setModal("view");
  };

  const stats = [
    {
      label: "Total Templates",
      value: templates.length,
      icon: MessageSquare,
    },
    {
      label: "WhatsApp",
      value: templates.filter((t) => t.channel === "WhatsApp").length,
      icon: MessageCircle,
    },
    {
      label: "SMS",
      value: templates.filter((t) => t.channel === "SMS").length,
      icon: MessageSquare,
    },
    {
      label: "Email",
      value: templates.filter((t) => t.channel === "Email").length,
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Communication Templates
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage reusable communication messages for student follow-ups.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          <Plus size={18} />
          Create Template
        </button>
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

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search templates..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-400"
          />
        </div>

        <div className="relative md:w-52">
          <Filter
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value)}
            className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-400"
          >
            <option value="All">All Channels</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="SMS">SMS</option>
            <option value="Email">Email</option>
            <option value="Phone">Phone</option>
          </select>
        </div>
      </div>

      {/* Templates Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="font-semibold text-gray-800">All Templates</h2>
          <p className="mt-1 text-xs text-gray-500">
            {filteredTemplates.length} templates found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Template Name</th>
                <th className="px-5 py-4 font-semibold">Channel</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredTemplates.map((template) => {
                const style = channelStyles[template.channel];
                const Icon = style.icon;

                return (
                  <tr key={template.id} className="transition hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {template.name}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium ${style.bg} ${style.color}`}
                      >
                        <Icon size={14} />
                        {template.channel}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {template.category}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                        {template.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openViewModal(template)}
                          title="View"
                          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-orange-600"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => handleCopy(template.message)}
                          title="Copy"
                          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-blue-600"
                        >
                          <Copy size={17} />
                        </button>

                        <button
                          onClick={() => openEditModal(template)}
                          title="Edit"
                          className="rounded-lg p-2 text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(template.id)}
                          title="Delete"
                          className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredTemplates.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-12 text-center text-gray-500">
                    No communication templates found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modal === "form" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {selectedTemplate ? "Edit Template" : "Create Template"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Create reusable messages for student communication.
                </p>
              </div>

              <button
                onClick={() => setModal("")}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Template Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Admission Follow-up"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Communication Channel *
                  </label>
                  <select
                    value={form.channel}
                    onChange={(e) =>
                      setForm({ ...form, channel: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>WhatsApp</option>
                    <option>SMS</option>
                    <option>Email</option>
                    <option>Phone</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
                  >
                    <option>Follow-up</option>
                    <option>Reminder</option>
                    <option>Admission</option>
                    <option>Welcome</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              {form.channel === "Email" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Subject *
                  </label>
                  <input
                    required
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    placeholder="Enter email subject"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                  />
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Message Content *
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Available placeholders: {"{{studentName}}"},{" "}
                  {"{{courseName}}"}, {"{{counsellorName}}"}
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 border-t pt-5">
                <button
                  type="button"
                  onClick={() => setModal("")}
                  className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                >
                  {selectedTemplate ? "Save Changes" : "Create Template"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {modal === "view" && selectedTemplate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-lg font-bold text-gray-800">
                Template Details
              </h2>
              <button
                onClick={() => setModal("")}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <p className="text-xs text-gray-500">Template Name</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {selectedTemplate.name}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Channel</p>
                  <p className="mt-1 font-medium text-gray-800">
                    {selectedTemplate.channel}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Category</p>
                  <p className="mt-1 font-medium text-gray-800">
                    {selectedTemplate.category}
                  </p>
                </div>
              </div>

              {selectedTemplate.subject && (
                <div>
                  <p className="text-xs text-gray-500">Subject</p>
                  <p className="mt-1 font-medium text-gray-800">
                    {selectedTemplate.subject}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs text-gray-500">Message</p>
                <div className="mt-2 whitespace-pre-wrap rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                  {selectedTemplate.message}
                </div>
              </div>

              <button
                onClick={() => handleCopy(selectedTemplate.message)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-50 py-3 text-sm font-semibold text-[#F36B0B] hover:bg-orange-100"
              >
                <Copy size={16} />
                Copy Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
