import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "The Prosperity Code · 8-day guided audio program" },
      {
        name: "description",
        content:
          "The Prosperity Code: a guided audio ritual with The Intuitive, five minutes a day for eight days, plus four guides. $37, one-time payment, 30-day refund.",
      },
    ],
  }),
});

function Index() {
  return (
    <main>
      <h1>The Prosperity Code</h1>
      <p>
        <a href="/tiragem">A Reading with The Intuitive</a>
      </p>
    </main>
  );
}
