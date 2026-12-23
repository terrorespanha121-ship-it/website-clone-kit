import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "O Código da Prosperidade · Programa áudio guiado em 8 dias" },
      {
        name: "description",
        content:
          "O Código da Prosperidade: um ritual áudio guiado pela Sensitiva, cinco minutos por dia durante oito dias, com quatro guias. 37 €, pagamento único, reembolso em 30 dias.",
      },
    ],
  }),
});

function Index() {
  return (
    <main>
      <h1>O Código da Prosperidade</h1>
      <p>
        <a href="/tiragem">Consulta com a Sensitiva</a>
      </p>
    </main>
  );
}
