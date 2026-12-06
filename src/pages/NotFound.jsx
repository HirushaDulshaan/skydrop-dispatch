import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

// F7 · Shown for any address that doesn't match a route.
function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-heading">No such page</h1>
      <p className="mt-2 text-ink-muted">
        Check the address, or go back to the dashboard.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-cta transition hover:bg-brand-700"
      >
        <ArrowLeft size={16} />
        Back to dashboard
      </Link>
    </main>
  );
}

export default NotFound;
