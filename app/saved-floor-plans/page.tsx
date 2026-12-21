"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type FloorPlan = {
id: string;
prompt: string;
resultText: string;
createdAt: string;
};

function SavedFloorPlansContent() {
const searchParams = useSearchParams();
const projectId = searchParams.get("projectId");

const [floorPlans, setFloorPlans] = useState<FloorPlan[]>([]);
const [projectTitle, setProjectTitle] = useState("");
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
async function fetchFloorPlans() {
if (!projectId) {
setError("No project selected. Please open this page from your dashboard.");
setLoading(false);
return;
}


  try {
    const response = await fetch(
      `/api/floor-plans?projectId=${encodeURIComponent(projectId)}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load floor plans.");
    }

    setFloorPlans(data.floorPlans || []);
    setProjectTitle(data.project?.title || "Your Project");
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
}

fetchFloorPlans();


}, [projectId]);

return ( <main className="min-h-screen bg-gray-50 px-6 py-12"> <div className="mx-auto max-w-5xl"> <a
       href="/dashboard"
       className="text-sm font-semibold text-purple-700 hover:underline"
     >
← Back to Dashboard </a>


    <h1 className="mt-6 text-3xl font-bold text-gray-900">
      Saved Floor Plans
    </h1>

    <p className="mt-2 text-gray-600">
      Project: {projectTitle || "Loading..."}
    </p>

    {loading ? (
      <p className="mt-8 text-gray-600">Loading your floor plans...</p>
    ) : error ? (
      <p className="mt-8 rounded-lg bg-red-100 p-4 text-red-700">
        {error}
      </p>
    ) : floorPlans.length === 0 ? (
      <div className="mt-8 rounded-xl bg-white p-8 text-center shadow">
        <h2 className="text-xl font-semibold text-gray-800">
          No saved floor plans yet
        </h2>
        <p className="mt-2 text-gray-600">
          Generate your first floor plan to see it here.
        </p>
        <a
          href="/floor-plan"
          className="mt-5 inline-block rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
        >
          Generate Floor Plan
        </a>
      </div>
    ) : (
      <div className="mt-8 space-y-6">
        {floorPlans.map((plan, index) => (
          <article
            key={plan.id}
            className="rounded-xl bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-semibold text-gray-900">
                Floor Plan #{floorPlans.length - index}
              </h2>

              <span className="text-sm text-gray-500">
                {new Date(plan.createdAt).toLocaleString()}
              </span>
            </div>

            <h3 className="mt-5 font-semibold text-gray-800">
              Original Requirements
            </h3>

            <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-gray-600">
              {plan.prompt}
            </p>

            <h3 className="mt-5 font-semibold text-gray-800">
              AI Floor Plan Recommendation
            </h3>

            <div className="mt-2 whitespace-pre-wrap rounded-lg bg-purple-50 p-5 text-sm leading-7 text-gray-800">
              {plan.resultText}
            </div>
          </article>
        ))}
      </div>
    )}
  </div>
</main>


);
}

export default function SavedFloorPlansPage() {
return (
<Suspense
fallback={ <div className="p-10 text-center">Loading saved floor plans...</div>
}
> <SavedFloorPlansContent /> </Suspense>
);
}
