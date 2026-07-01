function AdmissionPage() {
  return (
    <section className="page-shell space-y-12">
      <div className="rounded-[2rem] bg-slate-950/95 px-8 py-14 text-white shadow-2xl shadow-slate-900/20">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Admissions</p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Join a school where every student is known, supported, and challenged.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
          The application process is welcoming and transparent. We review each student's profile, learning potential, and personal strengths.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <article className="step-card">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">Step 1</p>
          <h2 className="mt-4 text-2xl text-slate-900">Complete the application</h2>
          <p className="mt-3 text-slate-600">Provide academic history, interests, and goals so we can match students with the best learning path.</p>
        </article>
        <article className="step-card">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">Step 2</p>
          <h2 className="mt-4 text-2xl text-slate-900">Meet our community</h2>
          <p className="mt-3 text-slate-600">Attend a campus tour or virtual meeting to experience our academic culture and campus spirit.</p>
        </article>
        <article className="step-card">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">Step 3</p>
          <h2 className="mt-4 text-2xl text-slate-900">Receive your offer</h2>
          <p className="mt-3 text-slate-600">Get a timely decision and next steps that guide you through enrollment and orientation.</p>
        </article>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-shell">
          <h3 className="text-xl text-slate-900">Academic support</h3>
          <p className="mt-3 text-slate-600">
            Every student receives guidance from teachers and counselors to help them succeed in class and beyond.
          </p>
        </div>
        <div className="card-shell">
          <h3 className="text-xl text-slate-900">Scholarships & resources</h3>
          <p className="mt-3 text-slate-600">
            Financial aid and program-based scholarships are available to ensure access to quality education.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AdmissionPage;
