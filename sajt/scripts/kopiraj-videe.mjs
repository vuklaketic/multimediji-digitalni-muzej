// Kopira video i audio priloge iz ../video i ../audio u public/videos i public/audio
// pre pokretanja i build-a sajta. Mediji se čuvaju samo u folderima video/ i audio/,
// da ne bi bili duplirani u repou.
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const sajt = join(dirname(fileURLToPath(import.meta.url)), "..");

function kopiraj(imeFoldera, cilj, ekstenzije, opis) {
  const izvor = join(sajt, "..", imeFoldera);
  if (!existsSync(izvor)) {
    console.warn(`Folder ${imeFoldera}/ nije pronađen, ${opis} nisu kopirani.`);
    return;
  }
  const odrediste = join(sajt, "public", cilj);
  mkdirSync(odrediste, { recursive: true });
  const fajlovi = readdirSync(izvor).filter((f) => ekstenzije.test(f));
  for (const f of fajlovi) cpSync(join(izvor, f), join(odrediste, f));
  console.log(`Kopirano (${opis}): ${fajlovi.length}`);
}

kopiraj("video", "videos", /\.(mp4|webm)$/i, "videi");
kopiraj("audio", "audio", /\.(mp3|ogg)$/i, "audio zapisi");
