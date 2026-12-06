import { useState } from "react";

import { areaLabel } from "../data/areas";
import StatusPill from "./StatusPill";

// F5 · Pending requests need a way to pick an available drone and assign it.
// F6 · Assigned requests need the drone's name and a "Mark delivered" button.
function RequestCard({ request, drones = [], onAssign, onDeliver }) {
  const [selectedDroneId, setSelectedDroneId] = useState("");

  const suitableDrones = drones.filter(
    (drone) =>
      drone.status === "available" &&
      drone.battery >= 30 &&
      drone.maxLoadKg >= request.weightKg,
  );

  const assignedDrone = drones.find((drone) => drone.id === request.droneId);

  function handleAssign() {
    if (!selectedDroneId || !onAssign) return;
    onAssign(request.id, selectedDroneId);
    setSelectedDroneId("");
  }

  return (
    <article className="grid min-w-0 gap-2 rounded-xl border border-line bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="font-semibold text-heading">{request.customer}</p>
        <StatusPill status={request.status} />
      </div>
      <p className="text-sm text-ink-muted">
        {areaLabel(request.areaId)} · {request.weightKg} kg
      </p>
      <p className="font-mono text-xs text-ink-subtle">
        {request.id} · requested at {request.createdAt}
      </p>

      {request.status === "pending" && (
        <div className="mt-1 grid gap-2 border-t border-line pt-3">
          {suitableDrones.length === 0 ? (
            <p className="text-xs font-medium text-amber-800">
              No drone can carry this right now.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              <select
                aria-label={`Select drone for ${request.id}`}
                value={selectedDroneId}
                onChange={(e) => setSelectedDroneId(e.target.value)}
                className="min-w-0 flex-1 rounded-lg border border-line bg-white px-2.5 py-1.5 text-xs transition focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15"
              >
                <option value="">Choose drone…</option>
                {suitableDrones.map((drone) => (
                  <option key={drone.id} value={drone.id}>
                    {drone.name} ({drone.battery}%, {drone.maxLoadKg} kg)
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={!selectedDroneId}
                onClick={handleAssign}
                className="rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Assign
              </button>
            </div>
          )}
        </div>
      )}

      {request.status === "assigned" && (
        <div className="mt-1 flex items-center justify-between gap-2 border-t border-line pt-3">
          <p className="text-xs text-ink-muted">
            Drone: <span className="font-semibold text-heading">{assignedDrone?.name ?? "Unknown"}</span>
          </p>
          <button
            type="button"
            onClick={() => onDeliver?.(request.id)}
            className="rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            Mark delivered
          </button>
        </div>
      )}

      {request.status === "delivered" && assignedDrone && (
        <p className="border-t border-line pt-2 text-xs text-ink-muted">
          Delivered by <span className="font-semibold text-heading">{assignedDrone.name}</span>
        </p>
      )}
    </article>
  );
}

export default RequestCard;
