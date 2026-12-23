import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/tiragem")({
  component: TiragemFallback,
  head: () => ({
    meta: [
      { title: "A Reading with The Intuitive" },
      { name: "description", content: "Discover what the cards reveal about your life." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function TiragemFallback() {
  return (
    <main>
      <h1>A Reading with The Intuitive</h1>
      <p>Turn on JavaScript to get your reading.</p>
    </main>
  );
}
