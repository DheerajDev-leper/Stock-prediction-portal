function Footer() {
  return (
    <>
      <footer className="border-t border-slate-800 bg-slate-900 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          {/* Logo / Brand */}
          <h2 className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
            <span className="text-emerald-400">◆</span>
            Stock Portal
          </h2>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-slate-300">
            <a href="#" className="transition hover:text-emerald-400">
              Home
            </a>
            <a href="#" className="transition hover:text-emerald-400">
              About
            </a>
            <a href="#" className="transition hover:text-emerald-400">
              Contact
            </a>
            <a href="#" className="transition hover:text-emerald-400">
              Privacy Policy
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-6 max-w-7xl border-t border-slate-800 px-6 pt-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Stock Portal. All Rights Reserved.
        </div>
      </footer>
    </>
  );
}

export default Footer;