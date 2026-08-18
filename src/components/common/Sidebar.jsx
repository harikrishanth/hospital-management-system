import { NavLink } from "react-router-dom";
import { useRole } from "../../hooks/useRole.js";
import { navItemsForRole } from "../../utils/permissions.js";

export default function Sidebar({ open = true }) {
  const { role } = useRole();
  const items = navItemsForRole(role);

  return (
    <aside className={`sidebar${open ? " open" : ""}`}>
      <div className="sidebar-brand">
        <span className="mark">H+</span>
        <span>HMS</span>
      </div>
      <nav className="sidebar-nav">
        <ul>
          {items.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.path}
                className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
              >
                <span className="icon">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
