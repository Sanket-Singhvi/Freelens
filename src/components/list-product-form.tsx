"use client";

import { FormEvent, useState } from "react";

const categoryOptions = ["Camera", "Lens", "Drone", "Gimbal", "Lighting", "Audio", "Support"];

export function ListProductForm() {
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name");

    setSuccessMessage(`\"${String(name)}\" added to mock listing queue.`);
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-sky-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">List a Product</h2>
      <p className="mt-1 text-sm text-slate-600">No database yet, this form simulates listing workflow.</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <input
          required
          name="name"
          placeholder="Product name"
          className="w-full rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-slate-700 outline-none ring-sky-300/50 placeholder:text-slate-400 focus:ring"
        />
        <select
          name="category"
          className="w-full rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-slate-700 outline-none ring-sky-300/50 focus:ring"
          defaultValue="Camera"
        >
          {categoryOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <input
          required
          name="rate"
          type="number"
          min={100}
          placeholder="Day rate (INR)"
          className="w-full rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-slate-700 outline-none ring-sky-300/50 placeholder:text-slate-400 focus:ring"
        />
      </div>
      <button
        type="submit"
        className="mt-4 rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
      >
        Submit Product
      </button>
      {successMessage ? <p className="mt-3 text-sm text-emerald-700">{successMessage}</p> : null}
    </form>
  );
}
