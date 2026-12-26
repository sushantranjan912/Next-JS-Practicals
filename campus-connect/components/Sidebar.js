import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Dashboard Menu</h3>

      <Link href="/dashboard">Overview</Link>
      <Link href="/dashboard/profile">My Profile</Link>
      <Link href="/dashboard/settings">Settings</Link>
    </aside>
  );
}