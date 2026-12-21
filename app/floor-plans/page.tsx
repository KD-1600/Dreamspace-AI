"use client";

import { useState } from "react";
import Link from "next/link";

export default function FloorPlansPage() {
  const [plotWidth, setPlotWidth] = useState("30");
  const [plotLength, setPlotLength] = useState("40");
  const [bedrooms, setBedrooms] = useState("2");
  const [bathrooms, setBathrooms] = useState("2");
  const [floors, setFloors] = useState("1");
  const [parking, setParking] = useState(true);
  const [openSpace, setOpenSpace] = useState(true);
  const [requirements, setRequirements] = useState("");
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");

  const width = Number(plotWidth);
  const length = Number(plotLength);
  const plotArea = width * length;

  function createBrief() {
    setError("");
    if (!Number.isFinite(width) || !Number.isFinite(length) || width <= 0 || length <= 0) {
      setError("Please enter valid plot dimensions greater than zero.");
      setGenerated(false);
      return;
    }
    if (width > 500 || length > 500) {
      setError("For this planner, each plot dimension must be 500 feet or less.");
      setGenerated(false);
      return;
    }
    setGenerated(true);
  }

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#26352b]">
      <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5 md:px-16">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          DreamSpace<span className="text-[#a47c50]">.</span>
          <span className="ml-1 text-xs font-medium text-gray-500">AI</span>
        </Link>
        <Link href="/" className="rounded-full bg-[#26352b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a47c50]">
          ← Home
        </Link>
      </nav>

      <section className="px-6 py-14 md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold tracking-[0.2em] text-[#a47c50]">DREAMSPACE PLANNING STUDIO</p>
          <h1 className="mt-4 text-4xl font-semibold md:text-5xl">Floor Plan Planner</h1>
          <p className="mt-5 max-w-2xl leading-8 text-gray-600">
            Share your plot dimensions and space requirements to prepare a clear starting brief for your home layout.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <section className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm md:p-9">
              <h2 className="text-2xl font-semibold">Your Plot & Room Requirements</h2>
              <p className="mt-2 text-sm text-gray-500">Enter dimensions in feet.</p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="plot-width" className="mb-2 block text-sm font-semibold">Plot width (ft)</label>
                  <input id="plot-width" type="number" min="1" value={plotWidth} onChange={(e) => setPlotWidth(e.target.value)} className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]" />
                </div>
                <div>
                  <label htmlFor="plot-length" className="mb-2 block text-sm font-semibold">Plot length (ft)</label>
                  <input id="plot-length" type="number" min="1" value={plotLength} onChange={(e) => setPlotLength(e.target.value)} className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]" />
                </div>
                <div>
                  <label htmlFor="bedrooms" className="mb-2 block text-sm font-semibold">Bedrooms</label>
                  <select id="bedrooms" value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className="w-full rounded-xl border border-gray-300 bg-white p-3">
                    <option value="1">1 bedroom</option><option value="2">2 bedrooms</option><option value="3">3 bedrooms</option><option value="4">4 bedrooms</option><option value="5">5+ bedrooms</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="bathrooms" className="mb-2 block text-sm font-semibold">Bathrooms</label>
                  <select id="bathrooms" value={bathrooms} onChange={(e) => setBathrooms(e.target.value)} className="w-full rounded-xl border border-gray-300 bg-white p-3">
                    <option value="1">1 bathroom</option><option value="2">2 bathrooms</option><option value="3">3 bathrooms</option><option value="4">4 bathrooms</option><option value="5">5+ bathrooms</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="floors" className="mb-2 block text-sm font-semibold">Number of floors</label>
                  <select id="floors" value={floors} onChange={(e) => setFloors(e.target.value)} className="w-full rounded-xl border border-gray-300 bg-white p-3">
                    <option value="1">Ground floor only</option><option value="2">Ground + 1 floor</option><option value="3">Ground + 2 floors</option><option value="4">Ground + 3 floors</option>
                  </select>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={parking} onChange={(e) => setParking(e.target.checked)} className="h-4 w-4 accent-[#26352b]" /> Include a parking space</label>
                <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={openSpace} onChange={(e) => setOpenSpace(e.target.checked)} className="h-4 w-4 accent-[#26352b]" /> Include a balcony, garden or open space</label>
              </div>

              <div className="mt-7">
                <label htmlFor="requirements" className="mb-2 block text-sm font-semibold">Additional requirements</label>
                <textarea id="requirements" rows={4} value={requirements} onChange={(e) => setRequirements(e.target.value)} placeholder="For example: open kitchen, prayer room, utility area, east-facing entrance..." className="w-full resize-y rounded-xl border border-gray-300 p-3 outline-none focus:border-[#a47c50]" />
              </div>

              {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
              <button onClick={createBrief} className="mt-8 w-full rounded-xl bg-[#26352b] px-6 py-4 font-semibold text-white transition hover:bg-[#a47c50]">
                Create My Floor Plan Brief →
              </button>
            </section>

            <aside className="rounded-3xl bg-[#26352b] p-7 text-white md:p-9">
              {!generated ? (
                <div className="flex min-h-[420px] flex-col justify-center text-center">
                  <div className="text-6xl">▦</div>
                  <h2 className="mt-6 text-3xl font-semibold">Your layout starts here</h2>
                  <p className="mt-4 leading-7 text-white/70">Complete the details to create a project brief with your plot area, room count and key requirements.</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-bold tracking-[0.2em] text-[#d9b58b]">YOUR FLOOR PLAN BRIEF</p>
                  <h2 className="mt-4 text-3xl font-semibold">A starting point for your home</h2>
                  <div className="mt-8 rounded-2xl bg-white/10 p-6">
                    <p className="text-sm text-white/60">Plot dimensions</p>
                    <p className="mt-1 text-2xl font-semibold">{width} × {length} ft</p>
                    <p className="mt-4 text-sm text-white/60">Total plot area</p>
                    <p className="mt-1 text-2xl font-semibold">{plotArea.toLocaleString("en-IN")} sq. ft.</p>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-white/10 p-4"><p className="text-sm text-white/60">Bedrooms</p><p className="mt-1 text-xl font-semibold">{bedrooms}</p></div>
                    <div className="rounded-xl bg-white/10 p-4"><p className="text-sm text-white/60">Bathrooms</p><p className="mt-1 text-xl font-semibold">{bathrooms}</p></div>
                    <div className="rounded-xl bg-white/10 p-4"><p className="text-sm text-white/60">Floors</p><p className="mt-1 text-xl font-semibold">{floors}</p></div>
                    <div className="rounded-xl bg-white/10 p-4"><p className="text-sm text-white/60">Parking</p><p className="mt-1 text-xl font-semibold">{parking ? "Included" : "Not required"}</p></div>
                  </div>
                  <div className="mt-6">
                    <p className="font-semibold">Planning notes</p>
                    <p className="mt-2 leading-7 text-white/75">{openSpace ? "Allow for a balcony, garden or open space." : "No additional open-space requirement selected."}</p>
                    <p className="mt-2 leading-7 text-white/75">{requirements || "No extra requirements added."}</p>
                  </div>
                  <p className="mt-7 rounded-xl border border-white/20 p-4 text-sm leading-6 text-white/70">
                    This is a planning brief, not a scaled architectural drawing. A qualified architect should verify setbacks, structure, ventilation and local building regulations before construction.
                  </p>
                  <button onClick={() => setGenerated(false)} className="mt-6 rounded-full border border-white/40 px-6 py-3 text-sm transition hover:bg-white hover:text-[#26352b]">Edit requirements</button>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 px-6 py-7 text-center text-sm text-gray-500">© 2026 DreamSpace AI. All rights reserved.</footer>
    </main>
  );
}
