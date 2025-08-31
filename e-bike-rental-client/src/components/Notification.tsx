import { useState, useEffect } from "react";
import { IoNotificationsOutline } from "react-icons/io5";
import { notificationAPI } from "../api/services/notificationApi"; 
import type { NotificationItem } from "../types/types";

const Notification: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        const res = await notificationAPI.getNotifications(10, 0);
        setNotifications(res.data || []);
      } catch (err) {
        console.error("Error fetching notifications", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const handleMarkAsRead = async (id: string) => {
    try {
      await notificationAPI.markAsRead(id);
      setNotifications(prev =>
        prev.map(n => (n.id === id ? { ...n, opened: true } : n))
      );
    } catch (err) {
      console.error("Error marking notification as read", err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      // Backend only supports marking single notification at a time,
      // so loop through unread ones
      const unread = notifications.filter(n => !n.opened);
      await Promise.all(unread.map(n => notificationAPI.markAsRead(n.id)));
      setNotifications(prev => prev.map(n => ({ ...n, opened: true })));
    } catch (err) {
      console.error("Error marking all as read", err);
    }
  };

  return (
    <div className="relative">
      <button
        className="relative text-white text-2xl hover:text-teal-300 transition"
        onClick={() => setIsOpen(!isOpen)}
      >
        <IoNotificationsOutline />
        {notifications.some(n => !n.opened) && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full shadow-md">
            {notifications.filter(n => !n.opened).length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 bg-white/90 backdrop-blur-lg rounded-xl shadow-xl border border-white/20 z-50 animate-fadeIn">
          <div className="p-3 border-b border-gray-200 font-bold text-gray-800 flex items-center justify-between">
            Notifications
            {notifications.length > 0 && (
              <button
                className="text-xs text-teal-500 hover:underline"
                onClick={handleMarkAllAsRead}
              >
                Mark all as read
              </button>
            )}
          </div>

          {loading ? (
            <div className="p-4 text-gray-500 text-sm text-center">Loading...</div>
          ) : notifications.length > 0 ? (
            <div className="max-h-60 overflow-y-auto custom-scrollbar">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`p-3 mx-2 my-2 rounded-lg shadow-sm transition cursor-pointer border ${
                    !n.opened
                      ? "bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200"
                      : "bg-white border-gray-200"
                  } hover:shadow-md`}
                  onClick={() => handleMarkAsRead(n.id)}
                >
                  <div className="font-semibold text-gray-800">{n.title || "Notification"}</div>
                  <div className="text-sm text-gray-600">{n.message}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    {n.time || "Just now"}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-gray-500 text-sm text-center">
              No notifications
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Notification;
