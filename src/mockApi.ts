export type Contact = {
  id: number;
  name: string;
  email: string;
  tel: string;
};

let mockData: Contact[] = [
  {
    id: 1,
    name: "Иванов Иван",
    email: "ivanov@mail.com",
    tel: "+7 777 111 2233",
  },
  {
    id: 2,
    name: "Петров Петр",
    email: "petrov@mail.com",
    tel: "+7 777 222 3344",
  },
  {
    id: 3,
    name: "Сидорова Анна",
    email: "sidorova@mail.com",
    tel: "+7 777 333 4455",
  },
];

export function mockGetContacts(): Promise<Contact[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...mockData]), 300);
  });
}

export function mockAddContact(contact: Omit<Contact, "id">): Promise<Contact> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newContact: Contact = { ...contact, id: Date.now() };
      mockData.push(newContact);
      resolve(newContact);
    }, 300);
  });
}

export function mockDeleteContact(id: number): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockData = mockData.filter((c) => c.id !== id);
      resolve(id);
    }, 300);
  });
}
