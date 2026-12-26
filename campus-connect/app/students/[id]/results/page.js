import { notFound } from "next/navigation";
import { students } from "../../data";

export default async function ResultsPage({ params }) {
  const { id } = await params;

  const student = students.find((s) => s.id === id);

  if (!student) {
    notFound();
  }

  return (
    <section className="page">
      <h1>Academic Results</h1>

      <div className="card">
        <h2>{student.name}</h2>

        <p>Student ID: {student.id}</p>

        <h1>CGPA: {student.cgpa}</h1>

        <p>Semester: {student.semester}</p>

        <p>Department: {student.department}</p>
      </div>
    </section>
  );
}