import { Link } from "react-router";
import useDocumentTitle from "../hooks/useDocumentTitle";

const NotFoundPage = () => {
  useDocumentTitle("Page not found");

  return (
    <section className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <h1 className="text-5xl font-extrabold tracking-tight">
        This page doesn't exist
      </h1>
      <p className="mt-5 text-lg text-muted">
        The link may be old or mistyped. You can still find everything from the{" "}
        <Link
          to="/"
          className="font-semibold text-accent underline underline-offset-4"
        >
          home page
        </Link>
        .
      </p>
    </section>
  );
};

export default NotFoundPage;
