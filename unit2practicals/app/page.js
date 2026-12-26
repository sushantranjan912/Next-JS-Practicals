import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome to Campus Connect</h1>

      <p>
        Smart Student Portal built using Next.js.
      </p>

      <div className="card">
        <h2>Student Dashboard</h2>
        <p>View student information and statistics.</p>
        <Link href="/dashboard">Open Dashboard</Link>
      </div>

      <div className="card">
        <h2>Courses</h2>
        <p>Explore available courses.</p>
        <Link href="/courses">View Courses</Link>
      </div>

      <div className="card">
        <h2>Announcements</h2>
        <p>View the latest announcements.</p>
        <Link href="/announcements">View Announcements</Link>
      </div>

      <div className="card">
        <h2>Students</h2>
        <p>Search and manage students.</p>
        <Link href="/students">View Students</Link>
      </div>
    </div>
  );
}