import Card from "../../components/Card";

const answers = [["Would use it", 71], ["Would pay for it", 46], ["Have this problem weekly", 63]];

export default function Results() {
  return (
    <>
      <h1 className="text-2xl font-bold">Homestay booking for villages</h1>
      <p className="text-sm text-slate-500">Sample data · 24 responses</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card title="Evidence from your respondents: Mixed" description="Based on 24 responses. This is not a prediction of success." />
        <Card title="Survey answers">
          {answers.map(([label, pct]) => (
            <div key={label} className="mt-3 text-sm">
              <div className="flex justify-between"><span>{label}</span><span>{pct}%</span></div>
              <div className="mt-1 h-2 rounded bg-slate-200"><div className="h-2 rounded bg-emerald-600" style={{ width: `${pct}%` }} /></div>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
}
