import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/consulta")({
  component: ConsultaFallback,
  head: () => ({
    meta: [
      { title: "Your Reading · The Intuitive" },
      { name: "description", content: "Your personalized reading with The Intuitive." },
    ],
  }),
});

function ConsultaFallback() {
  return (
    <main>
      <h1>Your Reading · The Intuitive</h1>
    </main>
  );
}
