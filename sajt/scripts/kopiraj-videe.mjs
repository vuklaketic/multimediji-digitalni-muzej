// Kopira video priloge iz ../video u public/videos pre pokretanja i build-a sajta.
// Videi se čuvaju samo u folderu video/ (zadužen Filip), da ne bi bili duplirani u repou.
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sajt = join(dirname(fileURLToPath(import.meta.url)), "..");
const izvor = join(sajt, "..", "video");
const cilj = join(sajt, "public", "videos");

if (!existsSync(izvor)) {
  console.warn("Folder video/ nije pronađen, videi nisu kopirani.");
  process.exit(0);
}
mkdirSync(cilj, { recursive: true });
const fajlovi = readdirSync(izvor).filter((f) => /\.(mp4|webm)$/i.test(f));
for (const f of fajlovi) cpSync(join(izvor, f), join(cilj, f));
console.log(`Kopirano videa: ${fajlovi.length}`);
