import { notFound } from "next/navigation";
import { students, courses } from "../../../data";

export default async function StudentCoursePage({ params }) {
  const { id, courseId } = await params;

  const student = students.find((s) => s.id === id);

  const course = courses.find((c) => c.id === courseId);

  if (!student || !course) {
    notFound();
  }

  return (
    <section className="page">
      <h1>Student Course Details</h1>

      <div className="card">
        <h2>Student Information</h2>

        <p>Name: {student.name}</p>

        <p>Student ID: {student.id}</p>
      </div>

      <div className="card">
        <h2>Course Information</h2>

        <p>Course: {course.name}</p>

        <p>Course ID: {course.id}</p>

        <p>Instructor: {course.instructor}</p>

        <p>Credits: {course.credits}</p>
      </div>
    </section>
  );
}