import Link from "next/link";
import { courses } from "../students/data";

export default function CoursesPage() {
  return (
    <section className="page">
      <p className="eyebrow">COURSE CATALOG</p>

      <h1>Available Courses</h1>

      <div className="card-grid">
        {courses.map((course) => (
          <article className="card" key={course.id}>
            <span className="tag">{course.id}</span>

            <h2>{course.name}</h2>

            <p>Instructor: {course.instructor}</p>

            <p>Credits: {course.credits}</p>

            <Link
              className="text-link"
              href={`/courses/${course.id}`}
            >
              View Details →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}