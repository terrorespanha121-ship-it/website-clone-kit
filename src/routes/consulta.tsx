import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/consulta")({
  component: ConsultaFallback,
  head: () => ({
    meta: [
      { title: "A Tua Leitura · A Sensitiva" },
      { name: "description", content: "A tua leitura personalizada com A Sensitiva." },
    ],
  }),
});

function ConsultaFallback() {
  return (
    <main>
      <h1>A Tua Leitura · A Sensitiva</h1>
    </main>
  );
}
