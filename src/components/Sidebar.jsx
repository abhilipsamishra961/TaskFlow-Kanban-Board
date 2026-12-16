
import {
  LayoutDashboard,
  Kanban,
  CheckSquare,
  Users,
  Settings,
  Rocket,
  ArrowRight,
  X,
} from "lucide-react";

function Sidebar({ isOpen, onClose, activeView, onNavigate, isAdmin = true }) {
  const navItemClass = (view) =>
    `relative w-full flex items-center gap-4 px-4 py-4 rounded-xl transition cursor-pointer ${
      activeView === view
        ? "relative bg-[#DCEBFA] text-[#17385f] shadow-lg"
        : "text-blue-100 hover:bg-white/10"
    }`;

  return (
    <>
      <div className="hidden lg:block w-[280px] shrink-0" aria-hidden="true" />

      {/* MOBILE OVERLAY */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50
          w-[280px] shrink-0 min-h-screen self-start
          border-r border-[#315477] px-6 py-8
          flex flex-col
          transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:flex
        `}
        style={{ backgroundColor: "var(--taskflow-sidebar, #356B9A)" }}
      >
        {/* LOGO */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
              <Kanban size={21} className="text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">TaskFlow</h1>
              <p className="text-sm text-blue-200/70">
                Project Management
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden text-blue-200 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        {/* WORKSPACE */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm font-semibold text-blue-200/70 uppercase">
            Workspace
          </p>
          <div className="h-px flex-1 bg-white/10 ml-3" />
        </div>

        {/* NAVIGATION */}
        <nav className="space-y-3">
          <button
            type="button"
            onClick={() => onNavigate("dashboard")}
            className={navItemClass("dashboard")}
          >
            {activeView === "dashboard" && (
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-[#4B83B5]" />
            )}
            <LayoutDashboard size={23} />
            <span className="font-semibold">Dashboard</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("kanban")}
            className={navItemClass("kanban")}
          >
            {activeView === "kanban" && (
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-[#4B83B5]" />
            )}
            <Kanban size={23} />
            <span>Kanban Board</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("my-tasks")}
            className={navItemClass("my-tasks")}
          >
            {activeView === "my-tasks" && (
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-[#4B83B5]" />
            )}
            <CheckSquare size={23} />
            <span>My Tasks</span>
          </button>

          {isAdmin && <button
            type="button"
            onClick={() => onNavigate("team-members")}
            className={navItemClass("team-members")}
          >
            {activeView === "team-members" && (
              <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-[#4B83B5]" />
            )}
            <Users size={23} />
            <span>Team Members</span>
          </button>}
        </nav>

        {/* GENERAL */}
        <div className="flex items-center justify-between mt-12 mb-5">
          <p className="text-sm font-semibold text-blue-200/70 uppercase">
            General
          </p>
          <div className="h-px flex-1 bg-white/10 ml-3" />
        </div>

        {isAdmin && <button
          type="button"
          onClick={() => onNavigate("settings")}
          className={navItemClass("settings")}
        >
          {activeView === "settings" && (
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-[#4B83B5]" />
          )}
          <Settings size={23} />
          <span>Settings</span>
        </button>}

        {/* UPGRADE CARD */}
       <div className="mt-12 pt-4">
          <button
            type="button"
            onClick={() => onNavigate("upgrade")}
            aria-label="View TaskFlow upgrade plans"
            className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#4B83B5] to-[#356B9A] p-5 text-left shadow-xl transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#DCEBFA] focus:ring-offset-2 focus:ring-offset-[#356B9A]"
          >
            <div className="absolute -right-5 -bottom-8 w-28 h-28 bg-[#DCEBFA]/20 rounded-full blur-2xl" />

            <Rocket size={30} className="text-white mb-3" />

            <h3 className="text-white font-bold">
              Upgrade Workspace
            </h3>

            <p className="text-[#DCEBFA] text-sm mt-2">
              Manage your projects more efficiently.
            </p>

            <div className="flex justify-end mt-3">
              <div className="w-9 h-9 rounded-full bg-[#DCEBFA] flex items-center justify-center text-[#356B9A]">
                <ArrowRight size={20} />
              </div>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
