import { useState } from "react";

import { areas } from "../data/areas";

const INITIAL_FORM = {
  customer: "",
  areaId: "",
  weightKg: "",
};

// F4 · Make this form work: controlled inputs, one change handler,
// no page reload, a weight check, then call onCreate.
function RequestForm({ onCreate }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.customer.trim()) {
      setError("Please enter a customer name.");
      return;
    }

    if (!form.areaId) {
      setError("Please choose a delivery area.");
      return;
    }

    const weight = Number(form.weightKg);
    if (form.weightKg === "" || Number.isNaN(weight) || weight < 0.1 || weight > 8) {
      setError("Parcel weight must be between 0.1 and 8 kg.");
      return;
    }

    setError("");
    onCreate({
      customer: form.customer,
      areaId: form.areaId,
      weightKg: weight,
    });
    setForm(INITIAL_FORM);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid content-start gap-4 rounded-2xl border border-line bg-white p-6"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-heading">New delivery request</h2>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
        >
          {error}
        </p>
      )}

      <label className="grid gap-1.5 text-sm font-semibold">
        Customer
        <input
          name="customer"
          value={form.customer}
          onChange={handleChange}
          className="rounded-lg border border-line bg-white px-3 py-2.5 font-normal transition focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-600/10"
          placeholder="Who is it for?"
        />
      </label>

      <label className="grid gap-1.5 text-sm font-semibold">
        Area
        <select
          name="areaId"
          value={form.areaId}
          onChange={handleChange}
          className="rounded-lg border border-line bg-white px-3 py-2.5 font-normal transition focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-600/10"
        >
          <option value="">Choose an area</option>
          {areas.map((area) => (
            <option key={area.id} value={area.id}>
              {area.label}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-semibold">
        Parcel weight (kg)
        <input
          name="weightKg"
          type="number"
          step="0.1"
          value={form.weightKg}
          onChange={handleChange}
          className="rounded-lg border border-line bg-white px-3 py-2.5 font-normal transition focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-600/10"
          placeholder="e.g. 1.5"
        />
      </label>

      <button
        type="submit"
        className="rounded-full bg-brand-600 px-5 py-3 font-semibold text-white shadow-cta transition hover:bg-brand-700 hover:shadow-cta-hover"
      >
        Add request
      </button>
    </form>
  );
}

export default RequestForm;
