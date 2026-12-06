import { AlertTriangle, ArrowLeft, Battery, Package } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import StatusPill from "../components/StatusPill";
import { areaLabel } from "../data/areas";

// F7 · A page for one drone at /drones/:droneId.
// Read droneId from the URL, find the drone, and show its details and its
// deliveries. If no drone has that id, say so.
function DronePage({ drones, requests }) {
  const { droneId } = useParams();
  const drone = drones.find((item) => item.id === droneId);

  if (!drone) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="rounded-2xl border border-line bg-white p-8 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-heading">
            No drone with ID &ldquo;{droneId}&rdquo;
          </h1>
          <p className="mt-2 text-ink-muted">
            We couldn&apos;t find a drone matching that identifier in the fleet.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-cta transition hover:bg-brand-700"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  const droneRequests = requests.filter((request) => request.droneId === drone.id);
  const isLowBattery = drone.battery < 25;

  return (
    <main className="mx-auto grid max-w-3xl gap-8 px-6 py-10">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline"
        >
          <ArrowLeft size={15} />
          Back to dashboard
        </Link>
      </div>

      <section className="grid gap-6 rounded-2xl border border-line bg-white p-6 shadow-sm shadow-black/[0.03]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-ink-muted">{drone.id}</p>
            <h1 className="text-3xl font-semibold tracking-tight text-heading">{drone.name}</h1>
            <p className="text-ink-muted">{drone.model}</p>
          </div>
          <StatusPill status={drone.status} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2 rounded-xl bg-sunk p-4">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span className="inline-flex items-center gap-1.5 text-ink-muted">
                <Battery size={16} />
                Battery
              </span>
              <span className={isLowBattery ? "text-red-600" : "text-heading"}>
                {drone.battery}%
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white">
              <div
                className={`h-full rounded-full ${isLowBattery ? "bg-red-500" : "bg-brand-600"}`}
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

          <div className="grid content-center gap-1 rounded-xl bg-sunk p-4">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted">
              <Package size={16} />
              Payload capacity
            </span>
            <p className="text-lg font-semibold text-heading">Carries up to {drone.maxLoadKg} kg</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4">
        <h2 className="text-xl font-semibold tracking-tight text-heading">
          Assigned &amp; completed deliveries ({droneRequests.length})
        </h2>

        {droneRequests.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line bg-white/60 p-6 text-center text-sm text-ink-muted">
            This drone hasn&apos;t carried any requests yet.
          </p>
        ) : (
          <div className="grid gap-3">
            {droneRequests.map((request) => (
              <article
                key={request.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white p-4"
              >
                <div>
                  <p className="font-semibold text-heading">{request.customer}</p>
                  <p className="text-sm text-ink-muted">
                    {areaLabel(request.areaId)} · {request.weightKg} kg
                  </p>
                  <p className="font-mono text-xs text-ink-subtle">
                    {request.id} · requested at {request.createdAt}
                  </p>
                </div>
                <StatusPill status={request.status} />
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default DronePage;
