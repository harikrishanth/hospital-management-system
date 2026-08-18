import { useState } from "react";
import DataTable from "../../components/common/DataTable.jsx";
import StatusBadge from "../../components/common/StatusBadge.jsx";
import FormModal from "../../components/common/FormModal.jsx";
import FormField from "../../components/forms/FormField.jsx";
import { roleLabel, ROLES } from "../../utils/permissions.js";

const USERS = [
  { id: "U-01", name: "Ava Reyes", email: "admin@hms.dev", role: ROLES.ADMIN, status: "active" },
  { id: "U-02", name: "Dr. Priya Nair", email: "doctor@hms.dev", role: ROLES.DOCTOR, status: "active" },
  { id: "U-03", name: "Sam Okafor", email: "nurse@hms.dev", role: ROLES.NURSE, status: "active" },
  { id: "U-04", name: "Lena Cho", email: "frontdesk@hms.dev", role: ROLES.FRONTDESK, status: "active" },
];

export default function UserManagement() {
  const [modalOpen, setModalOpen] = useState(false);
  const [users, setUsers] = useState(USERS);
  const [draft, setDraft] = useState({ name: "", email: "", role: ROLES.FRONTDESK });

  const columns = [
    { key: "id", label: "User ID" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "role", label: "Role", render: (row) => roleLabel(row.role) },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  function createUser() {
    setUsers((prev) => [...prev, { id: `U-0${prev.length + 1}`, status: "active", ...draft }]);
    setModalOpen(false);
    setDraft({ name: "", email: "", role: ROLES.FRONTDESK });
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>User management</h1>
          <p>{users.length} accounts</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>+ Invite user</button>
      </div>
      <DataTable columns={columns} data={users} />

      <FormModal open={modalOpen} title="Invite user" onClose={() => setModalOpen(false)} onSubmit={createUser} submitLabel="Send invite">
        <FormField label="Full name" value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} />
        <FormField label="Email" type="email" value={draft.email} onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))} />
        <FormField
          label="Role"
          type="select"
          value={draft.role}
          onChange={(e) => setDraft((d) => ({ ...d, role: e.target.value }))}
          options={Object.values(ROLES).map((r) => ({ value: r, label: roleLabel(r) }))}
        />
      </FormModal>
    </>
  );
}
