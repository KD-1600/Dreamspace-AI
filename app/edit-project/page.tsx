"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function EditProjectForm() {
const router = useRouter();
const searchParams = useSearchParams();

const projectId = searchParams.get("id");

const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [propertyType, setPropertyType] = useState("Residential");
const [location, setLocation] = useState("");
const [loading, setLoading] = useState(false);
const [saving, setSaving] = useState(false);
const [error, setError] = useState("");

useEffect(() => {
async function loadProject() {
if (!projectId) {
setError("Project ID is missing.");
return;
}


  setLoading(true);

  try {
    const response = await fetch("/api/projects");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load projects.");
    }

    const project = data.projects.find(
      (item: { id: string }) => item.id === projectId
    );

    if (!project) {
      throw new Error("Project not found.");
    }

    setTitle(project.title);
    setDescription(project.description || "");
    setPropertyType(project.propertyType || "Residential");
    setLocation(project.location || "");
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
}

loadProject();


}, [projectId]);

async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
e.preventDefault();
setSaving(true);
setError("");


try {
  const response = await fetch("/api/projects", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: projectId,
      title,
      description,
      propertyType,
      location,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to update project.");
  }

  router.push("/dashboard");
  router.refresh();
} catch (err) {
  setError(
    err instanceof Error ? err.message : "Something went wrong."
  );
} finally {
  setSaving(false);
}


}

return ( <main className="min-h-screen bg-[#f7f7f4] px-5 py-12 text-[#26352b]"> 
           <Link
              href="/dashboard"
              className="inline-block bg-[#26352b] text-white px-5 py-2 rounded-lg mb-5"
            >
              ← Back to Dashboard
            </Link>
          <div className="mx-auto max-w-2xl">

```
    <a href="/dashboard" className="text-sm font-semibold text-[#a47c50]">
      ← Back to Dashboard
    </a>

    <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm md:p-10">

      <h1 className="text-3xl font-bold">
        Edit Project
      </h1>

      <p className="mt-2 text-gray-500">
        Update your home project details.
      </p>

      {loading ? (
        <p className="mt-8 text-gray-500">Loading project...</p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Project Name *
            </label>

            <input
              type="text"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#a47c50]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Description
            </label>

            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#a47c50]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Property Type
            </label>

            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#a47c50]"
            >
              <option value="Residential">Residential</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="Commercial">Commercial</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Location
            </label>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#a47c50]"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving || loading || !projectId}
            className="w-full rounded-xl bg-[#26352b] px-6 py-4 font-semibold text-white transition hover:bg-[#a47c50] disabled:opacity-50"
          >
            {saving ? "Saving Changes..." : "Save Changes →"}
          </button>

        </form>
      )}

      {!loading && error && (
        <p className="mt-4 text-sm text-red-600">
          Please check the project and try again.
        </p>
      )}

    </div>
  </div>
</main>


);
}
export default function EditProjectPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#f7f7f4] p-12 text-center">
          Loading Edit Project...
        </main>
      }
    >
      <EditProjectForm />
    </Suspense>
  );
}
