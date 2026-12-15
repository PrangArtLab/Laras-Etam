# Status Rebuild Laras Etam

## 1. Kemungkinan penyebab playback, beranda, dan login "hilang"
Transkrip sesi (docs/PERCAKAPAN.md) mencatat pekerjaan yang sudah ada di repositori dalam rentang commit `797bec9` sampai `285542a`, termasuk rekaman gamelan dan ribbon bertab. Commit tersebut BELUM di-push.
Zip ini disusun dari berkas upload, sehingga kemungkinan tidak memuat commit tersebut. Versi yang Anda lihat "berubah drastis" bisa jadi karena itu.
Langkah: di komputer Anda, jalankan `git log --oneline 797bec9..HEAD` dan kirim folder repositori lengkap (termasuk `.git`).

## 2. Lisensi sampel gamelan (harus diselesaikan sebelum rilis)
- Berkas LICENSE di repositori: The Artistic License 2.0 (menurut transkrip).
- Freesound: CC BY 3.0.
Keduanya bertentangan. Jangan didistribusikan sampai pihak berwenang membaca lisensinya.

## 3. Font
- `kridhamardawa-regular.ttf` dan `kridhamardawa-bold.ttf`: name table hanya berisi hak cipta (© 2020 KHP Kridhamardawa). Tidak ada teks lisensi. `fsType=0` (boleh dipasang). Tanggal versi: regular 17 Juli 2020, bold 14 Juli 2020.
- Keputusan sementara: font tidak dibundel. Pengguna mengunggah sendiri, sesuai README.
- `colrJianpu.ttf`: font warna (COLR/CPAL), 8255 glif. `fsType=4` (preview dan cetak). Tidak ada teks lisensi. Belum dibundel.

## 4. Katalog instrumen tidak lengkap
`types.ts` mendefinisikan 79 tipe instrumen. 42 di antaranya tidak punya entri di `audio/instrumentCatalog.ts`, misalnya sindhen, gerong, kendhang_tong, seluruh instrumen Bali (ugal, jublag, jegogan, reyong, dst.), Sunda, dan Betawi, serta ketipung_kutai.
`notasi/midiInstruments.ts` sudah mencakup seluruh 79 tipe.

## 5. Tanda ekspresi dan dinamika
Semua 13 tanda ekspresi dan 10 tanda dinamika di `types.ts` sudah dirujuk di kode. Belum diverifikasi bahwa semuanya tampil di UI dan bisa diinput dari keyboard.

## 6. Keymap
`kridhamardawa_keymap.json` dan `kridhamardawa_keymap_1.json` identik (14582 byte).
`Arsitektur_aplikasi_notasi_musik_web.md` dan `_1.md` identik (26452 byte).

## 7. Backlog dari transkrip (ringkas)
- Verifikasi suara oleh pendengar (belum pernah didengar).
- Sampel kempul belum ada sumber berlisensi.
- Kethuk dan kempyang belum punya kunci instrumen di sampleBank.
- Editor belum diuji di perangkat nyata (ribbon, sidebar, palet).
- Pemisahan commit belum bersih.

## 8. Perbaikan yang sudah dilakukan (sesi ini)
- `index.html` yang diunggah ternyata berisi CSS, bukan HTML. Akibatnya tidak ada `#root` dan `main.tsx` tidak dimuat, sehingga aplikasi tidak tampil. Sudah diganti dengan HTML entry yang benar.
- Token desain Kalimantan (dari berkas yang salah nama) dipindahkan ke `src/index.css`, karena `main.tsx` mengimpor berkas itu. Versi lama disimpan di `docs/index.studio-modern.legacy.css`.
- `scripts/build-offline.mjs` dibuat. Skrip ini memakai mode singlefile di `vite.config.ts` dan menghasilkan `dist/laras-etam-offline.html`.

## 9. Hasil pemeriksaan CI (dijalankan di sandbox, Node 22)
- `npm run lint`: lolos
- `npm run lint:rules`: lolos
- `npm test`: 34 dari 34 lolos
- `npm run build`: lolos. Menghasilkan `dist/index.html`, `dist/404.html`, dan `dist/laras-etam-offline.html`.
- Kata "jianpu": tidak ditemukan di kode, UI, atau dokumentasi (kecuali transkrip dan dokumen status).

## 10. Belum diverifikasi (blokir deploy)
- Tampilan dan perilaku di browser nyata: belum dibuka di browser, jadi beranda, playback, dan keyboard belum dilihat langsung.
- Repositori: commit `797bec9..285542a` belum di-push dan tidak ada di zip ini.
- Sampel gamelan: `public/samples/` kosong, dan lisensinya bertentangan (Artistic License 2.0 vs CC BY 3.0).
- Katalog instrumen: 42 dari 79 tipe belum punya entri.
- Login Google dan Google Drive: belum diuji. Domain GitHub Pages harus ditambahkan ke Authorized domains Firebase (lihat README).
- Font Kridhamardawa dan colrJianpu: belum dibundel, karena lisensinya belum jelas.

## 11. Port prototipe HTML ke React (tahap 1)
Keputusan: tampilan dan perilaku prototipe dipindahkan ke proyek React, dengan login Google, Google Drive, sampel rekaman, dan tes dipertahankan.

Sudah dikerjakan (belum tersambung ke `App.tsx`):
- `src/ui/shell/terminology.ts`: istilah per mode (angka: Birama/Ketukan; kepatihan: Gatra/Sabetan; campuran: keduanya).
- `src/ui/shell/ribbonTabs.ts` dan `RibbonShell.tsx`: 10 grup menu dengan navigasi panah, Home, End (pola tablist).
- `src/ui/shell/HomeHub.tsx`: beranda buat partitur baru tanpa templat. Kolom laras dan nada dasar tampil sesuai mode.
- `tests/shell.test.ts`: 5 tes. Total tes: 39, semua lolos.

Keputusan yang masih diperlukan sebelum tahap berikutnya:
- Model data. Prototipe memakai model sederhana (`tracks > measures > slots`). Proyek memakai model `Score > bagian > instrumen > gatra > sel > lapisan` yang lebih kaya. Perlu diputuskan: adaptor ke model proyek, atau model prototipe diperluas.

Perbaikan prototipe yang harus ikut dibawa:
- Fungsi `exportScoreMIDI()` terpotong (error sintaks).
- Simbol kendhang dan ornamen dibuat sendiri, harus diganti dari keymap JSON.
- Pemetaan tombol `tong` (Shift+O), `lang` (;), dan kempul-kenong tidak sesuai keymap.
- Login dan Drive harus diganti dengan integrasi nyata.
- Audio prototipe harus diganti dengan sampel rekaman.
- Ekspor PDF harus dibuat, bukan hanya `window.print()`.

Belum diverifikasi: tampilan di browser (komponen belum dipasang di App).
