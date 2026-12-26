"use client";

export default function StudentsError({ error, reset }) {
  return (
    <div className="error-panel">
      <h2>Unable to load students</h2>

      <p>
        {error?.message || "Something went wrong."}
      </p>

      <button
        className="button"
        onClick={() => reset()}
      >
        Try Again
      </button>
    </div>
  );
}