import { create } from "zustand";

const usePhoneBookStore = create((set) => ({
  phoneBook: [],
  addContact: (name, phoneNumber) =>
    set((state) => ({
      phoneBook: [...state.phoneBook, { id: Date.now(), name, phoneNumber }],
    })),
  deleteContacts: (ids) =>
    set((state) => ({
      phoneBook: state.phoneBook.filter((item) => !ids.includes(item.id)),
    })),
}));

export default usePhoneBookStore;
