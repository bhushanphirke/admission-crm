
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./features/auth/pages/Login";
import ForgotPassword from "./features/auth/pages/ForgotPassword";
import ResetPassword from "./features/auth/pages/ResetPassword";
import ActivateAccount from "./features/auth/pages/ActivateAccount";
import MyLeads from "./features/counsellor/pages/MyLeads";
import AddLead from "./features/counsellor/pages/AddLead";
import LeadDetails from "./features/counsellor/pages/LeadDetails";
import EditLead from "./features/counsellor/pages/EditLead";
import LeadKanban from "./features/counsellor/pages/LeadKanban";
import AllAssignedLeads from "./features/counsellor/pages/AllAssignedLeads";
import FollowUps from "./features/counsellor/pages/FollowUps";
import Applications from "./features/counsellor/pages/Applications";
import SchoolActivities from "./features/counsellor/pages/SchoolActivities";
import CommunicationTemplates from "./features/counsellor/pages/CommunicationTemplates";
import LeadConversion from "./features/counsellor/pages/LeadConversion";
import DocumentManagement from "./features/counsellor/pages/DocumentManagement";
import RegistrarDashboard from "./features/registrar/pages/RegistrarDashboard";
import AdmittedStudents from "./features/registrar/pages/AdmittedStudents";
import PaymentConfirmation from "./features/registrar/pages/PaymentConfirmation";
import EnrollmentManagement from "./features/registrar/pages/EnrollmentManagement";
import RegisteredStudents from "./features/registrar/pages/RegisteredStudents";


import DashboardLayout from "./layouts/DashboardLayout";
import CounsellorDashboard from "./features/counsellor/pages/CounsellorDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/activate-account" element={<ActivateAccount />} />
        

        

        {/* Counsellor Routes */}
        <Route
          path="/counsellor"
          element={<DashboardLayout role="counsellor" />}
        >
          <Route
            path="dashboard"
            element={<CounsellorDashboard />}
          />
          <Route path="leads" element={<MyLeads />} />
          <Route path="leads/add" element={<AddLead />} />
          <Route path="leads/:id" element={<LeadDetails />} />
          <Route path="leads/:id/edit" element={<EditLead />} />
          <Route path="kanban" element={<LeadKanban />} />
          <Route path="assigned-leads" element={<AllAssignedLeads />} />
          <Route path="follow-ups" element={<FollowUps />} />
          <Route path="applications" element={<Applications />} />
          <Route path="/counsellor/school-activities" element={<SchoolActivities />}/>
          <Route path="/counsellor/communication-templates" element={<CommunicationTemplates />}/>
          <Route path="/counsellor/lead-conversion" element={<LeadConversion />}/>
          <Route path="/counsellor/document-management" element={<DocumentManagement />}/>






        </Route>


        {/* Registrar Module */}
          <Route path="/registrar" element={<DashboardLayout role="registrar" />}>
          
          <Route path="/registrar/dashboard" element={<RegistrarDashboard />}/>
          <Route path="/registrar/admitted-students" element={<AdmittedStudents />}/>
          <Route path="/registrar/payment-confirmation" element={<PaymentConfirmation />}/>
          <Route path="/registrar/enrollment-management" element={<EnrollmentManagement />}/>
          <Route path="/registrar/registered-students" element={<RegisteredStudents />}/>



          </Route>

        {/* Invalid Routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
