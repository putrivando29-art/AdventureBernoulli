// Simulasi undian Serangan Penentu: memanggil Bernoulli.decisiveRoll(p) sebanyak N kali untuk tiap tahap.
// Pakai: npm run simulasi            (N = 1000)
//        npm run simulasi -- 10000   (N diatur lewat argumen)
// Hasil ditampilkan sebagai tabel dan disimpan ke scripts/hasil-simulasi.csv.
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));
const B = createRequire(import.meta.url)("../js/bernoulli.js");
// js/config.js dibaca persis seperti di game (lihat tests/bernoulli.test.js)
const src = readFileSync(path.join(dir, "..", "js", "config.js"), "utf8");
const { CONFIG } = await import("data:text/javascript," + encodeURIComponent(src));

const n = Number(process.argv[2] ?? 1000);
if (!Number.isInteger(n) || n <= 0) {
  console.error("N harus bilangan bulat positif, misalnya: npm run simulasi -- 1000");
  process.exit(1);
}

const baris = CONFIG.stages.map((s) => {
  const p = s.p / 100;
  let menang = 0;
  for (let i = 0; i < n; i++) if (B.decisiveRoll(s.p).X === 1) menang++;
  const proporsi = menang / n;
  const z = (proporsi - p) / Math.sqrt((p * (1 - p)) / n);
  return { tahap: s.id, p, n, menang, proporsi, z };
});

console.table(baris.map((r) => ({ tahap: r.tahap, p: r.p, n: r.n, menang: r.menang, proporsi: r.proporsi.toFixed(4), z: r.z.toFixed(3) })));
console.log("|z| > 1,96 berarti proporsi menyimpang dari p pada taraf 5% (diharapkan sekitar 1 dari 20 tahap secara kebetulan).");

const csv = ["tahap,p,n,menang,proporsi,z", ...baris.map((r) => [r.tahap, r.p, r.n, r.menang, r.proporsi.toFixed(4), r.z.toFixed(4)].join(","))].join("\n") + "\n";
writeFileSync(path.join(dir, "hasil-simulasi.csv"), csv);
console.log("Tersimpan: scripts/hasil-simulasi.csv");
