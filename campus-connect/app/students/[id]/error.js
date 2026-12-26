"use client";

export default function StudentError({ error, reset }) {
  return (
    <div className="error-panel">
      <h2>Student Details Error</h2>

      <p>
        {error?.message || "Unable to load student details."}
      </p>

      <button
        className="button"
        onClick={() => reset()}
      >
        Retry
      </button>
    </div>
  );
}