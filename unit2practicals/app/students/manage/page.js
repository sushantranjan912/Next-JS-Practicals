
"use client";

import { useState, useEffect } from "react";

export default function ManageStudents() {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // GET - Fetch Students
  useEffect(() => {

    async function getStudents() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch students");
        }

        const data = await response.json();
        setStudents(data);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    }

    getStudents();

  }, []);


  // POST - Add Student
  async function addStudent(e) {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name,
            email: email
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add student");
      }

      const newStudent = await response.json();

      setStudents([...students, newStudent]);

      setName("");
      setEmail("");

      alert("Student added successfully");

    } catch (err) {
      alert(err.message);
    }
  }


  // PUT - Update Complete Student
  async function updateStudent(id) {

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: "Updated Student",
            email: "updated@gmail.com"
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update student");
      }

      const updatedStudent = await response.json();

      setStudents(
        students.map((student) =>
          student.id === id ? updatedStudent : student
        )
      );

      alert("Student updated using PUT");

    } catch (err) {
      alert(err.message);
    }
  }


  // PATCH - Update Only Name
  async function patchStudent(id) {

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: "Patched Student"
          })
        }
      );

      if (!response.ok) {
        throw new Error("Failed to patch student");
      }

      const updatedStudent = await response.json();

      setStudents(
        students.map((student) =>
          student.id === id
            ? { ...student, ...updatedStudent }
            : student
        )
      );

      alert("Student name updated using PATCH");

    } catch (err) {
      alert(err.message);
    }
  }


  // DELETE - Remove Student
  async function deleteStudent(id) {

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete student");
      }

      setStudents(
        students.filter((student) => student.id !== id)
      );

      alert("Student deleted successfully");

    } catch (err) {
      alert(err.message);
    }
  }


  if (loading) {
    return <h2>Loading students...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }


  return (
    <div>

      <h1>Manage Students</h1>

      {/* ADD STUDENT FORM */}

      <h2>Add New Student</h2>

      <form onSubmit={addStudent}>

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Student Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          Add Student
        </button>

      </form>


      {/* STUDENT LIST */}

      <h2>Student List</h2>

      <h3>Total Students: {students.length}</h3>

      {students.map((student) => (

        <div className="card" key={student.id}>

          <h3>{student.name}</h3>

          <p>Email: {student.email}</p>

          <button onClick={() => updateStudent(student.id)}>
            PUT - Update
          </button>

          <button onClick={() => patchStudent(student.id)}>
            PATCH - Update Name
          </button>

          <button onClick={() => deleteStudent(student.id)}>
            DELETE
          </button>

        </div>

      ))}

    </div>
  );
}
