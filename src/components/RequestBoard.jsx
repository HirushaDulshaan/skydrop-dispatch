import RequestCard from "./RequestCard";

const COLUMNS = [
  { status: "pending", title: "Pending" },
  { status: "assigned", title: "Assigned" },
  { status: "delivered", title: "Delivered" },
];

function RequestColumn({ title, requests, drones, onAssign, onDeliver }) {
  return (
    <div className="grid min-w-0 content-start gap-3 rounded-2xl bg-sunk p-3">
      <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
        {title} ({requests.length})
      </h3>
      {requests.map((request) => (
        <RequestCard
          key={request.id}
          request={request}
          drones={drones}
          onAssign={onAssign}
          onDeliver={onDeliver}
        />
      ))}
    </div>
  );
}

// F5 & F6 · Show Pending, Assigned and Delivered columns with drone assignment
// and mark-delivered actions.
function RequestBoard({ requests, drones, onAssign, onDeliver }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-semibold tracking-tight text-heading">Delivery requests</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {COLUMNS.map((col) => (
          <RequestColumn
            key={col.status}
            title={col.title}
            requests={requests.filter((request) => request.status === col.status)}
            drones={drones}
            onAssign={onAssign}
            onDeliver={onDeliver}
          />
        ))}
      </div>
    </section>
  );
}

export default RequestBoard;
