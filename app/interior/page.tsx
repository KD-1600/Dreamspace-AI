"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const interiorStyles = [
  "Modern",
  "Minimalist",
  "Luxury",
  "Traditional",
  "Scandinavian",
  "Contemporary",
];

const colourPalettes = [
  "White and Beige",
  "Grey and White",
  "Black and Gold",
  "Brown and Cream",
  "Green and Earthy",
  "Blue and White",
];

const furnitureOptions = [
  "Modern Furniture",
  "Wooden Furniture",
  "Luxury Furniture",
  "Minimal Furniture",
  "Traditional Furniture",
];

export default function InteriorDesign() {
  const [room, setRoom] = useState("Living Room");
  const [style, setStyle] = useState("Modern");
  const [colour, setColour] = useState("White and Beige");
  const [furniture, setFurniture] = useState("Modern Furniture");
  const [budget, setBudget] = useState("2-5 Lakhs");
  const [roomSize, setRoomSize] = useState("Medium");
  const [requirements, setRequirements] = useState("");
  const [generated, setGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState("");
  const [error, setError] = useState("");
    // AI Interior Image Generation
  const [generatedImage, setGeneratedImage] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [imageError, setImageError] = useState("");
  const [projects, setProjects] = useState<
    { id: string; title: string }[]
  >([]);
  const [savingImage, setSavingImage] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [projectsLoading, setProjectsLoading] = useState(true);
  useEffect(() => {
  async function loadProjects() {
    try {
      const response = await fetch("/api/projects");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load projects.");
      }

      setProjects(data.projects || []);

      if (data.projects?.length > 0) {
        setSelectedProjectId(data.projects[0].id);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load projects."
      );
    } finally {
      setProjectsLoading(false);
    }
  }

    loadProjects();
  }, []);

 async function generateConcept() {
  setGenerated(true);
  setIsLoading(true);
  setAiRecommendation("");
  setError("");

  try {
    const response = await fetch("/api/interior", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        projectId: selectedProjectId,
        room,
        roomSize,
        style,
        colour,
        furniture,
        budget,
        requirements,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI generation failed.");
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
async function generateInteriorImage() {
  setImageLoading(true);
  setImageError("");
  setGeneratedImage("");

  try {
    const response = await fetch("/api/interior-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        room,
        roomSize,
        style,
        colour,
        furniture,
        requirements,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.error || "Unable to generate interior image."
      );
    }

    setGeneratedImage(data.image);

  } catch (err) {
    setImageError(
      err instanceof Error
        ? err.message
        : "Image generation failed."
    );
  } finally {
    setImageLoading(false);
  }
}
async function saveGeneratedImage() {
  setSavingImage(true);
  setSaveMessage("");

  try {
    const response = await fetch("/api/designs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        projectId: selectedProjectId,
        type: "interior",
        prompt: `${room} - ${style} - ${colour}`,
        imageUrl: generatedImage,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || "Unable to save image.");
    }

    setSaveMessage("✅ AI interior image saved successfully!");
  } catch (err) {
    setSaveMessage(
      err instanceof Error ? err.message : "Failed to save image."
    );
  } finally {
    setSavingImage(false);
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

      {/* NAVIGATION */}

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


      {/* INTRODUCTION */}

      <section className="px-6 py-12 md:px-16">

        <p className="text-sm font-bold tracking-widest text-[#a47c50]">
          DREAMSPACE DESIGN STUDIO
        </p>

        <h1 className="mt-4 text-4xl font-bold md:text-5xl">
          Interior Design Studio
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-gray-500">
          Design beautiful interiors for every corner of your home.
          Choose your preferred style, colours and furniture to
          create your personalised interior design concept.
        </p>

      </section>


      {/* MAIN DESIGN AREA */}

      <section className="grid gap-8 px-6 pb-20 md:grid-cols-2 md:px-16">

        {/* LEFT SIDE FORM */}

        <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">

          <h2 className="text-2xl font-bold">
            Your Interior Preferences
          </h2>
          <div className="mt-6">
            <label className="mb-3 block font-semibold">
              Select Project
            </label>

            {projectsLoading ? (
              <p className="text-sm text-gray-500">Loading projects...</p>
            ) : projects.length === 0 ? (
              <p className="rounded-xl bg-yellow-50 p-4 text-sm text-yellow-700">
                No projects found. Please create a project from your dashboard first.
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
            Tell us how you want your space to look.
          </p>


          {/* ROOM TYPE */}

          <div className="mt-8">

            <label className="mb-3 block font-semibold">
              Select Room
            </label>

            <div className="grid grid-cols-2 gap-3">

              {[
                "Living Room",
                "Bedroom",
                "Kitchen",
                "Bathroom",
                "Dining Room",
                "Study Room",
              ].map((item) => (

                <button
                  key={item}
                  onClick={() => {
                    setRoom(item);
                    setGenerated(false);
                  }}
                  className={`rounded-xl border p-4 text-sm font-medium transition ${
                    room === item
                      ? "border-[#26352b] bg-[#26352b] text-white"
                      : "border-gray-200 hover:border-[#a47c50]"
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

          </div>


          {/* ROOM SIZE */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Room Size
            </label>

            <select
              value={roomSize}
              onChange={(e) => {
                setRoomSize(e.target.value);
                setGenerated(false);
              }}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
            >
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
            </select>

          </div>


          {/* INTERIOR STYLE */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Interior Design Style
            </label>

            <div className="grid grid-cols-2 gap-3">

              {interiorStyles.map((item) => (

                <button
                  key={item}
                  onClick={() => {
                    setStyle(item);
                    setGenerated(false);
                  }}
                  className={`rounded-xl border p-4 text-sm font-medium transition ${
                    style === item
                      ? "border-[#26352b] bg-[#26352b] text-white"
                      : "border-gray-200 hover:border-[#a47c50]"
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

          </div>


          {/* COLOUR PALETTE */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Colour Palette
            </label>

            <select
              value={colour}
              onChange={(e) => {
                setColour(e.target.value);
                setGenerated(false);
              }}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
            >

              {colourPalettes.map((item) => (
                <option key={item}>{item}</option>
              ))}

            </select>

          </div>


          {/* FURNITURE */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Furniture Preference
            </label>

            <select
              value={furniture}
              onChange={(e) => {
                setFurniture(e.target.value);
                setGenerated(false);
              }}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
            >

              {furnitureOptions.map((item) => (
                <option key={item}>{item}</option>
              ))}

            </select>

          </div>


          {/* BUDGET */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Interior Design Budget
            </label>

            <select
              value={budget}
              onChange={(e) => {
                setBudget(e.target.value);
                setGenerated(false);
              }}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
            >
              <option>Below 2 Lakhs</option>
              <option>2-5 Lakhs</option>
              <option>5-10 Lakhs</option>
              <option>10-20 Lakhs</option>
              <option>Above 20 Lakhs</option>
            </select>

          </div>


          {/* ADDITIONAL REQUIREMENTS */}

          <div className="mt-7">

            <label className="mb-3 block font-semibold">
              Additional Requirements
            </label>

            <textarea
              value={requirements}
              onChange={(e) => {
                setRequirements(e.target.value);
                setGenerated(false);
              }}
              rows={4}
              placeholder="Example: Large sofa, TV unit, false ceiling, indoor plants..."
              className="w-full resize-none rounded-xl border border-gray-300 p-4 outline-none focus:border-[#a47c50]"
            />

          </div>


          {/* GENERATE BUTTON */}

          <button
            onClick={generateConcept}
            disabled={isLoading}
            className="mt-8 w-full rounded-xl bg-[#26352b] py-4 font-semibold text-white transition hover:bg-[#a47c50] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Generating AI Recommendations..." : "✦ Generate Interior Concept"}
          </button>
          {/* AI IMAGE GENERATION BUTTON */}

          <button
            onClick={() => {
              setGenerated(true);
              generateInteriorImage();
            }}
            disabled={imageLoading || projectsLoading || projects.length === 0}
            className="mt-4 w-full rounded-xl border-2 border-[#a47c50] py-4 font-semibold text-[#26352b] transition hover:bg-[#a47c50] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {imageLoading
              ? "Generating AI Interior Image..."
              : "🎨 Generate AI Interior Image"}
          </button>

        </div>


        {/* RIGHT SIDE PREVIEW */}

        <div className="flex flex-col">

          <div className="flex flex-1 flex-col justify-center rounded-3xl bg-[#26352b] p-8 text-white md:p-10">

            {!generated ? (

              <div className="text-center">

                <div className="text-7xl">🛋️</div>

                <h2 className="mt-7 text-3xl font-bold">
                  Your Dream Interior
                </h2>

                <p className="mt-5 leading-7 text-gray-300">
                  Select your preferred room, style and colour palette.
                  Your personalised interior concept will appear here.
                </p>

                <div className="mt-8 rounded-2xl border border-white/20 p-5 text-sm text-gray-300">
                  ✦ Personalised room selection
                  <br /><br />
                  ✦ Interior style recommendations
                  <br /><br />
                  ✦ Furniture and colour preferences
                </div>

              </div>

            ) : (

              <div>

                <p className="text-sm font-bold tracking-widest text-[#d2a879]">
                  YOUR INTERIOR CONCEPT
                </p>

                <h2 className="mt-4 text-3xl font-bold">
                  {room} Design
                </h2>

                <p className="mt-3 leading-7 text-gray-300">
                  Your personalised interior design brief is ready.
                  Explore the selected preferences below.
                </p>
                {isLoading && (
                    <div className="mt-8 rounded-xl bg-white/10 p-6">
                        <p className="text-lg font-semibold">
                        ✦ AI is designing your interior...
                        </p>
                        <p className="mt-2 text-sm text-gray-300">
                        Please wait while we create your personalised recommendations.
                        </p>
                    </div>
                )}

                {error && (
                    <div className="mt-8 rounded-xl bg-red-500/20 p-5 text-red-200">
                        <p className="font-semibold">Something went wrong</p>
                        <p className="mt-2 text-sm">{error}</p>
                    </div>
                )}

                {aiRecommendation && (
                    <div className="mt-8 rounded-2xl bg-white p-6 text-[#26352b]">
                        <h3 className="text-xl font-bold">
                        ✦ AI Interior Recommendations
                        </h3>

                        <div className="mt-4 whitespace-pre-wrap text-sm leading-7">
                        {aiRecommendation}
                        </div>
                    </div>
                )}
                {/* GENERATED INTERIOR IMAGE */}

                  {imageLoading && (
                    <div className="mt-8 rounded-2xl bg-white/10 p-8 text-center">
                      <div className="text-5xl">🎨</div>

                      <h3 className="mt-4 text-xl font-bold">
                        Creating Your Dream Interior...
                      </h3>

                      <p className="mt-2 text-sm text-gray-300">
                        Cloudflare AI is generating your personalized interior image.
                        Please wait.
                      </p>
                    </div>
                  )}

                  {imageError && (
                    <div className="mt-8 rounded-xl bg-red-500/20 p-5 text-red-200">
                      <h3 className="font-semibold">
                        Image Generation Failed
                      </h3>

                      <p className="mt-2 text-sm">
                        {imageError}
                      </p>
                    </div>
                  )}

                  {generatedImage && (
                    <div className="mt-8 overflow-hidden rounded-2xl bg-white p-4 text-[#26352b]">

                      <h3 className="mb-4 text-xl font-bold">
                        ✨ Your AI Generated Interior
                      </h3>

                      <img
                        src={generatedImage}
                        alt={`AI generated ${room} interior design`}
                        className="w-full rounded-xl object-cover"
                      />
                      <button
                        onClick={saveGeneratedImage}
                        disabled={savingImage || !selectedProjectId}
                        className="mt-4 w-full rounded-xl bg-[#a47c50] py-3 font-semibold text-white transition hover:bg-[#8c6842] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {savingImage ? "Saving Design..." : "💾 Save AI Design"}
                      </button>

                      {saveMessage && (
                        <p className="mt-3 text-center text-sm font-medium">
                          {saveMessage}
                        </p>
                      )}

                      <p className="mt-4 text-sm text-gray-500">
                        Generated using Cloudflare FLUX AI.
                      </p>

                    </div>
                  )}


                <div className="mt-8 space-y-5">

                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Room Type
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      {room}
                    </p>
                  </div>


                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Room Size
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      {roomSize}
                    </p>
                  </div>


                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Design Style
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      {style}
                    </p>
                  </div>


                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Colour Palette
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      {colour}
                    </p>
                  </div>


                  <div className="border-b border-white/20 pb-4">
                    <p className="text-sm text-gray-400">
                      Furniture
                    </p>

                    <p className="mt-1 text-lg font-semibold">
                      {furniture}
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
                  Your interior design brief has been created successfully.
                  AI-powered interior image generation will be added in a
                  later phase. The budget is a user-selected preference,
                  not a calculated quotation.
                </div>


                <button
                  onClick={() => setGenerated(false)}
                  className="mt-6 rounded-full border border-white/40 px-6 py-3 text-sm transition hover:bg-white hover:text-[#26352b]"
                >
                  Edit Preferences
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