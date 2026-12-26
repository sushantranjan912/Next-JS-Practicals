import Link from "next/link";
import { students } from "./data";

export default function StudentsPage() {
  return (
    <div className="card-grid">
      {students.map((student) => (
        <article className="card" key={student.id}>
          <span className="tag">
            ID: {student.id}
          </span>

          <h2>{student.name}</h2>

          <p>{student.department}</p>

          <p>Semester: {student.semester}</p>

          <Link
            className="text-link"
            href={`/students/${student.id}`}
          >
            View Profile →
          </Link>
        </article>
      ))}
    </div>
  );
}