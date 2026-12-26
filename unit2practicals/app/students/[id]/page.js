
export const dynamic = "force-dynamic";

import { notFound } from "next/navigation";

export default async function StudentDetails({ params }) {

  const { id } = await params;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    {
      cache: "no-store"
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch student details");
  }

  const student = await response.json();

  if (!student.id) {
    notFound();
  }

  return (
    <div className="card">

      <h1>Student Details</h1>

      <h2>{student.name}</h2>

      <p><b>ID:</b> {student.id}</p>

      <p><b>Email:</b> {student.email}</p>

      <p><b>Phone:</b> {student.phone}</p>

      <p><b>Website:</b> {student.website}</p>

      <h3>Address</h3>

      <p>Street: {student.address.street}</p>
      <p>City: {student.address.city}</p>
      <p>Zipcode: {student.address.zipcode}</p>

      <h3>Company</h3>

      <p>{student.company.name}</p>

    </div>
  );
}
