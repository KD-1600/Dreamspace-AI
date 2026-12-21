import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../../lib/auth";
import LogoutButton from "./logout-button";

export const instant = false;

const modules = [
  {
    title: "Interior Design",
    description: "Generate AI-powered interior design recommendations.",
    icon: "🛋️",
    link: "/interior",
    category: "AI DESIGN",
  },
  {
    title: "Exterior Design",
    description: "Create beautiful exterior design recommendations.",
    icon: "🏡",
    link: "/exterior",
    category: "AI DESIGN",
  },
  {
    title: "Floor Plan Designer",
    description: "Generate intelligent floor plan recommendations.",
    icon: "📐",
    link: "/floor-plan",
    category: "AI DESIGN",
  },
  {
    title: "Budget Estimator",
    description: "Calculate your construction and interior design budget.",
    icon: "💰",
    link: "/budget",
    category: "PLANNING",
  },
  {
    title: "Create New Project",
    description: "Start and manage a new DreamSpace project.",
    icon: "📁",
    link: "/new-project",
    category: "PROJECTS",
  },
  {
    title: "Saved Designs",
    description: "View your previously saved design recommendations.",
    icon: "🎨",
    link: "/saved-designs",
    category: "SAVED ITEMS",
  },
  {
    title: "Saved Floor Plans",
    description: "Access your saved floor plan recommendations.",
    icon: "📋",
    link: "/saved-floor-plans",
    category: "SAVED ITEMS",
  },
  {
    title: "Saved Budgets",
    description: "View your previously calculated budgets.",
    icon: "💵",
    link: "/saved-budgets",
    category: "SAVED ITEMS",
  },
];

export default async function Dashboard() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#f5f3ee]">

      {/* HEADER */}
      <header className="bg-[#26352b] text-white px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold">
              DreamSpace AI
            </h1>

            <p className="text-gray-300 text-sm mt-1">
              Your Smart AI Interior & Exterior Design Assistant
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="bg-white/10 text-white px-5 py-2 rounded-lg font-semibold hover:bg-white/20"
            >
              Home
            </Link>
            <LogoutButton />
          </div>

        </div>
      </header>

      {/* WELCOME */}
      <section className="max-w-7xl mx-auto px-6 pt-10 pb-6">

        <h2 className="text-3xl font-bold text-[#26352b]">
          Welcome to DreamSpace AI!
        </h2>

        <p className="text-gray-600 mt-2">
          Your complete AI-powered home design and planning platform.
          Choose a module below to get started.
        </p>

      </section>

      {/* QUICK OVERVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-5">

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500 text-sm">AI Design Modules</p>
            <h3 className="text-3xl font-bold text-[#26352b] mt-2">
              3
            </h3>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500 text-sm">Project Management</p>
            <h3 className="text-3xl font-bold text-[#26352b] mt-2">
              Available
            </h3>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500 text-sm">Budget Planning</p>
            <h3 className="text-3xl font-bold text-[#26352b] mt-2">
              Available
            </h3>
          </div>

        </div>

      </section>

      {/* MODULES */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <h2 className="text-2xl font-bold text-[#26352b] mb-7">
          Explore Your Modules
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {modules.map((module) => (

            <Link
              href={module.link}
              key={module.title}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >

              <span className="text-xs font-semibold text-[#a87948]">
                {module.category}
              </span>

              <div className="text-5xl mt-4 mb-4">
                {module.icon}
              </div>

              <h3 className="text-lg font-bold text-[#26352b]">
                {module.title}
              </h3>

              <p className="text-gray-600 text-sm mt-3 leading-relaxed">
                {module.description}
              </p>

              <div className="mt-6 text-[#a87948] font-semibold text-sm">
                Open Module →
              </div>

            </Link>

          ))}

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#26352b] text-white text-center py-5 mt-10">

        <p className="text-sm">
          © 2026 DreamSpace AI | AI-Powered Smart Home Design Platform
        </p>

      </footer>

    </main>
  );
}