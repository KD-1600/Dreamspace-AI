"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Project = {
  id: string;
  title: string;
};

export default function BudgetPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");

  const [landArea, setLandArea] = useState("");
  const [builtUpArea, setBuiltUpArea] = useState("");
  const [materialCost, setMaterialCost] = useState("");
  const [laborCost, setLaborCost] = useState("");
  const [otherCost, setOtherCost] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch("/api/projects");
        const data = await response.json();

        const projectList = Array.isArray(data)
          ? data
          : data.projects || [];

        setProjects(projectList);

        if (projectList.length > 0) {
          setSelectedProjectId(projectList[0].id);
        }
      } catch {
        setError("Unable to load your projects.");
      }
    }

    fetchProjects();
  }, []);

  const totalCost =
    (Number(materialCost) || 0) +
    (Number(laborCost) || 0) +
    (Number(otherCost) || 0);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  async function saveBudget() {
    setError("");
    setMessage("");

    if (!selectedProjectId) {
      setError("Please select a project.");
      return;
    }

    if (
      !landArea ||
      !builtUpArea ||
      !materialCost ||
      !laborCost
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (
      [landArea, builtUpArea, materialCost, laborCost, otherCost]
        .some((value) => Number(value) < 0 || !Number.isFinite(Number(value)))
    ) {
      setError("Please enter valid non-negative numbers.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/budget", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId: selectedProjectId,
          landArea: Number(landArea),
          builtUpArea: Number(builtUpArea),
          materialCost: Number(materialCost),
          laborCost: Number(laborCost),
          otherCost: Number(otherCost) || 0,
          notes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to save budget.");
      }

      setMessage("Budget estimate saved successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <Link
        href="/dashboard"
        className="inline-block bg-[#26352b] text-white px-5 py-2 rounded-lg mb-5 hover:bg-[#3b5141]"
      >
        ← Back to Dashboard
      </Link>
      <div className="mx-auto max-w-4xl">

        <a
          href="/dashboard"
          className="font-semibold text-purple-700 hover:underline"
        >
          ← Back to Dashboard
        </a>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Construction Budget Estimator
        </h1>

        <p className="mt-2 text-gray-600">
          Estimate and manage your home construction expenses.
        </p>

        <div className="mt-8 rounded-2xl bg-white p-8 shadow-sm">

          <h2 className="text-xl font-bold text-gray-800">
            Project Details
          </h2>

          <label className="mb-2 mt-6 block font-semibold">
            Select Project
          </label>

          <select
            value={selectedProjectId}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="w-full rounded-xl border border-gray-300 p-3"
          >
            <option value="">Select a project</option>

            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.title}
              </option>
            ))}
          </select>

          <h2 className="mt-8 text-xl font-bold text-gray-800">
            Area Details
          </h2>

          <div className="mt-5 grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-semibold">
                Land Area (sq. ft.)
              </label>

              <input
                type="number"
                min="0"
                value={landArea}
                onChange={(e) => setLandArea(e.target.value)}
                placeholder="Example: 1200"
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Built-up Area (sq. ft.)
              </label>

              <input
                type="number"
                min="0"
                value={builtUpArea}
                onChange={(e) => setBuiltUpArea(e.target.value)}
                placeholder="Example: 1000"
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

          </div>

          <h2 className="mt-8 text-xl font-bold text-gray-800">
            Construction Expenses
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Enter your estimated expenses in Indian Rupees.
          </p>

          <div className="mt-5 grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-semibold">
                Material Cost (₹)
              </label>

              <input
                type="number"
                min="0"
                value={materialCost}
                onChange={(e) => setMaterialCost(e.target.value)}
                placeholder="Example: 800000"
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Labour Cost (₹)
              </label>

              <input
                type="number"
                min="0"
                value={laborCost}
                onChange={(e) => setLaborCost(e.target.value)}
                placeholder="Example: 300000"
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold">
                Other Expenses (₹)
              </label>

              <input
                type="number"
                min="0"
                value={otherCost}
                onChange={(e) => setOtherCost(e.target.value)}
                placeholder="Example: 100000"
                className="w-full rounded-xl border border-gray-300 p-3"
              />
            </div>

          </div>

          <div className="mt-8">
            <label className="mb-2 block font-semibold">
              Additional Notes
            </label>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add any additional budget details..."
              rows={4}
              className="w-full rounded-xl border border-gray-300 p-3"
            />
          </div>

          <div className="mt-8 rounded-xl bg-purple-50 p-6">

            <p className="text-sm font-semibold text-purple-700">
              Estimated Total Construction Cost
            </p>

            <h2 className="mt-2 text-3xl font-bold text-purple-900">
              {formatCurrency(totalCost)}
            </h2>

            <div className="mt-4 space-y-2 text-sm text-gray-700">
              <p>Material: {formatCurrency(Number(materialCost) || 0)}</p>
              <p>Labour: {formatCurrency(Number(laborCost) || 0)}</p>
              <p>Other: {formatCurrency(Number(otherCost) || 0)}</p>
            </div>

          </div>

          {error && (
            <p className="mt-5 rounded-lg bg-red-100 p-3 text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p className="mt-5 rounded-lg bg-green-100 p-3 text-green-700">
              {message}
            </p>
          )}

          <button
            onClick={saveBudget}
            disabled={loading}
            className="mt-8 w-full rounded-xl bg-purple-700 px-6 py-4 font-bold text-white transition hover:bg-purple-800 disabled:opacity-50"
          >
            {loading ? "Saving Budget..." : "Save Budget Estimate"}
          </button>

        </div>
      </div>
    </main>
  );
}