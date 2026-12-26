import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Campus Connect",
  description: "Smart Student Portal"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <h2>Campus Connect</h2>

          <div>
            <Link href="/">Home</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/announcements">Announcements</Link>
            <Link href="/students">Students</Link>
            <Link href="/students/manage">Manage Students</Link>
          </div>
        </nav>

        <main>{children}</main>
      </body>
    </html>
  );
}