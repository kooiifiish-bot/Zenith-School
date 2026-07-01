function Footer() {
  return (
    <footer className="site-footer border-t border-slate-200 py-10">
      <div className="header-container grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <p className="text-base font-semibold text-slate-900">Zenith School</p>
          <p className="text-sm text-slate-600">A balanced learning community with strong academics, character development, and student opportunity.</p>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-700">Explore</p>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>Home</li>
            <li>About</li>
            <li>Admission</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-700">Contact</p>
          <p className="text-sm text-slate-600">admissions@zenithschool.edu</p>
          <p className="text-sm text-slate-600">+1 (555) 123-4567</p>
        </div>
      </div>
      <div className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
        © 2026 Zenith School. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
