import { useState } from 'react';
import { ContactForm } from './components/ContactForm/ContactForm';
import { ContactList } from './components/ContactList/ContactList';
import './App.css';
import { Filter } from './components/Filter/Filter';
import { useLocalSrorage } from './components/Hook/useLocalSrorage';

export const App = () => {
  const [contacts, setContacts] = useLocalSrorage('contacts', []);
  const [filterData, setFilterData] = useState('');

  const handleAddContact = (name, number) => {
    const findContact = contacts.find(
      (contact) =>
        contact.name.toLowerCase() === name.toLowerCase() ||
        contact.number.toLowerCase() === number.toLowerCase()
    );
    if (findContact) {
      alert(`${name} is already in contacts`);
      return;
    }

    setContacts([...contacts, { id: crypto.randomUUID(), name, number }]);
  };

  const handleFilter = (e) => {
    setFilterData(e.target.value);
  };

  const getfilteredContacts = () => {
    const filteredContacts = contacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(filterData.toLowerCase()) ||
        contact.number.toLowerCase().includes(filterData.toLowerCase())
    );

    return filteredContacts;
  };

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };

  return (
    <div className="container">
      <h1 className="title">Phonebook</h1>
      <ContactForm handleAddContact={handleAddContact} />
      <h2 className="title">Contacts</h2>
      <Filter state={filterData} handleFilter={handleFilter} />
      <ContactList
        filteredData={getfilteredContacts()}
        handleDelete={handleDelete}
      />
    </div>
  );
};
