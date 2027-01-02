import Hero from "../components/Hero";
import Card from "../components/Card";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <Card image="/idea.svg" title="Submit your idea" description="Describe the problem, your customer and your city." actionLabel="Start" actionHref="/ideas/new" />
        <Card image="/survey.svg" title="Survey real people" description="Share one link. Respondents need no account." actionLabel="My ideas" actionHref="/dashboard" />
        <Card image="/chart.svg" title="Read the evidence" description="See what your respondents said, with the response count." actionLabel="Sample results" actionHref="/results" />
      </section>
    </>
  );
}
