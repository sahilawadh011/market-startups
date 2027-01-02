"use client";
import Link from "next/link";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Dashboard", "/dashboard"],
  ["New Idea", "/ideas/new"],
  ["Results", "/results"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-lg font-bold text-emerald-700">market-startups</Link>
        <button className="rounded border px-3 py-1 text-sm md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          Menu
        </button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 text-sm md:flex md:w-auto md:flex-row md:items-center md:gap-6`}>
          {links.map(([label, href]) => (
            <li key={href}><Link href={href} onClick={() => setOpen(false)}>{label}</Link></li>
          ))}
          <li><Link href="/login" className="rounded-full bg-emerald-700 px-4 py-1.5 text-white"><svg aria-hidden="true" viewBox="0 0 24 24" className="mr-1 inline h-4 w-4" fill="currentColor"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0z" /></svg>Log in</Link></li>
        </ul>
      </nav>
    </header>
  );
}
