import { useState } from "react";
import { Search } from "lucide-react";

import DroneCard from "./DroneCard";

const TABS = [
  { id: "all", label: "All" },
  { id: "available", label: "Available" },
  { id: "delivering", label: "Delivering" },
  { id: "charging", label: "Charging" },
];

// F1 · Show every drone, not just the first one.
// F3 · Add tabs to filter the fleet by status.
// S2 · Search drones by name, ignoring capitals and extra spaces.
function FleetList({ drones }) {
  const [selectedTab, setSelectedTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredDrones = drones.filter((drone) => {
    const matchesTab = selectedTab === "all" || drone.status === selectedTab;
    const matchesSearch =
      !normalizedQuery || drone.name.toLowerCase().includes(normalizedQuery);
    return matchesTab && matchesSearch;
  });

  function countForTab(tabId) {
    if (tabId === "all") return drones.length;
    return drones.filter((drone) => drone.status === tabId).length;
  }

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight text-heading">
          Fleet ({drones.length})
        </h2>

        <label className="relative flex items-center">
          <Search size={15} className="pointer-events-none absolute left-3 text-ink-subtle" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search drones by name..."
            className="w-56 rounded-full border border-line bg-white py-1.5 pl-8 pr-3 text-sm transition focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-600/10"
          />
        </label>
      </div>

      <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Filter fleet by status">
        {TABS.map((tab) => {
          const isSelected = selectedTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedTab(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition ${
                isSelected
                  ? "bg-brand-600 text-white shadow-sm"
                  : "border border-line bg-white text-ink-muted hover:text-heading"
              }`}
            >
              {tab.label} ({countForTab(tab.id)})
            </button>
          );
        })}
      </div>

      {filteredDrones.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-line bg-white/60 p-8 text-center text-sm text-ink-muted">
          No drones here right now.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredDrones.map((drone) => (
            <DroneCard key={drone.id} drone={drone} />
          ))}
        </div>
      )}
    </section>
  );
}

export default FleetList;
