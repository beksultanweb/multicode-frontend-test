import React from "react";
import { Contact } from "./mockApi";

interface ContactTableProps {
  data: Contact[];
  onRowDoubleClick: (row: Contact) => void;
  onDelete: (id: number) => void;
}

const ContactTable: React.FC<ContactTableProps> = ({
  data,
  onRowDoubleClick,
  onDelete,
}) => (
  <table style={{ width: "100%", borderCollapse: "collapse" }}>
    <thead>
      <tr>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>ФИО</th>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>Email</th>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>Tel</th>
        <th style={{ border: "1px solid #ccc", padding: "8px" }}>Действия</th>
      </tr>
    </thead>
    <tbody>
      {data.map((row) => (
        <tr
          key={row.id}
          onDoubleClick={() => onRowDoubleClick(row)}
          style={{ cursor: "pointer" }}
        >
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>
            {row.name}
          </td>
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>
            {row.email}
          </td>
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>
            {row.tel}
          </td>
          <td style={{ border: "1px solid #ccc", padding: "8px" }}>
            <button onClick={() => onDelete(row.id)}>Удалить</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default ContactTable;
