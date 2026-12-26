import Link from "next/link";

export default function StudentsLayout({ children }) {
  return (
    <section className="section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">CAMPUS DIRECTORY</p>
          <h1>Students</h1>
        </div>

        <Link className="text-link" href="/courses">
          View Courses →
        </Link>
      </div>

      {children}
    </section>
  );
}