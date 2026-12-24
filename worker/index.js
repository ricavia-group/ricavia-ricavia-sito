/* Unico compito: cancellare i cookie di Zaraz della finalità rifiutata. Sono HttpOnly, dal browser non si possono togliere.
   Tutto il resto è il sito statico (vedi run_worker_first in wrangler.jsonc). */
const COOKIE = {
  stat: ["cfz_google-analytics_v4", "cfzs_google-analytics_v4"],
  mkt: ["cfz_facebook-pixel"],
};
export default {
  async fetch(richiesta, env) {
    const url = new URL(richiesta.url);
    if (url.pathname !== "/consenso/revoca") return env.ASSETS.fetch(richiesta);
    if (richiesta.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
    const headers = new Headers({ "Cache-Control": "no-store" });
    for (const finalita in COOKIE) {
      if (!url.searchParams.has(finalita)) continue;
      // stesso dominio e percorso usati da Zaraz, altrimenti il browser non li riconosce come gli stessi cookie
      for (const nome of COOKIE[finalita]) headers.append("Set-Cookie", `${nome}=; Domain=ricavia.com; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`);
    }
    return new Response(null, { status: 204, headers });
  },
};
