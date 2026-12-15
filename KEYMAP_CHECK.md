# Pemeriksaan Keymap Kridhamardawa terhadap Kode

Sumber acuan: `src/notasi/kridhamardawa_keymap.json` (84 entri, dari Petunjuk Teknis Font Kridhamardawa hlm. 2–14).
PDF petunjuk teknis belum tersedia di proyek, sehingga temuan di bawah diverifikasi terhadap JSON, bukan PDF.

## Cocok
- Oktaf: q–u = oktaf rendah (titik bawah); 1–7 = tengah; Shift+1–7 = tinggi (titik atas). Sesuai `keyboard.ts`.
- Sekuens 8→7 (rendah) dan 9→7 (tinggi) sesuai `keyboard.ts`.
- Kolotomik (N, P, =, -, G, Shift+0/9/G/=), tanda harga (J, K, L), vokal (Z, X, C, `, ,), rebab (Shift+/ dan Shift+\), kendhang, dan penanda: sesuai `keyboard.ts`.

## Tidak cocok atau perlu verifikasi
1. **Label oktaf di `HelpModal.tsx` terbalik.** Teks menulis "Oktaf Agĕng (Titik Bawah)" untuk Shift+1–7, dan "Oktaf Alit (Titik Atas)" untuk q–u. JSON menyatakan kebalikannya: q–u = rendah dengan titik bawah, Shift+1–7 = tinggi dengan titik atas.
2. **Plesedan (Shift+Q–U) tidak ada di JSON.** `keyboard.ts` (baris ~327) dan `HelpModal.tsx` memakai Shift+Q–U untuk plesedan. Perlu dicek di PDF hlm. 3–14.
3. **Label "Agung" dan "Alit" di `FontTestView.tsx`** mengikuti pemetaan `HelpModal`, sehingga ikut terbalik. Nama resmi oktaf perlu dikonfirmasi dari PDF.
4. **Sekuens 8→7 dan 9→7** ditandai JSON sebagai "belum diverifikasi di render".
