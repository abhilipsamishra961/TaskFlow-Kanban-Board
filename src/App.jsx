
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard/Dashboard";

const sampleMembers = [
  { id: "member-sample-1", name: "Rahul Sharma", email: "rahul@example.com", isDemo: true },
  { id: "member-sample-2", name: "Priya Patel", email: "priya@example.com", isDemo: true },
  { id: "member-sample-3", name: "Amit Verma", email: "amit@example.com", isDemo: true },
  { id: "member-sample-4", name: "Neha Singh", email: "neha@example.com", isDemo: true },
  { id: "member-sample-5", name: "Arjun Kumar", email: "arjun@example.com", isDemo: true },
];

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState("dashboard");
  const [teamMembers, setTeamMembers] = useState(sampleMembers);
  const [currentUserId, setCurrentUserId] = useState("admin");
  const isAdmin = currentUserId === "admin";

  const handleNavigate = (view) => {
    setActiveView(view);
    setIsSidebarOpen(false);
  };

  const handleDeleteMember = (memberId) => {
    setTeamMembers((members) => members.filter((member) => member.id !== memberId));
    if (currentUserId === memberId) {
      setCurrentUserId("admin");
    }
  };

  const handleCurrentUserChange = (userId) => {
    setCurrentUserId(userId);
    if (userId !== "admin") {
      setActiveView("my-tasks");
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-[#0f0b19] text-white">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeView={activeView}
        onNavigate={handleNavigate}
        isAdmin={isAdmin}
      />
      <Dashboard
        activeView={activeView}
        onMenuClick={() => setIsSidebarOpen(true)}
        teamMembers={teamMembers}
        setTeamMembers={setTeamMembers}
        onDeleteMember={handleDeleteMember}
        currentUserId={currentUserId}
        onCurrentUserChange={handleCurrentUserChange}
      />
    </div>
  );
}

export default App;
