import { Link, useLocation } from "react-router-dom";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Sidebar עם רשימת עמודים
 * תמיכה ב-Mobile (drawer) וב-Desktop (collapse)
 * TODO: להוסיף אייקונים בעתיד
 */
function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Dashboard" },
    { path: "/flight-controller", label: "Flight Controller" },
    { path: "/flight-map", label: "Flight Map" },
    { path: "/ground-station", label: "Ground Control Station" },
    { path: "/modem", label: "Modem" },
    { path: "/camera", label: "Camera" },
    { path: "/networks", label: "Networks" },
    { path: "/users", label: "Users" },
    { path: "/application", label: "Application" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden top-16"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-16 left-0 h-[calc(100vh-4rem)] 
          w-64 bg-card border-r border-border
          transform transition-transform duration-300 z-50
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          lg:static lg:z-auto
        `}
      >
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => {
                // Close sidebar on mobile when clicking a link
                if (window.innerWidth < 1024) {
                  onClose();
                }
              }}
              className={`
                block px-4 py-3 rounded-xl
                transition-all duration-200
                ${
                  isActive(item.path)
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground"
                }
              `}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
