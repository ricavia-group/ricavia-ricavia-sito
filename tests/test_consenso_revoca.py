"""Il Worker cancella solo i cookie della finalità rifiutata e lascia al sito statico tutto il resto."""
import json, pathlib, shutil, subprocess, unittest

RADICE = pathlib.Path(__file__).resolve().parents[1]
PROVA = """
const w = (await import(process.argv[1])).default, env = { ASSETS: { fetch: async () => new Response('sito') } };
const chiedi = async (u, method = 'POST') => { const r = await w.fetch(new Request('https://ricavia.com' + u, { method }), env);
  return [r.status, r.headers.getSetCookie(), await r.text()] };
console.log(JSON.stringify([await chiedi('/consenso/revoca?stat'), await chiedi('/consenso/revoca?mkt'), await chiedi('/consenso/revoca?stat&mkt'),
  await chiedi('/consenso/revoca'), await chiedi('/consenso/revoca?stat', 'GET'), await chiedi('/cookie/', 'GET')]));
"""


@unittest.skipUnless(shutil.which("node"), "serve node")
class Revoca(unittest.TestCase):
    def test_cookie_cancellati(self):
        esito = subprocess.run(["node", "--input-type=module", "-e", PROVA, (RADICE / "worker" / "index.js").as_uri()],
                               capture_output=True, text=True, encoding="utf-8", timeout=30)
        self.assertEqual(esito.returncode, 0, esito.stderr)
        stat, mkt, tutti, nessuno, get, pagina = json.loads(esito.stdout)
        nomi = lambda r: [c.split("=")[0] for c in r[1]]
        self.assertEqual(nomi(stat), ["cfz_google-analytics_v4", "cfzs_google-analytics_v4"])
        self.assertEqual(nomi(mkt), ["cfz_facebook-pixel"])
        self.assertEqual(len(tutti[1]), 3)
        for c in tutti[1]:
            self.assertIn("; Domain=ricavia.com; Path=/; Max-Age=0;", c)
        self.assertEqual((nessuno[0], nessuno[1]), (204, []))
        self.assertEqual((get[0], get[1]), (405, []))
        self.assertEqual((pagina[0], pagina[2]), (200, "sito"))


if __name__ == "__main__":
    unittest.main()
