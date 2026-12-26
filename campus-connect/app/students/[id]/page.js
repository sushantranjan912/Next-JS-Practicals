import Link from "next/link";
import { notFound } from "next/navigation";
import { students } from "../data";

export default async function StudentDetails({ params }) {
  const { id } = await params;

  const student = students.find((s) => s.id === id);

  if (!student) {
    notFound();
  }

  return (
    <section className="page">
      <span className="tag">Student ID: {student.id}</span>

      <h1>{student.name}</h1>

      <div className="card">
        <p><strong>Email:</strong> {student.email}</p>

        <p><strong>Department:</strong> {student.department}</p>

        <p><strong>Semester:</strong> {student.semester}</p>

        <p><strong>Attendance:</strong> {student.attendance}%</p>

        <p><strong>CGPA:</strong> {student.cgpa}</p>
      </div>

      <div className="button-row">
        <Link
          className="button"
          href={`/students/${id}/attendance`}
        >
          Attendance
        </Link>

        <Link
          className="button"
          href={`/students/${id}/results`}
        >
          Results
        </Link>

        <Link
          className="button"
          href={`/students/${id}/courses/CS101`}
        >
          View Course
        </Link>
      </div>
    </section>
  );
}