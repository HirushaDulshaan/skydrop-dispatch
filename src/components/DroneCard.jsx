import { AlertTriangle, Battery, Package } from "lucide-react";
import { Link } from "react-router-dom";

import StatusPill from "./StatusPill";

// F2 · Show the rest of the drone's details: model, status, battery,
// a low-battery warning and how much it can carry.
// F7 · Link the drone's name to its detail page.
function DroneCard({ drone }) {
  const isLowBattery = drone.battery < 25;

  return (
    <article className="grid content-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm shadow-black/[0.03]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-ink-muted">{drone.id}</p>
          <h3 className="text-xl font-semibold tracking-tight text-heading">
            <Link
              to={`/drones/${drone.id}`}
              className="transition hover:text-brand-600 hover:underline"
            >
              {drone.name}
            </Link>
          </h3>
          <p className="text-sm text-ink-muted">{drone.model}</p>
        </div>
        <StatusPill status={drone.status} />
      </div>

      <div className="grid gap-3">
        <div className="grid gap-1.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-1 text-ink-muted">
              <Battery size={14} />
              Battery
            </span>
            <span className={isLowBattery ? "text-red-600" : "text-heading"}>
              {drone.battery}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-sunk">
            <div
              className={`h-full rounded-full transition-all ${
                isLowBattery ? "bg-red-500" : "bg-brand-600"
              }`}
              style={{ width: `${drone.battery}%` }}
            />
          </div>
          {isLowBattery && (
            <p className="inline-flex items-center gap-1 text-xs font-semibold text-red-600">
              <AlertTriangle size={13} />
              Low battery
            </p>
          )}
        </div>

        <p className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
          <Package size={15} />
          Carries up to {drone.maxLoadKg} kg
        </p>
      </div>
    </article>
  );
}

export default DroneCard;
