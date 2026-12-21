"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ExteriorDesign() {
  const [width, setWidth] = useState("30");
  const [length, setLength] = useState("40");
  const [floors, setFloors] = useState("2");
  const [style, setStyle] = useState("Modern");
  const [color, setColor] = useState("White and Grey");
  const [budget, setBudget] = useState("30-50 Lakhs");
  const [requirements, setRequirements] = useState("");
  const [projects, setProjects] = useState<
    { id: string; title: string }[]
  >([]);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [generated, setGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    async function loadProjects() {
      try {
        const response = await fetch("/api/projects");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load projects.");
        }

        const projectList = Array.isArray(data)
          ? data
          : data.projects || [];

        setProjects(projectList);

        if (projectList.length > 0) {
          setSelectedProjectId(projectList[0].id);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load projects."
        );
      } finally {
        setProjectsLoading(false);
      }
    }

  loadProjects();
}, []);

  async function generateDesign() {
  if (!width || !length || Number(width) <= 0 || Number(length) <= 0) {
    alert("Please enter valid plot dimensions.");
    return;
  }

  setGenerated(true);
  setIsLoading(true);
  setAiRecommendation("");
  setError("");

  try {
    const response = await fetch("/api/exterior", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        projectId: selectedProjectId,
        width,
        length,
        floors,
        style,
        color,
        budget,
        requirements,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Exterior AI generation failed.");
    }

    setAiRecommendation(data.recommendation);

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Something went wrong. Please try again."
    );
  } finally {
    setIsLoading(false);
  }
}

  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#26352b]">
      <Link
        href="/dashboard"
        className="inline-block bg-[#26352b] text-white px-5 py-2 rounded-lg mb-5 hover:bg-[#3b5141]"
      >
        ← Back to Dashboard
      </Link>

      {/* HEADER */}

      <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5 md:px-12">

        <a href="/" className="text-2xl font-bold">
          DreamSpace<span className="text-[#a47c50]">.</span>
          <span className="ml-1 text-xs text-gray-500">AI</span>
        </a>

        <a
          href="/dashboard"
          className="rounded-full bg-[#26352b] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a47c50]"
        >
          ← Dashboard
        </a>

      </nav>


      {/* PAGE INTRODUCTION */}

      <section className="px-6 py-12 md:px-16">

        <p className="text-sm font-bold tracking-widest text-[#a47c50]">
          DREAMSPACE DESIGN STUDIO
        </p>

        <h1 className="mt-4 text-4xl font-bold md:text-5xl">
          Exterior Design Studio
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-gray-500">
          Tell us about your dream home. Choose your architectural
          preferences and create a personalised exterior design brief.
        </p>

      </section>


      {/* MAIN DESIGN AREA */}

      <section className="grid gap-8 px-6 pb-20 md:grid-cols-2 md:px-16">

        {/* LEFT SIDE FORM */}

        <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">

          <h2 className="text-2xl font-bold">
            Your House Details
          </h2>
          <div className="mt-6">
            <label className="mb-3 block font-semibold">
              Select Your Project
            </label>

            {projectsLoading ? (
              <p className="text-sm text-gray-500">
                Loading your projects...
              </p>
            ) : projects.length === 0 ? (
              <p className="text-sm text-red-500">
                No projects found. Please create a project first.
              </p>
            ) : (
              <select
                value={selectedProjectId}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
              >
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.title}
                  </option>
                ))}
              </select>
            )}
          </div>

          <p className="mt-2 text-sm text-gray-500">
            Enter your requirements below.
          </p>


          {/* DIMENSIONS */}

          <div className="mt-8">

            <label className="mb-3 block font-semibold">
              Plot Dimensions (in feet)
            </label>

            <div className="grid grid-cols-2 gap-4">

              <div>
                <label className="mb-2 block text-sm text-gray-500">
                  Width
                </label>

                <input
                  type="number"
                  min="1"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]"
                  placeholder="Width"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-500">
                  Length
                </label>

                <input
                  type="number"
                  min="1"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]"
                  placeholder="Length"
                />
              </div>

            </div>

          </div>


          {/* FLOORS */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Number of Floors
            </label>

            <select
              value={floors}
              onChange={(e) => setFloors(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
            >
              <option value="1">Ground Floor Only</option>
              <option value="2">Ground + 1 Floor</option>
              <option value="3">Ground + 2 Floors</option>
              <option value="4">Ground + 3 Floors</option>
            </select>

          </div>


          {/* ARCHITECTURAL STYLE */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Architectural Style
            </label>

            <div className="grid grid-cols-2 gap-3">

              {["Modern", "Minimalist", "Traditional", "Luxury"].map(
                (item) => (

                  <button
                    key={item}
                    onClick={() => setStyle(item)}
                    className={`rounded-xl border p-4 text-sm font-medium transition ${
                      style === item
                        ? "border-[#26352b] bg-[#26352b] text-white"
                        : "border-gray-200 hover:border-[#a47c50]"
                    }`}
                  >
                    {item}
                  </button>

                )
              )}

            </div>

          </div>


          {/* COLOUR */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Exterior Colour Preference
            </label>

            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
            >
              <option>White and Grey</option>
              <option>White and Brown</option>
              <option>Beige and Cream</option>
              <option>Black and White</option>
              <option>Earthy Colours</option>
            </select>

          </div>


          {/* BUDGET */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Approximate Budget
            </label>

            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
            >
              <option>Below 20 Lakhs</option>
              <option>20-30 Lakhs</option>
              <option>30-50 Lakhs</option>
              <option>50-75 Lakhs</option>
              <option>Above 75 Lakhs</option>
            </select>

          </div>


          {/* REQUIREMENTS */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Additional Requirements
            </label>

            <textarea
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              rows={4}
              placeholder="Example: Balcony, parking space, garden, terrace..."
              className="w-full resize-none rounded-xl border border-gray-300 p-4 outline-none focus:border-[#a47c50]"
            />

          </div>


          {/* GENERATE BUTTON */}

          <button
            onClick={generateDesign}
            disabled={isLoading}
            className="mt-8 w-full rounded-xl bg-[#26352b] py-4 font-semibold text-white transition hover:bg-[#a47c50] disabled:cursor-not-allowed disabled:opacity-50"
          >
            ✦ Generate Design Brief
          </button>

        </div>


        {/* RIGHT SIDE RESULT */}

        <div className="flex flex-col">

          <div className="flex flex-1 flex-col justify-center rounded-3xl bg-[#26352b] p-8 text-white md:p-10">

            {!generated ? (

              <div className="text-center">

                <div className="text-7xl">🏡</div>

                <h2 className="mt-7 text-3xl font-bold">
                  Your Dream Home Starts Here
                </h2>

                <p className="mt-5 leading-7 text-gray-300">
                  Complete the house details and click Generate Design Brief.
                  Your personalised design summary will appear here.
                </p>

                <div className="mt-8 rounded-2xl border border-white/20 p-5 text-sm text-gray-300">
                  ✦ Your design preferences
                  <br /><br />
                  ✦ Your house dimensions
                  <br /><br />
                  ✦ Your architectural style
                </div>

              </div>

            ) : (

              <div>

                <p className="text-sm font-bold tracking-widest text-[#d2a879]">
                  YOUR DESIGN BRIEF
                </p>

                <h2 className="mt-4 text-3xl font-bold">
                  Your Dream Home Concept
                </h2>
                {isLoading && (
                <div className="mt-8 rounded-xl bg-white/10 p-6">
                  <h3 className="text-lg font-semibold">
                    ✦ AI is designing your exterior...
                  </h3>

                  <p className="mt-2 text-sm text-gray-300">
                    Please wait while we generate your personalised
                    architectural recommendations.
                  </p>
                </div>
                )}

                {error && (
                  <div className="mt-8 rounded-xl bg-red-500/20 p-5 text-red-200">
                    <h3 className="font-semibold">Something went wrong</h3>
                    <p className="mt-2 text-sm">{error}</p>
                  </div>
                )}

                {aiRecommendation && (
                  <div className="mt-8 rounded-2xl bg-white p-6 text-[#26352b]">
                    <h3 className="text-xl font-bold">
                      ✦ AI Exterior Recommendations
                    </h3>

                    <div className="mt-4 whitespace-pre-wrap text-sm leading-7">
                      {aiRecommendation}
                    </div>
                  </div>
                )}

                <div className="mt-8 space-y-5">

                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Plot Dimensions
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      {width} × {length} feet
                    </p>
                  </div>

                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Number of Floors
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      {floors} floor(s)
                    </p>
                  </div>

                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Architectural Style
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      {style}
                    </p>
                  </div>

                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Exterior Colours
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      {color}
                    </p>
                  </div>

                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Approximate Budget
                    </p>
                    <p className="mt-1 text-lg font-semibold">
                      ₹{budget}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      Additional Requirements
                    </p>
                    <p className="mt-1 leading-7">
                      {requirements || "No additional requirements provided."}
                    </p>
                  </div>

                </div>

                <div className="mt-8 rounded-xl bg-white/10 p-5 text-sm leading-6 text-gray-300">
                  Your design brief has been created successfully.
                  AI-powered visual generation will be added in a later phase.
                  This summary is not an architectural drawing or construction estimate.
                </div>

                <button
                  onClick={() => setGenerated(false)}
                  className="mt-6 rounded-full border border-white/40 px-6 py-3 text-sm hover:bg-white hover:text-[#26352b]"
                >
                  Edit Requirements
                </button>

              </div>

            )}

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="border-t border-gray-200 px-6 py-7 text-center text-sm text-gray-500">
        © 2026 DreamSpace AI. All rights reserved.
      </footer>

    </main>
  );
}