const field = "mt-1 w-full rounded-lg border border-slate-300 p-2.5";

export default function Login() {
  return (
    <div className="mx-auto max-w-sm rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold">Log in</h1>
      <p className="mt-1 text-sm text-slate-600">Log in or sign up as a founder or mentor. Accounts are not connected yet.</p>
      <form className="mt-4 space-y-4 text-sm">
        <label className="block">Email<input type="email" className={field} placeholder="you@example.com" /></label>
        <label className="block">Password<input type="password" className={field} /></label>
        <label className="block">Role<select className={field}><option>Founder</option><option>Mentor</option></select></label>
        <button type="button" className="w-full rounded-lg bg-emerald-700 py-2.5 text-white">Log in</button>
      </form>
    </div>
  );
}
