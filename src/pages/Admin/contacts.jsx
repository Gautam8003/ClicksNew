import React, { useEffect, useState } from "react";
import { ref, onValue, remove } from "firebase/database";
import { db } from "../../../backend/firebase";
import './contacts.css';

export default function Contacts() {
  const [contacts, setContacts] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const contactsRef = ref(db, "contacts");

    const unsubscribe = onValue(contactsRef, (snapshot) => {
      const data = snapshot.val();
      setContacts(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (key) => {
    const contactRef = ref(db, `contacts/${key}`);
    await remove(contactRef);
  };

  if (loading) {
    return <p>Loading contacts...</p>;
  }

  if (!contacts || Object.keys(contacts).length === 0) {
    return <p className="no-contacts">No contacts found.</p>;
  }

  const sortedContacts = Object.entries(contacts).sort(
    ([, a], [, b]) => new Date(a.createdAt) - new Date(b.createdAt)
  );

  return (
    <div id="contacts-container">
      <div className="count-banner">
        Total Contacts: <span>{sortedContacts.length}</span>
      </div>
      {sortedContacts.map(([key, contact], index) => (
        <div key={key} className="contact-card">
          <div className="contact-header">
            <span className="contact-serial">#{index + 1}</span>
            <span className="contact-name">👤 {contact.name}</span>
          </div>
          <div className="contact-body">
            <p><strong>Email:</strong> {contact.email}</p>
            <p><strong>Query:</strong> {contact.query}</p>
            <p className="contact-meta">
              Created: {new Date(contact.createdAt).toLocaleString()}
            </p>
            <button onClick={() => handleDelete(key)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}