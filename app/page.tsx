import Link from "next/link";

const features = [
  {
    number: "01",
    icon: "⌂",
    title: "Exterior Design",
    href: "/exterior",
    description:
      "Explore beautiful house elevations and discover exterior styles that match your dream home.",
  },
  {
    number: "02",
    icon: "▦",
    title: "Floor Plan Design",
    href: "/floor-plan",
    description:
      "Create practical floor plans with thoughtfully designed rooms and efficient spaces.",
  },
  {
    number: "03",
    icon: "✧",
    title: "Interior Design",
    href: "/interior",
    description:
      "Discover inspiring interior concepts, furniture arrangements and colour combinations.",
  },
  {
    number: "04",
    icon: "₹",
    title: "Budget Estimator",
    href: "/budget",
    description:
      "Get an approximate idea of your construction and interior design expenses.",
  },
];

export default function Home() 
{
  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#20251f]">

      {/* NAVIGATION BAR */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <a href="#" className="text-2xl font-bold tracking-tight">
          DreamSpace<span className="text-[#a47c50]">.</span>
          <span className="ml-1 text-xs font-medium text-gray-500">AI</span>
        </a>

        <div className="hidden items-center gap-9 text-sm font-medium md:flex">
          <a href="#home" className="transition hover:text-[#a47c50]">
            Home
          </a>
          <a href="#features" className="transition hover:text-[#a47c50]">
            Features
          </a>
          <a href="#about" className="transition hover:text-[#a47c50]">
            About
          </a>
          <a href="#how-it-works" className="transition hover:text-[#a47c50]">
            How It Works
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-full border border-[#26352b] px-5 py-3 text-sm font-semibold text-[#26352b] transition hover:bg-[#f0eee8]"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-[#26352b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#a47c50]"
          >
            Create Account →
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative mx-4 flex min-h-[620px] items-center overflow-hidden rounded-[28px] bg-cover bg-center md:mx-8"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(15,25,20,0.85), rgba(15,25,20,0.35)), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85')",
        }}
      >
        <div className="relative z-10 max-w-3xl px-8 py-24 text-white md:px-20">
          <div className="mb-7 inline-flex rounded-full border border-white/40 px-5 py-2 text-xs font-medium tracking-[0.2em] text-white">
            ✦ THE FUTURE OF HOME DESIGN
          </div>

          <h1 className="text-5xl leading-tight font-semibold tracking-tight md:text-7xl">
            Imagine It.
            <br />
            Design It.
            <br />
            <span className="text-[#d9b58b]">Live It.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/85 md:text-lg">
            Turn your dream home into reality with AI-powered design ideas,
            creative floor plans and inspiring interiors — all in one place.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#features"
              className="rounded-full bg-[#d2a879] px-8 py-4 font-semibold text-[#20251f] transition hover:bg-white"
            >
              Explore Designs →
            </a>

            <a
              href="#about"
              className="rounded-full border border-white/70 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#20251f]"
            >
              Discover More
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="px-6 py-24 md:px-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-sm font-bold tracking-[0.2em] text-[#a47c50]">
              YOUR HOME, YOUR VISION
            </p>

            <h2 className="text-4xl leading-tight font-semibold md:text-5xl">
              A smarter way to
              <br />
              design your dream home.
            </h2>

            <p className="mt-7 max-w-lg leading-8 text-gray-600">
              Designing a home should be exciting, not complicated.
              DreamSpace AI brings together home design inspiration,
              planning tools and intelligent recommendations to help
              you take the first step towards your dream space.
            </p>

            <a
              href="#features"
              className="mt-8 inline-block border-b-2 border-[#a47c50] pb-2 font-semibold"
            >
              Discover Our Features →
            </a>
          </div>

          <div
            className="h-[380px] rounded-[24px] bg-cover bg-center shadow-xl"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85')",
            }}
          />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-[#f0eee8] px-6 py-24 md:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-4 text-sm font-bold tracking-[0.2em] text-[#a47c50]">
              WHAT WE OFFER
            </p>

            <h2 className="text-4xl font-semibold md:text-5xl">
              Everything Your Home Needs
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-600">
              From the first idea to the finishing touches, explore tools
              designed to make home planning easier.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-2xl bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl text-[#a47c50]">
                    {feature.icon}
                  </span>
                  <span className="text-sm text-gray-400">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-9 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {feature.description}
                </p>

                <Link
                  href={feature.href}
                  className="mt-7 inline-block text-sm font-semibold text-[#a47c50] transition hover:text-[#26352b]"
                >
                  Explore More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="px-6 py-24 md:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="mb-4 text-sm font-bold tracking-[0.2em] text-[#a47c50]">
              SIMPLE PROCESS
            </p>

            <h2 className="text-4xl font-semibold md:text-5xl">
              Your Dream Home in 3 Steps
            </h2>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#26352b] text-2xl font-bold text-white">
                1
              </div>
              <h3 className="mt-6 text-xl font-semibold">Share Your Vision</h3>
              <p className="mt-3 leading-7 text-gray-600">
                Tell us about your home, preferred style, space and requirements.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#26352b] text-2xl font-bold text-white">
                2
              </div>
              <h3 className="mt-6 text-xl font-semibold">Explore Designs</h3>
              <p className="mt-3 leading-7 text-gray-600">
                Discover design concepts and recommendations for your space.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#26352b] text-2xl font-bold text-white">
                3
              </div>
              <h3 className="mt-6 text-xl font-semibold">Plan Your Dream</h3>
              <p className="mt-3 leading-7 text-gray-600">
                Refine your ideas and move closer to your dream home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section id="get-started" className="px-4 pb-20 md:px-8">
        <div className="mx-auto max-w-7xl rounded-[28px] bg-[#26352b] px-8 py-20 text-center text-white md:px-20">
          <p className="mb-5 text-sm font-bold tracking-[0.2em] text-[#d9b58b]">
            YOUR DREAM STARTS HERE
          </p>

          <h2 className="text-4xl leading-tight font-semibold md:text-5xl">
            Let's Create Something
            <br />
            Beautiful Together.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-white/70">
            Your dream home is more than just a building.
            It's where your story begins.
          </p>

          <a
            href="#features"
            className="mt-9 inline-block rounded-full bg-[#d2a879] px-9 py-4 font-semibold text-[#20251f] transition hover:bg-white"
          >
            Start Exploring →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-200 px-6 py-8 md:px-16">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xl font-bold">
            DreamSpace<span className="text-[#a47c50]">.</span>
            <span className="ml-1 text-xs text-gray-500">AI</span>
          </p>

          <p className="text-sm text-gray-500">
            © 2026 DreamSpace AI. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Designed with imagination ✦
          </p>
        </div>
      </footer>

    </main>
  );
}