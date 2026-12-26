import Link from "next/link";

export default function DashboardPage() {
  return (
    <section className="page">
      <p className="eyebrow">STUDENT PANEL</p>

      <h1>Dashboard Overview</h1>

      <div className="card-grid">
        <div className="card">
          <h3>Total Courses</h3>
          <h1>6</h1>
        </div>

        <div className="card">
          <h3>Attendance</h3>
          <h1>92%</h1>
        </div>

        <div className="card">
          <h3>CGPA</h3>
          <h1>8.7</h1>
        </div>
      </div>

      <div className="button-row">
        <Link className="button" href="/dashboard/profile">
          My Profile
        </Link>

        <Link className="button" href="/dashboard/settings">
          Settings
        </Link>
      </div>
    </section>
  );
}