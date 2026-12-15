# Berkas yang Belum Ada (perlu diunggah atau dibuat)

Semua 101 berkas yang Anda unggah sudah disusun ke struktur proyek dan semua impor relatif sudah terpenuhi.
Berkas berikut belum ada:

| No | Lokasi | Dampak jika belum ada |
|---|---|---|
| 1 | `scripts/build-offline.mjs` | `npm run build` GAGAL. Dibutuhkan oleh skrip `build` dan `build:offline` di package.json, serta tombol unduh HTML luring. |
| 2 | `public/samples/**` (WAV/MP3 per instrumen) | Sampel tidak dimuat. Suara turun ke sintesis Web Audio yang tidak realistis untuk gamelan. Struktur folder ada di komentar `src/audio/sampleBank.ts`. Sampel piano Salamander dirujuk di `instrumentCatalog.ts` (berkas `A0.mp3`, `C1.mp3`, dst.). |
| 3 | `public/fonts/Kridhamardawa-*.ttf` | Opsional. Tanpa font ini aplikasi memakai renderer vektor bawaan. |
| 4 | `assets/aistudio/Petunjuk_Teknis_Font_Kridhamardawa_b7771b63.pdf` | Tautan PDF panduan font di `src/notasi/fontLoader.ts` rusak. |
| 5 | Versi awal aplikasi (berkas atau tangkapan layar) | Diperlukan untuk mengembalikan beranda, halaman depan, dan kredit seperti semula. |

Catatan: `node_modules/` belum ada. Jalankan `npm install` di awal.
