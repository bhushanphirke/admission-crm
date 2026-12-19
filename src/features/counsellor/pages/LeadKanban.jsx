
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, GripVertical, Mail, Phone } from "lucide-react";

const initialLeads = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    course: "B.Tech CSE",
    status: "New",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "9876543211",
    course: "B.Tech AIML",
    status: "Contacted",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@gmail.com",
    phone: "9876543212",
    course: "MBA",
    status: "Nurturing",
  },
  {
    id: 4,
    name: "Sneha Patel",
    email: "sneha@gmail.com",
    phone: "9876543213",
    course: "B.Tech CSE",
    status: "Applied",
  },
  {
    id: 5,
    name: "Vikas Singh",
    email: "vikas@gmail.com",
    phone: "9876543214",
    course: "BBA",
    status: "New",
  },
  {
    id: 6,
    name: "Anjali Gupta",
    email: "anjali@gmail.com",
    phone: "9876543215",
    course: "BCA",
    status: "Contacted",
  },
];

const stages = [
  { name: "New", color: "border-blue-400", dot: "bg-blue-500" },
  { name: "Contacted", color: "border-orange-400", dot: "bg-orange-500" },
  { name: "Nurturing", color: "border-purple-400", dot: "bg-purple-500" },
  { name: "Applied", color: "border-green-400", dot: "bg-green-500" },
];

function LeadKanban() {
  const navigate = useNavigate();
  const [leads, setLeads] = useState(initialLeads);
  const [draggedLead, setDraggedLead] = useState(null);

  const handleDrop = (stage) => {
    if (!draggedLead) return;

    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === draggedLead
          ? { ...lead, status: stage }
          : lead
      )
    );

    setDraggedLead(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Lead Kanban Board
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Track your leads through each admission stage.
          </p>
        </div>

        <button
          onClick={() => navigate("/counsellor/leads/add")}
          className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          <Plus size={18} />
          Add Lead
        </button>
      </div>

      {/* Board */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-4">
        {stages.map((stage) => {
          const stageLeads = leads.filter(
            (lead) => lead.status === stage.name
          );

          return (
            <div
              key={stage.name}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(stage.name)}
              className="min-h-96 rounded-xl border border-gray-200 bg-gray-50 p-3"
            >
              {/* Column Header */}
              <div
                className={`mb-4 flex items-center justify-between border-b-2 ${stage.color} pb-3`}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${stage.dot}`} />
                  <h3 className="text-sm font-semibold text-gray-800">
                    {stage.name}
                  </h3>
                </div>

                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-gray-600">
                  {stageLeads.length}
                </span>
              </div>

              {/* Lead Cards */}
              <div className="space-y-3">
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={() => setDraggedLead(lead.id)}
                    onDragEnd={() => setDraggedLead(null)}
                    onClick={() =>
                      navigate(`/counsellor/leads/${lead.id}`)
                    }
                    className="cursor-grab rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:border-orange-300 hover:shadow-md active:cursor-grabbing"
                  >
                    <div className="mb-3 flex items-start justify-between">
                      <h4 className="text-sm font-semibold text-gray-900">
                        {lead.name}
                      </h4>
                      <GripVertical size={17} className="text-gray-400" />
                    </div>

                    <p className="mb-3 text-xs font-medium text-orange-600">
                      {lead.course}
                    </p>

                    <div className="space-y-2 text-xs text-gray-500">
                      <p className="flex items-center gap-2">
                        <Mail size={14} />
                        {lead.email}
                      </p>

                      <p className="flex items-center gap-2">
                        <Phone size={14} />
                        {lead.phone}
                      </p>
                    </div>
                  </div>
                ))}

                {stageLeads.length === 0 && (
                  <div className="rounded-lg border border-dashed border-gray-300 py-8 text-center text-xs text-gray-400">
                    Drop leads here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LeadKanban;
