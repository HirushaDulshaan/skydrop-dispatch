import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";

import { initialDrones } from "./data/drones";
import { initialRequests } from "./data/requests";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import DronePage from "./pages/DronePage";
import NotFound from "./pages/NotFound";

const DRONES_STORAGE_KEY = "skydrop.drones";
const REQUESTS_STORAGE_KEY = "skydrop.requests";

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function formatCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

function App() {
  // F8 · Load saved data on start, save it with useEffect when it changes,
  // and keep the tab title showing the pending count.
  const [drones, setDrones] = useState(() => loadFromStorage(DRONES_STORAGE_KEY, initialDrones));
  const [requests, setRequests] = useState(() =>
    loadFromStorage(REQUESTS_STORAGE_KEY, initialRequests),
  );

  useEffect(() => {
    localStorage.setItem(DRONES_STORAGE_KEY, JSON.stringify(drones));
  }, [drones]);

  useEffect(() => {
    localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(requests));
  }, [requests]);

  const pendingCount = requests.filter((request) => request.status === "pending").length;

  useEffect(() => {
    document.title = `SkyDrop · ${pendingCount} pending`;
  }, [pendingCount]);

  // F4 · Add a new delivery request to the list.
  function addRequest({ customer, areaId, weightKg }) {
    setRequests((prev) => {
      const maxNum = prev.reduce((max, req) => {
        const num = Number.parseInt(req.id.replace("REQ-", ""), 10);
        return Number.isNaN(num) ? max : Math.max(max, num);
      }, 100);
      const nextRequest = {
        id: `REQ-${maxNum + 1}`,
        customer: customer.trim(),
        areaId,
        weightKg: Number(weightKg),
        status: "pending",
        droneId: null,
        createdAt: formatCurrentTime(),
      };
      return [...prev, nextRequest];
    });
  }

  // F5 · Assign a drone to a pending request.
  function assignDrone(requestId, droneId) {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId ? { ...request, status: "assigned", droneId } : request,
      ),
    );
    setDrones((prev) =>
      prev.map((drone) => (drone.id === droneId ? { ...drone, status: "delivering" } : drone)),
    );
  }

  // F6 · Mark an assigned request as delivered.
  function markDelivered(requestId) {
    const target = requests.find((request) => request.id === requestId);
    if (!target) return;

    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId ? { ...request, status: "delivered" } : request,
      ),
    );

    if (target.droneId) {
      setDrones((prev) =>
        prev.map((drone) =>
          drone.id === target.droneId
            ? { ...drone, status: "available", battery: Math.max(0, drone.battery - 15) }
            : drone,
        ),
      );
    }
  }

  // S3 · Reset saved data back to the starting drones and requests.
  function resetDemoData() {
    localStorage.removeItem(DRONES_STORAGE_KEY);
    localStorage.removeItem(REQUESTS_STORAGE_KEY);
    setDrones(initialDrones);
    setRequests(initialRequests);
  }

  // F7 · Routes: "/", "/drones/:droneId" and "*".
  return (
    <div className="min-h-screen">
      <Header drones={drones} requests={requests} onReset={resetDemoData} />
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              drones={drones}
              requests={requests}
              onCreate={addRequest}
              onAssign={assignDrone}
              onDeliver={markDelivered}
            />
          }
        />
        <Route
          path="/drones/:droneId"
          element={<DronePage drones={drones} requests={requests} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
