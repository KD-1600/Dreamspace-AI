"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Room = {
  id: number;
  name: string;
  width: number;
  length: number;
};

const roomTypes = [
  "Living Room",
  "Bedroom",
  "Master Bedroom",
  "Kitchen",
  "Bathroom",
  "Dining Room",
  "Balcony",
  "Study Room",
  "Store Room",
];

export default function FloorPlan() {
  const [plotWidth, setPlotWidth] = useState(30);
  const [plotLength, setPlotLength] = useState(40);

  const [rooms, setRooms] = useState<Room[]>([
    { id: 1, name: "Living Room", width: 14, length: 16 },
    { id: 2, name: "Bedroom", width: 12, length: 12 },
    { id: 3, name: "Kitchen", width: 10, length: 10 },
    { id: 4, name: "Bathroom", width: 6, length: 8 },
  ]);

  const [generated, setGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState("");
  const [error, setError] = useState("");
  const [projects, setProjects] = useState<
    { id: string; title: string }[]
  >([]);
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

  const plotArea = plotWidth * plotLength;

  const totalRoomArea = rooms.reduce(
    (total, room) => total + room.width * room.length,
    0
  );

  function updateRoom(
    id: number,
    field: "name" | "width" | "length",
    value: string
  ) {
    setRooms((currentRooms) =>
      currentRooms.map((room) =>
        room.id === id
          ? {
              ...room,
              [field]:
                field === "name"
                  ? value
                  : Math.max(0, Number(value)),
            }
          : room
      )
    );

    setGenerated(false);
  }

  function addRoom() {
    setRooms((currentRooms) => [
      ...currentRooms,
      {
        id: Date.now(),
        name: "Bedroom",
        width: 10,
        length: 10,
      },
    ]);

    setGenerated(false);
  }

  function removeRoom(id: number) {
    setRooms((currentRooms) =>
      currentRooms.filter((room) => room.id !== id)
    );

    setGenerated(false);
  }

  async function generateFloorPlan() {
    if (
      !plotWidth ||
      !plotLength ||
      Number(plotWidth) <= 0 ||
      Number(plotLength) <= 0
    ) {
      alert("Please enter valid plot dimensions.");
      return;
    }

    if (rooms.length === 0) {
      alert("Please add at least one room.");
      return;
    }

    setGenerated(true);
    setIsLoading(true);
    setAiRecommendation("");
    setError("");

    try {
      const response = await fetch("/api/floor-plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId: selectedProjectId,
          width: plotWidth,
          length: plotLength,
          rooms: rooms,
          requirements: "Create a practical and comfortable residential layout.",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Floor plan AI generation failed."
        );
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
          Floor Plan Designer
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-gray-500">
          Plan your dream home by entering your plot dimensions,
          adding rooms and choosing the size of each space.
        </p>

      </section>


      {/* MAIN CONTENT */}

      <section className="grid gap-8 px-6 pb-20 md:grid-cols-2 md:px-16">

        {/* LEFT SIDE */}

        <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">

          <h2 className="text-2xl font-bold">
            Plot Details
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
            Enter your plot dimensions in feet.
          </p>


          {/* PLOT DIMENSIONS */}

          <div className="mt-7 grid grid-cols-2 gap-4">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Plot Width
              </label>

              <input
                type="number"
                min="1"
                value={plotWidth}
                onChange={(e) => {
                  setPlotWidth(Number(e.target.value));
                  setGenerated(false);
                }}
                className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Plot Length
              </label>

              <input
                type="number"
                min="1"
                value={plotLength}
                onChange={(e) => {
                  setPlotLength(Number(e.target.value));
                  setGenerated(false);
                }}
                className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]"
              />
            </div>

          </div>


          {/* PLOT AREA */}

          <div className="mt-5 rounded-xl bg-[#f0eee8] p-4">

            <p className="text-sm text-gray-500">
              Total Plot Area
            </p>

            <p className="mt-1 text-2xl font-bold">
              {plotArea.toLocaleString("en-IN")} sq. ft.
            </p>

          </div>


          {/* ROOM DETAILS */}

          <div className="mt-9 flex items-center justify-between">

            <h2 className="text-2xl font-bold">
              Room Details
            </h2>

            <span className="text-sm text-gray-500">
              {rooms.length} Rooms
            </span>

          </div>


          {/* ROOM LIST */}

          <div className="mt-5 space-y-5">

            {rooms.map((room, index) => (

              <div
                key={room.id}
                className="rounded-2xl border border-gray-200 p-5"
              >

                <div className="flex items-center justify-between">

                  <h3 className="font-semibold">
                    Room {index + 1}
                  </h3>

                  <button
                    onClick={() => removeRoom(room.id)}
                    className="text-sm font-semibold text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>

                </div>


                <label className="mb-2 mt-4 block text-sm text-gray-500">
                  Room Type
                </label>

                <select
                  value={room.name}
                  onChange={(e) =>
                    updateRoom(room.id, "name", e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white p-3 outline-none focus:border-[#a47c50]"
                >

                  {roomTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}

                </select>


                <div className="mt-4 grid grid-cols-2 gap-4">

                  <div>
                    <label className="mb-2 block text-sm text-gray-500">
                      Width (ft)
                    </label>

                    <input
                      type="number"
                      min="1"
                      value={room.width}
                      onChange={(e) =>
                        updateRoom(room.id, "width", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-gray-500">
                      Length (ft)
                    </label>

                    <input
                      type="number"
                      min="1"
                      value={room.length}
                      onChange={(e) =>
                        updateRoom(room.id, "length", e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]"
                    />
                  </div>

                </div>


                <p className="mt-4 text-sm font-semibold text-[#a47c50]">
                  Area: {(room.width * room.length).toLocaleString("en-IN")} sq. ft.
                </p>

              </div>

            ))}

          </div>


          {/* ADD ROOM */}

          <button
            onClick={addRoom}
            className="mt-6 w-full rounded-xl border-2 border-dashed border-[#a47c50] py-4 font-semibold text-[#a47c50] transition hover:bg-[#f0eee8]"
          >
            + Add Another Room
          </button>


          {/* GENERATE */}

          <button
            onClick={generateFloorPlan}
            disabled={isLoading}
            className="mt-5 w-full rounded-xl bg-[#26352b] py-4 font-semibold text-white transition hover:bg-[#a47c50]"
          >
            ✦ Generate Floor Plan Preview
          </button>

        </div>


        {/* RIGHT SIDE */}

        <div className="rounded-3xl bg-[#26352b] p-7 text-white md:p-9">

          {!generated ? (

            <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

              <div className="text-7xl">▦</div>

              <h2 className="mt-7 text-3xl font-bold">
                Your Floor Plan
              </h2>

              <p className="mt-5 max-w-sm leading-7 text-gray-300">
                Enter your plot dimensions and room details.
                Your floor-plan preview will appear here.
              </p>

              <div className="mt-8 rounded-xl border border-white/20 p-5 text-sm text-gray-300">
                ✦ Custom room dimensions
                <br /><br />
                ✦ Automatic area calculation
                <br /><br />
                ✦ Visual room layout
              </div>

            </div>

          ) : (

            <div>

              <p className="text-sm font-bold tracking-widest text-[#d2a879]">
                YOUR FLOOR PLAN
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Floor Plan Preview
              </h2>
              {isLoading && (
              <div className="mt-8 rounded-xl bg-white p-6">
                <h3 className="text-lg font-semibold text-[#26352b]">
                  ✦ AI is designing your floor plan...
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  Please wait while AI analyses your plot and room requirements.
                </p>
              </div>
              )}

              {error && (
                <div className="mt-8 rounded-xl bg-red-100 p-5 text-red-700">
                  <h3 className="font-semibold">Something went wrong</h3>
                  <p className="mt-2 text-sm">{error}</p>
                </div>
              )}

              {aiRecommendation && (
                <div className="mt-8 rounded-2xl bg-white p-6 text-[#26352b]">
                  <h3 className="text-xl font-bold">
                    ✦ AI Floor Plan Recommendations
                  </h3>

                  <div className="mt-4 whitespace-pre-wrap text-sm leading-7">
                    {aiRecommendation}
                  </div>
                </div>
              )}

              <p className="mt-3 text-sm text-gray-300">
                Plot: {plotWidth} × {plotLength} feet
              </p>


              {/* VISUAL FLOOR PLAN */}

              <div className="mt-8 rounded-2xl bg-white p-3 text-[#26352b]">

                <div className="grid grid-cols-2 gap-2">

                  {rooms.map((room, index) => (

                    <div
                      key={room.id}
                      className={`flex min-h-28 flex-col items-center justify-center rounded-lg border-2 border-[#26352b] p-3 text-center ${
                        index % 2 === 0
                          ? "bg-[#e9e5d9]"
                          : "bg-[#dce6dc]"
                      }`}
                    >

                      <span className="text-2xl">
                        {room.name === "Bedroom" ||
                        room.name === "Master Bedroom"
                          ? "🛏️"
                          : room.name === "Kitchen"
                          ? "🍳"
                          : room.name === "Bathroom"
                          ? "🚿"
                          : room.name === "Living Room"
                          ? "🛋️"
                          : "▦"}
                      </span>

                      <p className="mt-2 text-sm font-bold">
                        {room.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-600">
                        {room.width} × {room.length} ft
                      </p>

                    </div>

                  ))}

                </div>

              </div>


              {/* AREA SUMMARY */}

              <div className="mt-8 space-y-4">

                <div className="flex justify-between border-b border-white/20 pb-4">
                  <span className="text-gray-300">
                    Plot Area
                  </span>

                  <strong>
                    {plotArea.toLocaleString("en-IN")} sq. ft.
                  </strong>
                </div>

                <div className="flex justify-between border-b border-white/20 pb-4">
                  <span className="text-gray-300">
                    Total Room Area
                  </span>

                  <strong>
                    {totalRoomArea.toLocaleString("en-IN")} sq. ft.
                  </strong>
                </div>

                <div className="flex justify-between border-b border-white/20 pb-4">
                  <span className="text-gray-300">
                    Remaining Area
                  </span>

                  <strong>
                    {(plotArea - totalRoomArea).toLocaleString("en-IN")} sq. ft.
                  </strong>
                </div>

              </div>


              {totalRoomArea > plotArea && (

                <div className="mt-6 rounded-xl bg-red-500/20 p-4 text-sm text-red-200">
                  Warning: Your combined room area exceeds the total plot area.
                  Please review your dimensions.
                </div>

              )}


              <div className="mt-7 rounded-xl bg-white/10 p-5 text-sm leading-6 text-gray-300">
                This is an illustrative room arrangement, not a
                scale-accurate floor plan. It does not account for
                walls, corridors, setbacks, stairs or building regulations.
                Consult a qualified architect before construction.
              </div>

            </div>

          )}

        </div>

      </section>


      {/* FOOTER */}

      <footer className="border-t border-gray-200 px-6 py-7 text-center text-sm text-gray-500">
        © 2026 DreamSpace AI. All rights reserved.
      </footer>

    </main>
  );
}