
import { School2 } from "lucide-react";
import { MessageSquareText } from "lucide-react";
import { FilePlus2 } from "lucide-react";
import { FolderKanban } from "lucide-react";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  ShieldCheck,
  ClipboardList,
  Settings,
  Megaphone,
  School,
  CalendarDays,
  FileText,
  KanbanSquare,
  CreditCard,
  Receipt,
  GraduationCap,
  BookOpen,
  History,
  UserCog,
  BarChart3,
} from "lucide-react";

export const navigation = {
  super_admin: [
    { label: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { label: "User Management", path: "/admin/users", icon: Users },
    { label: "Add User", path: "/admin/users/add", icon: UserPlus },
    { label: "Roles & Permissions", path: "/admin/roles", icon: ShieldCheck },
    { label: "Audit Logs", path: "/admin/audit-logs", icon: History },
    { label: "Pipeline Analytics", path: "/admin/analytics", icon: BarChart3 },
    { label: "System Settings", path: "/admin/settings", icon: Settings },
  ],

  marketing_manager: [
    { label: "Dashboard", path: "/marketing/dashboard", icon: LayoutDashboard },
    { label: "Campaigns", path: "/marketing/campaigns", icon: Megaphone },
    { label: "School Visits", path: "/marketing/school-visits", icon: School },
    { label: "Seminars", path: "/marketing/seminars", icon: CalendarDays },
    { label: "Lead Analytics", path: "/marketing/analytics", icon: BarChart3 },
    { label: "Reports", path: "/marketing/reports", icon: FileText },
  ],

  counsellor: [
    { label: "Dashboard", path: "/counsellor/dashboard", icon: LayoutDashboard },
    { label: "My Leads", path: "/counsellor/leads", icon: Users },
    { label: "All Assigned Leads", path: "/counsellor/assigned-leads", icon: UserCog },
    { label: "Add Lead", path: "/counsellor/leads/add", icon: UserPlus },
    { label: "Lead Kanban", path: "/counsellor/kanban", icon: KanbanSquare },
    { label: "Follow-ups", path: "/counsellor/follow-ups", icon: CalendarDays },
    { label: "Applications", path: "/counsellor/applications", icon: ClipboardList },
    {
  label: "School Activities",
  path: "/counsellor/school-activities",
  icon: School2,
},
{
  label: "Communication Templates",
  path: "/counsellor/communication-templates",
  icon: MessageSquareText,
},
{
  label: "Lead Conversion",
  path: "/counsellor/lead-conversion",
  icon: FilePlus2,
},
{
  label: "Document Management",
  path: "/counsellor/document-management",
  icon: FolderKanban,
}
  ],

  verification_officer: [
    { label: "Dashboard", path: "/verification/dashboard", icon: LayoutDashboard },
    { label: "Pending Applications", path: "/verification/pending", icon: ClipboardList },
    { label: "Verified Applications", path: "/verification/verified", icon: ShieldCheck },
    { label: "Rejected Applications", path: "/verification/rejected", icon: FileText },
    { label: "Verification History", path: "/verification/history", icon: History },
  ],

  finance: [
    { label: "Dashboard", path: "/finance/dashboard", icon: LayoutDashboard },
    { label: "Fee Management", path: "/finance/fees", icon: CreditCard },
    { label: "Pending Payments", path: "/finance/pending", icon: Receipt },
    { label: "Payment Verification", path: "/finance/verification", icon: ShieldCheck },
    { label: "Payment History", path: "/finance/history", icon: History },
  ],

  registrar: [
    { label: "Dashboard", path: "/registrar/dashboard", icon: LayoutDashboard },
    { label: "Admitted Students", path: "/registrar/admitted-students", icon: GraduationCap },
    { label: "Payment Confirmation", path: "/registrar/payment-confirmation", icon: CreditCard },
    { label: "Enrollment Management", path: "/registrar/enrollment-management", icon: ClipboardList },
    { label: "Registered Students", path: "/registrar/registered-students", icon: Users },
  ],

  academic_dept: [
    { label: "Dashboard", path: "/academic/dashboard", icon: LayoutDashboard },
    { label: "Student Roster", path: "/academic/students", icon: Users },
    { label: "Student Details", path: "/academic/student-details", icon: GraduationCap },
    { label: "Pending Handovers", path: "/academic/handovers", icon: ClipboardList },
    { label: "Handover History", path: "/academic/history", icon: History },
    { label: "Department", path: "/academic/department", icon: BookOpen },
  ],


};
