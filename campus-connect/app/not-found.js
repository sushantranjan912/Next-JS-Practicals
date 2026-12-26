import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for does not exist.
      </p>

      <Link className="button" href="/">
        Go to Home
      </Link>
    </section>
  );
}