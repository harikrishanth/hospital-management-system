import { createContext, useCallback, useMemo, useState } from "react";

export const NotificationContext = createContext(null);

let toastId = 0;

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Lab report ready", body: "CBC results for bed 12A are ready to review.", read: false, createdAt: new Date().toISOString() },
    { id: 2, title: "Low stock alert", body: "Amoxicillin 500mg is below reorder threshold.", read: false, createdAt: new Date().toISOString() },
    { id: 3, title: "Shift roster published", body: "Next week's nursing roster is now live.", read: true, createdAt: new Date().toISOString() },
  ]);
  const [toasts, setToasts] = useState([]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const addNotification = useCallback((notification) => {
    setNotifications((prev) => [{ id: Date.now(), read: false, createdAt: new Date().toISOString(), ...notification }, ...prev]);
  }, []);

  const markRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, variant = "default") => {
      const id = ++toastId;
      setToasts((prev) => [...prev, { id, message, variant }]);
      setTimeout(() => removeToast(id), 3500);
    },
    [removeToast]
  );

  const value = useMemo(
    () => ({ notifications, unreadCount, addNotification, markRead, markAllRead, toasts, addToast, removeToast }),
    [notifications, unreadCount, toasts, addNotification, markRead, markAllRead, addToast, removeToast]
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}
