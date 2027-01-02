import Link from "next/link";

export default function Hero() {
  return (
    <section className="grid items-center gap-8 rounded-2xl bg-emerald-50 p-6 md:grid-cols-2 md:p-10">
      <div>
        <h1 className="text-3xl font-bold md:text-4xl">Test your startup idea before you build it</h1>
        <p className="mt-3 text-slate-600">Collect real survey responses and find founders near you in Uttarakhand.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/ideas/new" className="rounded-lg bg-emerald-700 px-5 py-2.5 text-white">Submit an idea</Link>
          <Link href="/results" className="rounded-lg border border-emerald-700 px-5 py-2.5 text-emerald-700">See sample results</Link>
        </div>
      </div>
      <div className="rounded-xl bg-white p-5 shadow">
        <p className="text-xs uppercase text-slate-500">Sample data</p>
        <p className="mt-1 font-semibold">Tiffin service for hostel students</p>
        <p className="mt-3 text-sm text-slate-600">6 of 10 responses needed for a verdict</p>
        <div className="mt-2 h-2 rounded bg-slate-200"><div className="h-2 w-3/5 rounded bg-emerald-600" /></div>
      </div>
    </section>
  );
}
