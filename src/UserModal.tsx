import React from "react";
import { Contact } from "./mockApi";

type UserModalProps = {
  selected: Contact;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSave: () => void;
  onClose: () => void;
};

const UserModal: React.FC<UserModalProps> = ({
  selected,
  onChange,
  onSave,
  onClose,
}) => {
  if (!selected) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          minWidth: 320,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Детали пользователя</h3>
        <div style={{ marginBottom: 12 }}>
          <label>
            ФИО:
            <br />
            <input
              name="name"
              value={selected.name}
              onChange={onChange}
              style={{ width: "100%" }}
            />
          </label>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>
            Email:
            <br />
            <input
              name="email"
              value={selected.email}
              onChange={onChange}
              style={{ width: "100%" }}
            />
          </label>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>
            Tel:
            <br />
            <input
              name="tel"
              value={selected.tel}
              onChange={onChange}
              style={{ width: "100%" }}
            />
          </label>
        </div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button onClick={onSave}>Сохранить</button>
          <button onClick={onClose}>Закрыть</button>
        </div>
      </div>
    </div>
  );
};

export default UserModal;
