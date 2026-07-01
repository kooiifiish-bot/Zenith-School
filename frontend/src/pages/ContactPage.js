function ContactPage() {
  return (
    <section className="page-shell space-y-12">
      <div className="rounded-[2rem] bg-white p-10 shadow-2xl shadow-slate-200/60">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Contact & Support</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Connect with our admissions and academic teams.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          We are available to answer questions about school programs, enrollment, tuition support, and student life.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-xl font-semibold text-slate-900">Email</h2>
          <p className="mt-3 text-slate-600">admissions@zenithschool.edu</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-xl font-semibold text-slate-900">Admissions Phone</h2>
          <p className="mt-3 text-slate-600">+1 (555) 123-4567</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
          <h2 className="text-xl font-semibold text-slate-900">Visit Us</h2>
          <p className="mt-3 text-slate-600">123 Zenith Avenue, Cityville</p>
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-200 bg-slate-950 px-8 py-10 text-white shadow-xl shadow-slate-900/10">
        <h2 className="text-2xl font-semibold">Questions about learning programs?</h2>
        <p className="mt-4 text-slate-300 leading-8">
          Our academic advisors can help you explore grade-level programs, enrichment opportunities, and the individual support available at Zenith School.
        </p>
      </div>
    </section>
  );
}

export default ContactPage;
