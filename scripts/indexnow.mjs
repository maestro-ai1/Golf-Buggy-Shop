// Ping IndexNow (Bing, Yandex, etc.) with every sitemap URL, or only the URLs passed as arguments.
// Run AFTER the deploy is live: node scripts/indexnow.mjs [url ...]
const HOST = 'buggiesforsale.com.au';
const KEY = 'bfs-indexnow-key-2026';
let urls = process.argv.slice(2);
if (!urls.length) {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
}
const r = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs, HTTP ${r.status}`);
process.exit(r.status === 200 || r.status === 202 ? 0 : 1);
