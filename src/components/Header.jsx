import { Plane, RotateCcw } from "lucide-react";
import { NavLink } from "react-router-dom";

function Header({ drones = [], requests = [], onReset }) {
  const availableCount = drones.filter((drone) => drone.status === "available").length;
  const pendingCount = requests.filter((request) => request.status === "pending").length;
  const deliveredCount = requests.filter((request) => request.status === "delivered").length;

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/60 bg-white/70 px-4 py-2.5 shadow-lg shadow-black/5 backdrop-blur-xl backdrop-saturate-150 lg:rounded-full">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
            <Plane size={18} />
          </span>
          <div>
            <p className="font-semibold text-heading">SkyDrop Dispatch</p>
            <p className="text-sm text-ink-muted">Kollupitiya hub · drone parcel delivery</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden items-center gap-2 text-xs font-medium text-ink-muted sm:flex">
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
              {availableCount} available
            </span>
            <span className="rounded-full bg-sunk px-2.5 py-1 text-heading">
              {pendingCount} pending
            </span>
            <span className="rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">
              {deliveredCount} delivered
            </span>
          </div>

          <nav aria-label="Primary" className="flex items-center gap-2">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-brand-600 text-white shadow-sm"
                    : "text-ink-muted hover:bg-sunk hover:text-heading"
                }`
              }
            >
              Dashboard
            </NavLink>
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-muted transition hover:text-heading"
                title="Reset demo data"
              >
                <RotateCcw size={13} />
                Reset demo data
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
