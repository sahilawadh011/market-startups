const repo = "https://github.com/sahilawadh011/market-startups";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm text-slate-500">
        <span>© 2027 market-startups</span>
        <div className="flex items-center gap-4">
          <a href="#">About</a>
          <a href="#">Privacy</a>
          <a href={repo} aria-label="GitHub">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1-.3-2-1-2 3-.3 6-1.5 6-6a5 5 0 0 0-1-3c.2-1 .2-2-.2-3 0 0-1-.3-3 1a11 11 0 0 0-6 0C7.8 3.700 6.800 4 6.800 4c-.4 1-.4 2-.2 3a5 5 0 0 0-1 3c0 4.500 3 5.700 6 6-.6.500-1 1.300-1 2.500V22" /></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
