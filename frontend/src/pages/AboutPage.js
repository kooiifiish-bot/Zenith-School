function AboutPage() {
  return (
    <section className="page-shell space-y-12">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-5">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">About Zenith School</p>
          <h1 className="text-4xl font-semibold text-slate-900 sm:text-5xl">
            A caring school where rigorous learning, creativity, and leadership come together.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            We empower students to achieve academic success while building strong character, resilience, and global citizenship.
          </p>
        </div>
        <div className="rounded-[2rem] bg-slate-900 px-8 py-10 text-white shadow-2xl shadow-slate-900/20">
          <h2 className="text-2xl font-semibold">Our learning pillars</h2>
          <ul className="mt-6 space-y-4 text-slate-200">
            <li>• Academic excellence through inquiry, research, and problem solving.</li>
            <li>• Creative expression in arts, technology, and design.</li>
            <li>• Social-emotional learning and leadership development.</li>
          </ul>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card-shell">
          <h3 className="text-xl text-slate-900">Academic Programs</h3>
          <p className="mt-3 text-slate-600">
            From core literacy and mathematics to advanced STEM projects, our curriculum prepares students for college and beyond.
          </p>
        </div>
        <div className="card-shell">
          <h3 className="text-xl text-slate-900">Leadership & Service</h3>
          <p className="mt-3 text-slate-600">
            Student councils, service learning, and peer mentoring help learners develop confidence and responsibility.
          </p>
        </div>
        <div className="card-shell">
          <h3 className="text-xl text-slate-900">Learning Environment</h3>
          <p className="mt-3 text-slate-600">
            A modern campus with collaborative classrooms, digital resources, and support systems for every child.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
