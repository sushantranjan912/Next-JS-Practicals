import { notFound } from "next/navigation";
import { students } from "../../data";

export default async function AttendancePage({ params }) {
  const { id } = await params;

  const student = students.find((s) => s.id === id);

  if (!student) {
    notFound();
  }

  return (
    <section className="page">
      <h1>Attendance Details</h1>

      <div className="card">
        <h2>{student.name}</h2>

        <h1>{student.attendance}%</h1>

        <p>Total attendance percentage</p>

        <p>Student ID: {student.id}</p>
      </div>
    </section>
  );
}