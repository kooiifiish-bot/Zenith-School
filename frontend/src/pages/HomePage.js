import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section className="page-shell space-y-16">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center rounded-[2rem] bg-gradient-to-r from-slate-950 via-slate-800 to-sky-700 px-6 py-16 text-white shadow-2xl shadow-slate-900/20 sm:px-10 lg:px-16">
        <div className="space-y-8">
          <span className="inline-flex rounded-full bg-cyan-400/15 px-4 py-2 text-sm uppercase tracking-[0.35em] text-cyan-100 ring-1 ring-white/15">
            Future-ready education
          </span>
          <div className="space-y-5">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Zenith School prepares students to learn, lead, and thrive.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-cyan-100/80 sm:text-xl">
              A learning community where strong academics, creative discovery, and character development shape confident learners.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/admission"
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300"
            >
              Apply Now
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Our Approach
            </Link>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-[2rem] bg-white/10 p-6 backdrop-blur-xl ring-1 ring-white/10">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Academics</p>
            <h2 className="mt-4 text-2xl font-semibold">Rigorous curriculum</h2>
            <p className="mt-3 text-slate-100/80">
              Our academic programs combine core skills, critical thinking, and project-based learning for real-world readiness.
            </p>
          </div>
          <div className="rounded-[2rem] bg-white/10 p-6 backdrop-blur-xl ring-1 ring-white/10">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">Culture</p>
            <h2 className="mt-4 text-2xl font-semibold">Inspired student life</h2>
            <p className="mt-3 text-slate-100/80">
              Students grow through athletics, arts, clubs, and leadership opportunities that support confidence and well-being.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomePage;
