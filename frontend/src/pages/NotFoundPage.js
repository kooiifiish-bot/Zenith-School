function NotFoundPage() {
  return (
    <section className="page-shell text-center">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-14 shadow-xl shadow-slate-200/40">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Page not found</p>
        <h1 className="mt-4 text-5xl font-semibold text-slate-900">404</h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          The page you are looking for does not exist. Use the navigation above to return to the site.
        </p>
      </div>
    </section>
  );
}

export default NotFoundPage;
