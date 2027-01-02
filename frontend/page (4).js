import Card from "../../components/Card";

const ideas = [
  { title: "Tiffin service for hostel students", city: "Dehradun", responses: 6 },
  { title: "Homestay booking for villages", city: "Almora", responses: 24 },
  { title: "Used textbook exchange", city: "Haldwani", responses: 0 },
];

export default function Dashboard() {
  return (
    <>
      <h1 className="text-2xl font-bold">My ideas</h1>
      <p className="text-sm text-slate-500">Sample data</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {ideas.map((idea) => (
          <Card key={idea.title} title={idea.title} description={`${idea.city} · ${idea.responses} responses`} actionLabel="View results" actionHref="/results" />
        ))}
      </div>
    </>
  );
}
