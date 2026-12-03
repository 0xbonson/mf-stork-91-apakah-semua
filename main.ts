import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT = "Semua air H2O, sampai bos bilang 'kita ngobrol sebentar'; lalu airnya keluar dari mata, bukan dari kran.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, `${ENTRY_TEXT}\n`, "utf8");
