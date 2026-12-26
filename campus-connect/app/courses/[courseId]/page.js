import Link from "next/link";
import { notFound } from "next/navigation";
import { courses } from "../../students/data";

export default async function CourseDetails({ params }) {
  const { courseId } = await params;

  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    notFound();
  }

  return (
    <section className="page">
      <span className="tag">{course.id}</span>

      <h1>{course.name}</h1>

      <div className="card">
        <p><strong>Instructor:</strong> {course.instructor}</p>

        <p><strong>Credits:</strong> {course.credits}</p>

        <p><strong>Description:</strong> {course.description}</p>
      </div>

      <Link className="text-link" href="/courses">
        ← Back to Courses
      </Link>
    </section>
  );
}