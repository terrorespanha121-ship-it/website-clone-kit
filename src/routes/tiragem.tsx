import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/tiragem")({
  component: TiragemFallback,
  head: () => ({
    meta: [
      { title: "Consulta com a Sensitiva" },
      { name: "description", content: "Descobre o que as cartas revelam sobre a tua vida." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function TiragemFallback() {
  return (
    <main>
      <h1>Consulta com a Sensitiva</h1>
      <p>Ativa o JavaScript para fazeres a tua leitura.</p>
    </main>
  );
}
