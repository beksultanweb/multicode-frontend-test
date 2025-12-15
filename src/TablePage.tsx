import React, { useEffect, useState } from "react";
import { mockGetContacts, mockAddContact, Contact } from "./mockApi.ts";
import { useSearchParams } from "react-router-dom";
import UserModal from "./UserModal.tsx";
import { AddForm } from "./schemas/contactSchema.ts";
import AddContactForm from "./AddContactForm.tsx";
import ContactTable from "./ContactTable.tsx";

const TablePage: React.FC = () => {
  const [data, setData] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState<Contact | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const handleAddContact = (values: AddForm) => {
    mockAddContact(values).then((newContact) => {
      setData((prev) => [...prev, newContact]);
    });
    setSelected(null);
  };

  const handleDelete = (id: number) => {
    setData((prev) => prev.filter((row) => row.id !== id));
    if (selected && selected.id === id) {
      setModalOpen(false);
      setSelected(null);
    }
  };

  const handleRowDoubleClick = (row: Contact) => {
    setSelected(row);
    setModalOpen(true);
    setSearchParams({ modal: String(row.id) });
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setSelected(null);
    setSearchParams({});
  };

  const handleModalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSelected((prev) => (prev ? { ...prev, [name]: value } : null));
  };

  const handleModalSave = () => {
    setData((prev) =>
      prev.map((row) => (row.id === selected?.id ? (selected as Contact) : row))
    );

    setModalOpen(false);
    setSearchParams({});
  };

  useEffect(() => {
    setLoading(true);
    mockGetContacts().then((contacts) => {
      setData(contacts);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const modalId = searchParams.get("modal");
    if (modalId) {
      const found = data.find((row) => String(row.id) === String(modalId));
      if (found) {
        setSelected(found);
        setModalOpen(true);
      } else {
        setModalOpen(false);
        setSelected(null);
      }
    } else {
      setModalOpen(false);
      setSelected(null);
    }
  }, [searchParams, data]);

  return (
    <div style={{ maxWidth: 700, margin: "2rem auto" }}>
      <h2>Таблица пользователей</h2>

      <AddContactForm onAdd={handleAddContact} />

      {loading ? (
        <div>Загрузка...</div>
      ) : (
        <ContactTable
          data={data}
          onRowDoubleClick={handleRowDoubleClick}
          onDelete={handleDelete}
        />
      )}

      {modalOpen && selected && (
        <UserModal
          selected={selected}
          onChange={handleModalChange}
          onSave={handleModalSave}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
};

export default TablePage;
