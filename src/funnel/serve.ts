import consultaHtml from "./consulta.html?raw";
import homeHtml from "./home.html?raw";
import tiragemHtml from "./tiragem.html?raw";

const FUNNEL_PAGES: Record<string, string> = {
  "/": homeHtml,
  "/tiragem": tiragemHtml,
  "/consulta": consultaHtml,
};

function htmlResponse(body: string): Response {
  return new Response(body, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-cache",
    },
  });
}

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function redirect(location: string): Response {
  return new Response(null, {
    status: 307,
    headers: { location },
  });
}

export async function handleFunnelRequest(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname === "/tiragem/" || pathname === "/consulta/") {
    return redirect(pathname.slice(0, -1) + url.search);
  }

  if (pathname === "/api/track" && (request.method === "POST" || request.method === "GET")) {
    return jsonResponse({ ok: true });
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return null;
  }

  const page = FUNNEL_PAGES[pathname];
  if (page) {
    return htmlResponse(page);
  }

  return null;
}
