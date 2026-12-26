"use client";

import { useRouter } from "next/navigation";

export default function NavigationControls() {
  const router = useRouter();

  return (
    <div className="navigation-controls">
      <button onClick={() => router.push("/")}>
        Home
      </button>

      <button onClick={() => router.push("/courses")}>
        Courses
      </button>

      <button onClick={() => router.replace("/about")}>
        About
      </button>

      <button onClick={() => router.back()}>
        Back
      </button>

      <button onClick={() => router.forward()}>
        Forward
      </button>

      <button onClick={() => router.refresh()}>
        Refresh
      </button>
    </div>
  );
}