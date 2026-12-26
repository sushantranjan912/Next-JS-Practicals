const API_URL="https://jsonplaceholder.typicode.com/posts";
export async function generateStaticParams(){
    const response=await fetch(`${API_URL}?_limit=6`);
    const courses=await response.json();
    return courses.map((course)=>({
        id:String(course.id)

}));
}

export default async function CourseDetails({ params }) {
  const { id } = await params;

  const response = await fetch(`${API_URL}/${id}`, {
    cache: "force-cache"
  });

  if (!response.ok) {
    return <h1>Course not found</h1>;
  }

  const course = await response.json();

  return (
    <div>
      <h1>Course Details</h1>
      <h2>{course.title}</h2>
      <p>{course.body}</p>
      <p>Course ID: {course.id}</p>
    </div>
  );
}

