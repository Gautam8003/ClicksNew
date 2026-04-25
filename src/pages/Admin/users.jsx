import React, { useEffect, useState } from "react";
import { ref, onValue, remove } from "firebase/database";
import { db } from "../../../backend/firebase";
import './users.css';

export default function Users() {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usersRef = ref(db, "users");

    const unsubscribe = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      setUsers(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (uid) => {
    const userRef = ref(db, `users/${uid}`);
    await remove(userRef);
  };

  if (loading) {
    return <p>Loading users...</p>;
  }

  if (!users || Object.keys(users).length === 0) {
    return <p className="no-users">No users found.</p>;
  }

  const sortedUsers = Object.entries(users).sort(
    ([, a], [, b]) => a.username?.localeCompare(b.username)
  );

  return (
  <div id="users-container">
    <div className="count-banner">
      Total Users: <span>{sortedUsers.length}</span>
    </div>
    <div className="user-cards-wrapper">
      {sortedUsers.map(([uid, user], index) => (
        <div key={uid} className="user-card">
          ...
        </div>
      ))}
    </div>
  </div>
);
}