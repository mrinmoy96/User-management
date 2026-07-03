const Navbar = () => {
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs tracking-widest text-pine">No. 001</span>
          <h1 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
            User Registry
          </h1>
        </div>
        <p className="hidden font-mono text-xs uppercase tracking-widest text-muted sm:block">
          Admin Console
        </p>
      </div>
    </header>
  );
};

export default Navbar;
