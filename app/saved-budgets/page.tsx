"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type Budget = {
id: string;
currency: string;
landArea: number;
builtUpArea: number;
materialCost: number;
laborCost: number;
otherCost: number;
totalCost: number;
notes: string | null;
createdAt: string;
};

function SavedBudgetsContent() {
const searchParams = useSearchParams();
const projectId = searchParams.get("projectId");

const [budgets, setBudgets] = useState<Budget[]>([]);
const [projectTitle, setProjectTitle] = useState("");
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

const formatCurrency = (amount: number) =>
new Intl.NumberFormat("en-IN", {
style: "currency",
currency: "INR",
maximumFractionDigits: 0,
}).format(amount);

useEffect(() => {
async function fetchBudgets() {
if (!projectId) {
setError("No project selected. Please open this page from your dashboard.");
setLoading(false);
return;
}


  try {
    const response = await fetch(
      `/api/budget?projectId=${encodeURIComponent(projectId)}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load saved budgets.");
    }

    setBudgets(data.budgets || []);
    setProjectTitle(data.project?.title || "Your Project");
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
}

fetchBudgets();


}, [projectId]);

return ( <main className="min-h-screen bg-gray-50 px-6 py-12"> <div className="mx-auto max-w-5xl">


    <a
      href="/dashboard"
      className="text-sm font-semibold text-purple-700 hover:underline"
    >
      ← Back to Dashboard
    </a>

    <h1 className="mt-6 text-3xl font-bold text-gray-900">
      Saved Budgets
    </h1>

    <p className="mt-2 text-gray-600">
      Project: {projectTitle || "Loading..."}
    </p>

    {loading ? (
      <p className="mt-8 text-gray-600">
        Loading your saved budgets...
      </p>
    ) : error ? (
      <p className="mt-8 rounded-lg bg-red-100 p-4 text-red-700">
        {error}
      </p>
    ) : budgets.length === 0 ? (
      <div className="mt-8 rounded-xl bg-white p-8 text-center shadow">
        <h2 className="text-xl font-semibold text-gray-800">
          No saved budgets yet
        </h2>

        <p className="mt-2 text-gray-600">
          Create your first construction budget estimate.
        </p>

        <a
          href="/budget"
          className="mt-5 inline-block rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
        >
          Create Budget
        </a>
      </div>
    ) : (
      <div className="mt-8 space-y-6">

        {budgets.map((budget, index) => (
          <article
            key={budget.id}
            className="rounded-xl bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-gray-900">
                Budget Estimate #{budgets.length - index}
              </h2>

              <span className="text-sm text-gray-500">
                {new Date(budget.createdAt).toLocaleString()}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <div className="rounded-lg bg-purple-50 p-4">
                <p className="text-sm text-gray-600">Land Area</p>
                <p className="mt-1 font-bold text-gray-900">
                  {budget.landArea} sq. ft.
                </p>
              </div>

              <div className="rounded-lg bg-purple-50 p-4">
                <p className="text-sm text-gray-600">Built-up Area</p>
                <p className="mt-1 font-bold text-gray-900">
                  {budget.builtUpArea} sq. ft.
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-4">
                <p className="text-sm text-gray-600">Total Cost</p>
                <p className="mt-1 text-xl font-bold text-green-700">
                  {formatCurrency(budget.totalCost)}
                </p>
              </div>

            </div>

            <h3 className="mt-6 font-semibold text-gray-800">
              Expense Breakdown
            </h3>

            <div className="mt-3 space-y-3 text-sm text-gray-700">

              <div className="flex justify-between border-b pb-2">
                <span>Material Cost</span>
                <span className="font-semibold">
                  {formatCurrency(budget.materialCost)}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>Labour Cost</span>
                <span className="font-semibold">
                  {formatCurrency(budget.laborCost)}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span>Other Expenses</span>
                <span className="font-semibold">
                  {formatCurrency(budget.otherCost)}
                </span>
              </div>

              <div className="flex justify-between pt-2 text-base">
                <span className="font-bold">Total</span>
                <span className="font-bold text-purple-700">
                  {formatCurrency(budget.totalCost)}
                </span>
              </div>

            </div>

            {budget.notes && (
              <div className="mt-6 rounded-lg bg-gray-50 p-4">
                <h3 className="font-semibold text-gray-800">
                  Additional Notes
                </h3>
                <p className="mt-2 whitespace-pre-wrap text-sm text-gray-600">
                  {budget.notes}
                </p>
              </div>
            )}

          </article>
        ))}

      </div>
    )}

  </div>
</main>


);
}

export default function SavedBudgetsPage() {
return (
<Suspense
fallback={ <div className="p-10 text-center">
Loading saved budgets... </div>
}
> <SavedBudgetsContent /> </Suspense>
);
}
