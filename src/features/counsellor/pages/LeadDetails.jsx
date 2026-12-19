
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  CalendarDays,
  MessageSquare,
  Pencil,
} from "lucide-react";

const demoLead = {
  id: 1,
  name: "Rahul Sharma",
  email: "rahul@gmail.com",
  phone: "9876543210",
  alternatePhone: "9876501234",
  course: "B.Tech CSE",
  qualification: "12th",
  city: "Pune",
  state: "Maharashtra",
  source: "Website",
  status: "Contacted",
  assignedTo: "Demo Counsellor",
  createdAt: "10 December 2026",
  remarks: "Interested in computer science and software development.",
};

const followUps = [
  {
    date: "12 December 2026",
    type: "Phone Call",
    note: "Discussed course details and admission process.",
    status: "Completed",
  },
  {
    date: "14 December 2026",
    type: "Email",
    note: "Sent brochure and fee structure.",
    status: "Completed",
  },
  {
    date: "17 December 2026",
    type: "Phone Call",
    note: "Follow up regarding application.",
    status: "Scheduled",
  },
];

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-orange-50 p-2 text-orange-500">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-medium text-gray-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function LeadDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/counsellor/leads")}
            className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 hover:bg-gray-50"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Lead Details
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Lead ID: #{id}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate(`/counsellor/leads/${id}/edit`)}
          className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          <Pencil size={17} />
          Edit Lead
        </button>
      </div>

      {/* Student Profile */}
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600">
            <User size={32} />
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900">
              {demoLead.name}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {demoLead.course} · {demoLead.qualification}
            </p>
          </div>

          <span className="w-fit rounded-full bg-orange-50 px-4 py-2 text-xs font-semibold text-orange-600">
            {demoLead.status}
          </span>
        </div>
      </div>

      {/* Information */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-6 font-semibold text-gray-900">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <InfoItem icon={User} label="Full Name" value={demoLead.name} />
            <InfoItem icon={Mail} label="Email" value={demoLead.email} />
            <InfoItem icon={Phone} label="Mobile" value={demoLead.phone} />
            <InfoItem
              icon={Phone}
              label="Alternate Mobile"
              value={demoLead.alternatePhone}
            />
            <InfoItem icon={MapPin} label="City" value={demoLead.city} />
            <InfoItem icon={MapPin} label="State" value={demoLead.state} />
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-6 font-semibold text-gray-900">
            Academic & Lead Information
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <InfoItem
              icon={GraduationCap}
              label="Interested Course"
              value={demoLead.course}
            />
            <InfoItem
              icon={GraduationCap}
              label="Qualification"
              value={demoLead.qualification}
            />
            <InfoItem
              icon={MessageSquare}
              label="Lead Source"
              value={demoLead.source}
            />
            <InfoItem
              icon={User}
              label="Assigned Counsellor"
              value={demoLead.assignedTo}
            />
            <InfoItem
              icon={CalendarDays}
              label="Created Date"
              value={demoLead.createdAt}
            />
          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <p className="text-xs text-gray-500">Remarks</p>
            <p className="mt-2 text-sm text-gray-700">
              {demoLead.remarks}
            </p>
          </div>
        </section>
      </div>

      {/* Follow-up History */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">
              Follow-up History
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Communication records for this lead
            </p>
          </div>

          <button
            onClick={() =>
              navigate(`/counsellor/leads/${id}/follow-up`)
            }
            className="rounded-lg bg-orange-500 px-3 py-2 text-xs font-semibold text-white hover:bg-orange-600"
          >
            Add Follow-up
          </button>
        </div>

        <div className="space-y-5">
          {followUps.map((item, index) => (
            <div key={index} className="flex gap-4">
              <div className="mt-1 h-3 w-3 rounded-full bg-orange-500" />

              <div className="flex-1 border-b border-gray-100 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-gray-800">
                    {item.type}
                  </p>

                  <span className="text-xs text-gray-500">
                    {item.date}
                  </span>
                </div>

                <p className="mt-2 text-sm text-gray-600">
                  {item.note}
                </p>

                <p className="mt-2 text-xs font-medium text-orange-600">
                  {item.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LeadDetails;
