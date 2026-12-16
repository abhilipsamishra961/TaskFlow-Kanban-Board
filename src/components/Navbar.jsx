
import { useEffect, useRef, useState } from "react";
import {
  Search,
  CircleUserRound,
  ChevronDown,
  Menu,
} from "lucide-react";
import NotificationBell from "./notifications/NotificationBell";
import {
  readSettings,
  settingsChangedEvent,
} from "../features/settings/settingsStorage";

function Navbar({
  search,
  setSearch,
  onMenuClick,
  teamMembers = [],
  currentUserId = "admin",
  onCurrentUserChange,
  notifications = [],
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
}) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [adminProfile, setAdminProfile] = useState(() => readSettings().profile);
  const userMenuRef = useRef(null);
  const currentMember = teamMembers.find((member) => member.id === currentUserId);
  const currentUserName = currentUserId === "admin"
    ? adminProfile.name
    : currentMember?.name ?? "Admin";
  const currentUserRole = currentUserId === "admin" ? "Administrator" : "Team Member";

  useEffect(() => {
    const syncAdminProfile = () => setAdminProfile(readSettings().profile);
    window.addEventListener(settingsChangedEvent, syncAdminProfile);
    return () => window.removeEventListener(settingsChangedEvent, syncAdminProfile);
  }, []);

  useEffect(() => {
    if (!isUserMenuOpen) {
      return undefined;
    }

    const closeOnOutsideClick = (event) => {
      if (!userMenuRef.current?.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isUserMenuOpen]);

  return (
    <header
      style={{ backgroundColor: "var(--taskflow-accent, #4B83B5)", borderColor: "var(--taskflow-accent, #356B9A)" }}
      className="sticky top-0 z-40 w-full min-h-[85px] border-b flex items-center justify-between px-4 sm:px-6 lg:px-9 gap-3"
    >

      {/* LEFT SECTION */}
      <div className="flex items-center gap-3">

        {/* MOBILE MENU */}
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition"
        >
          <Menu size={23} />
        </button>

        {/* WORKSPACE */}
        <div className="shrink-0">
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Workspace
          </h2>

          <p className="text-xs text-blue-200/70 mt-1">
            Wednesday, December 9
          </p>
        </div>

      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-3 sm:gap-5">

        {/* SEARCH */}
        <div className="relative hidden sm:block">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#356B9A]"
            size={18}
          />

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-40 md:w-56 lg:w-72 bg-[#DCEBFA] border border-[#356B9A] text-[#17385f] placeholder:text-[#356B9A]/70 rounded-xl py-3 pl-11 pr-4 text-sm outline-none focus:border-[#17385f] focus:ring-2 focus:ring-[#DCEBFA]/50 transition"
          />
        </div>

        <NotificationBell
          notifications={notifications}
          onMarkNotificationRead={onMarkNotificationRead}
          onMarkAllNotificationsRead={onMarkAllNotificationsRead}
        />

        {/* PROFILE */}
        <div className="flex items-center gap-2 sm:gap-3 border-l border-white/15 pl-3 sm:pl-5">

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#DCEBFA] border border-white/50 flex items-center justify-center shadow-lg">
            {currentUserId === "admin" && adminProfile.photo ? (
              <img
                src={adminProfile.photo}
                alt=""
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              <CircleUserRound size={23} className="text-[#356B9A]" />
            )}
          </div>

          <div className="hidden lg:block">
            <p className="text-sm font-semibold text-white">
              {currentUserName}
            </p>
            <p className="text-xs text-blue-200/60">
              {currentUserRole}
            </p>
          </div>

          <div className="relative" ref={userMenuRef}>
            <button
              type="button"
              aria-label="Choose user view"
              aria-haspopup="listbox"
              aria-expanded={isUserMenuOpen}
              onClick={() => setIsUserMenuOpen((isOpen) => !isOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-[#356B9A] text-white outline-none transition hover:bg-[#2D5A82] focus:ring-2 focus:ring-[#DCEBFA]/50"
            >
              <ChevronDown
                size={18}
                className={`transition-transform ${isUserMenuOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isUserMenuOpen && (
              <div
                role="listbox"
                aria-label="Choose user view"
                className="absolute right-0 top-full z-50 mt-2 max-h-64 min-w-48 overflow-y-auto rounded-xl border border-[#B7D2EA] bg-white p-1.5 text-[#17385f] shadow-xl"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={currentUserId === "admin"}
                  onClick={() => {
                    onCurrentUserChange("admin");
                    setIsUserMenuOpen(false);
                  }}
                  className={`w-full rounded-lg px-3 py-2.5 text-left text-sm hover:bg-[#DCEBFA] ${
                    currentUserId === "admin" ? "bg-[#DCEBFA] font-semibold" : ""
                  }`}
                >
                  Admin view
                </button>
                {teamMembers.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    role="option"
                    aria-selected={currentUserId === member.id}
                    onClick={() => {
                      onCurrentUserChange(member.id);
                      setIsUserMenuOpen(false);
                    }}
                    className={`w-full rounded-lg px-3 py-2.5 text-left text-sm hover:bg-[#DCEBFA] ${
                      currentUserId === member.id ? "bg-[#DCEBFA] font-semibold" : ""
                    }`}
                  >
                    {member.name} view
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}

export default Navbar;
