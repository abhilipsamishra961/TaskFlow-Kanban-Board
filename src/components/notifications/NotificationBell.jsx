import { useState } from "react";
import { Bell, Check } from "lucide-react";

function NotificationBell({
  notifications = [],
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length;

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="relative p-2 text-[#DCEBFA] hover:bg-white/10 rounded-xl transition"
      >
        <Bell size={22} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full border border-[#4B83B5] bg-red-500 px-1 text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-[#B7D2EA] bg-white text-slate-800 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div>
              <h3 className="font-semibold text-[#17385f]">Notifications</h3>
              <p className="text-xs text-slate-500">
                {unreadCount ? `${unreadCount} unread` : "You're all caught up"}
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={onMarkAllNotificationsRead}
                className="text-xs font-medium text-[#356B9A] hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <button
                  type="button"
                  key={notification.id}
                  onClick={() => onMarkNotificationRead(notification.id)}
                  className={`flex w-full items-start gap-3 border-b border-slate-100 px-4 py-3 text-left transition hover:bg-[#DCEBFA]/50 ${
                    notification.isRead ? "bg-white" : "bg-[#DCEBFA]/30"
                  }`}
                >
                  <span
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                      notification.isRead ? "bg-slate-300" : "bg-[#356B9A]"
                    }`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-slate-800">
                      {notification.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-600">
                      {notification.message}
                    </span>
                  </span>
                  {notification.isRead && (
                    <Check size={15} className="mt-1 shrink-0 text-[#356B9A]" />
                  )}
                </button>
              ))
            ) : (
              <p className="px-4 py-8 text-center text-sm text-slate-500">
                No notifications yet.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
