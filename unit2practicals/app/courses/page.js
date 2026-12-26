
const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=6";

export default async function CoursesPage() {
  const response = await fetch(API_URL, {
    cache: "force-cache"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }

  const courses = await response.json();

  return (
    <div>
      <h1>Available Courses</h1>

      {courses.map((course) => {
        return (
          <div key={course.id}>
            <h2>{course.title}</h2>
            <p>{course.body}</p>
            <hr />
          </div>
        );
      })}
    </div>
  );
}
