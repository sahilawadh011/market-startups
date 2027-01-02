import Link from "next/link";

export default function Card({ title, description, actionLabel, actionHref, children }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="font-semibold">{title}</h2>
      {description && <p className="mt-2 text-sm text-slate-600">{description}</p>}
      {children}
      {actionHref && (
        <Link href={actionHref} className="mt-4 inline-block text-sm font-medium text-emerald-700">{actionLabel} →</Link>
      )}
    </article>
  );
}
