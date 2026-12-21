"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

type Design = {
  id: string;
  type: string;
  prompt: string;
  resultText: string | null;
  imageUrl: string | null;
  createdAt: string;
};

function SavedDesignsContent() {
  const searchParams = useSearchParams();
  const projectId = searchParams.get("projectId");

  const [designs, setDesigns] = useState<Design[]>([]);
  const [projectTitle, setProjectTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDesigns() {
      if (!projectId) {
        setError("Project ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `/api/designs?projectId=${encodeURIComponent(projectId)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load designs.");
        }

        setDesigns(data.designs || []);
        setProjectTitle(data.project.title);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDesigns();
  }, [projectId]);

  return (
    <main className="min-h-screen bg-[#f7f7f4] px-6 py-12 text-[#26352b] md:px-16">

      <div className="mx-auto max-w-5xl">

        <a
          href="/dashboard"
          className="text-sm font-semibold text-[#a47c50]"
        >
          ← Back to Dashboard
        </a>

        <div className="mt-8">
          <p className="text-sm font-bold tracking-widest text-[#a47c50]">
            DREAMSPACE DESIGN STUDIO
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Saved Designs
          </h1>

          <p className="mt-3 text-gray-500">
            Your AI-generated designs for{" "}
            <span className="font-semibold text-[#26352b]">
              {projectTitle || "your project"}
            </span>
          </p>
        </div>

        {loading ? (
          <div className="mt-12 rounded-2xl bg-white p-10 text-center">
            Loading your saved designs...
          </div>
        ) : error ? (
          <div className="mt-12 rounded-2xl bg-red-50 p-6 text-red-600">
            {error}
          </div>
        ) : designs.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-white p-12 text-center shadow-sm">
            <div className="text-6xl">🎨</div>

            <h2 className="mt-6 text-2xl font-bold">
              No Saved Designs Yet
            </h2>

            <p className="mt-3 text-gray-500">
              Generate your first AI interior design to see it here.
            </p>

            <a
              href="/interior"
              className="mt-7 inline-block rounded-full bg-[#26352b] px-7 py-3 font-semibold text-white hover:bg-[#a47c50]"
            >
              Create Interior Design
            </a>
          </div>
        ) : (
          <div className="mt-10 space-y-8">

            {designs.map((design) => (
              <article
                key={design.id}
                className="overflow-hidden rounded-3xl bg-white shadow-sm"
              >
                <div className="border-b border-gray-100 p-6 md:p-8">

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <span className="rounded-full bg-[#f2eadf] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#a47c50]">
                      {design.type} Design
                    </span>

                    <span className="text-sm text-gray-400">
                      {new Date(design.createdAt).toLocaleDateString()}
                    </span>

                  </div>

                  <h2 className="mt-5 text-2xl font-bold">
                    {design.type === "interior"
                      ? "Interior Design Recommendation"
                      : "Saved AI Design"}
                  </h2>

                  <div className="mt-5 rounded-xl bg-[#f7f7f4] p-5">

                    <h3 className="font-semibold">
                      Original Design Prompt
                    </h3>

                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                      {design.prompt}
                    </p>

                  </div>

                  {design.resultText && (
                    <div className="mt-6">

                      <h3 className="text-lg font-bold">
                        ✦ AI Recommendations
                      </h3>

                      <div className="mt-4 whitespace-pre-wrap rounded-xl border border-gray-100 p-5 text-sm leading-7 text-gray-600">
                        {design.resultText}
                      </div>

                    </div>
                  )}

                  {design.imageUrl && (
                    <img
                      src={design.imageUrl}
                      alt="Saved AI design"
                      className="mt-6 w-full rounded-xl"
                    />
                  )}

                </div>
              </article>
            ))}

          </div>
        )}

      </div>

    </main>
  );
}

export default function SavedDesignsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#f7f7f4] p-12 text-center">
          Loading Saved Designs...
        </main>
      }
    >
      <SavedDesignsContent />
    </Suspense>
  );
}