
"use client";

import { useState, useEffect } from "react";

export default function StudentSearch() {

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getStudents() {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await res.json();

      setStudents(data);
      setLoading(false);
    }

    getStudents();
  }, []);

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Search student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>Total Students: {filtered.length}</h3>

      {filtered.map((s) => (
        <div key={s.id}>
          <h2>{s.name}</h2>
          <p>{s.email}</p>
        </div>
      ))}
    </div>
  );
}
