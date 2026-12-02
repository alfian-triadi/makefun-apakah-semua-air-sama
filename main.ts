import { mkdirSync, writeFileSync } from "node:fs";

// Satu baris jawaban: apakah semua air sama, dan kenapa?
// Ditulis tanpa newline di akhir agar jumlah karakter entry.txt tetap 109.
const line =
  "Tidak \u2014 semua air memang H\u2082O, tapi air hujan menyuburkan, air mata menyayat, dan air laut menenggelamkan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
