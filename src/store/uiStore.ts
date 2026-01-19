import { create } from "zustand";

/**
 * UI Store - Example store for UI state management
 * No persist middleware - state resets on page reload
 */

interface UIState {
  // State
  sidebarOpen: boolean;
  theme: "light" | "dark" | "system";
  notifications: Array<{
    id: string;
    message: string;
    type: "success" | "error" | "info" | "warning";
  }>;

  // Actions
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
  addNotification: (
    message: string,
    type: "success" | "error" | "info" | "warning"
  ) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Initial state
  sidebarOpen: false,
  theme: "system",
  notifications: [],

  // Actions
  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  setSidebarOpen: (open) =>
    set({
      sidebarOpen: open,
    }),

  setTheme: (theme) =>
    set({
      theme,
    }),

  addNotification: (message, type) =>
    set((state) => ({
      notifications: [
        ...state.notifications,
        {
          id: Date.now().toString(),
          message,
          type,
        },
      ],
    })),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  clearNotifications: () =>
    set({
      notifications: [],
    }),
}));

/**
 * Usage example:
 *
 * // In a component
 * import { useUIStore } from '@/store/uiStore';
 *
 * function Header() {
 *   const { sidebarOpen, toggleSidebar, theme, setTheme } = useUIStore();
 *
 *   return (
 *     <header>
 *       <button onClick={toggleSidebar}>
 *         {sidebarOpen ? 'Close' : 'Open'} Menu
 *       </button>
 *       <select value={theme} onChange={(e) => setTheme(e.target.value)}>
 *         <option value="light">Light</option>
 *         <option value="dark">Dark</option>
 *         <option value="system">System</option>
 *       </select>
 *     </header>
 *   );
 * }
 */
