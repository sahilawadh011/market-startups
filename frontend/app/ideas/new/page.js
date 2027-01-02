const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5";

export default function NewIdea() {
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-bold">Submit a new idea</h1>
      <p className="mt-1 text-sm text-slate-600">Describe the problem and who has it. Saving is not connected yet.</p>
      <form className="mt-6 space-y-4 text-sm">
        <label className="block">Idea title<input className={field} placeholder="Tiffin service for hostel students" /></label>
        <label className="block">Problem<textarea className={field} rows="4" placeholder="What problem are you solving?" /></label>
        <label className="block">Target customer<input className={field} placeholder="Who will pay for it?" /></label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">City<select className={field}><option>Dehradun</option><option>Haldwani</option><option>Almora</option></select></label>
          <label className="block">Industry<select className={field}><option>Food</option><option>Education</option><option>Tourism</option></select></label>
        </div>
        <button type="button" className="rounded-lg bg-emerald-700 px-5 py-2.5 text-white">Save idea</button>
      </form>
    </div>
  );
}
