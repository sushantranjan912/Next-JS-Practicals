import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero">
      <p className="eyebrow">YOUR CAMPUS, CONNECTED</p>

      <h1>Welcome to CampusConnect</h1>

      <p className="hero-copy">
        A simple student portal to explore student profiles,
        courses, academic progress and your personal dashboard.
      </p>

      <div className="button-row">
        <Link className="button" href="/students">
          Explore Students
        </Link>

        <Link className="button button-light" href="/courses">
          Browse Courses
        </Link>
      </div>

      <div className="feature-grid">
        <article className="card">
          <h3>Student Directory</h3>
          <p>View student information and academic details.</p>
        </article>

        <article className="card">
          <h3>Course Catalog</h3>
          <p>Explore courses and instructors.</p>
        </article>

        <article className="card">
          <h3>Dashboard</h3>
          <p>Manage your profile and settings.</p>
        </article>
      </div>
    </section>
  );
}