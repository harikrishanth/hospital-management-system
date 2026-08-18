import { useState } from "react";
import { NAV_ITEMS, ROLES, roleLabel } from "../../utils/permissions.js";

// Matrix UI: module × role → access toggle. Backed by NAV_ITEMS from
// utils/permissions.js so this mirrors what actually drives the sidebar.
export default function RolePermissionEditor() {
  const roles = Object.values(ROLES).filter((r) => r !== ROLES.PATIENT);
  const [matrix, setMatrix] = useState(() =>
    Object.fromEntries(NAV_ITEMS.map((item) => [item.key, Object.fromEntries(roles.map((r) => [r, item.roles.includes(r)]))]))
  );

  function toggle(itemKey, role) {
    setMatrix((prev) => ({ ...prev, [itemKey]: { ...prev[itemKey], [role]: !prev[itemKey][role] } }));
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Role & permission matrix</h1>
          <p>Control which roles can access each module</p>
        </div>
        <button type="button" className="btn btn-primary">Save changes</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Module</th>
                {roles.map((r) => <th key={r}>{roleLabel(r)}</th>)}
              </tr>
            </thead>
            <tbody>
              {NAV_ITEMS.map((item) => (
                <tr key={item.key}>
                  <td>{item.icon} {item.label}</td>
                  {roles.map((r) => (
                    <td key={r}>
                      <input type="checkbox" checked={matrix[item.key][r]} onChange={() => toggle(item.key, r)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
