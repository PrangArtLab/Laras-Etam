# Pemeriksaan Font yang Diunggah

## Kridhamardawa (regular dan bold)
- Berkas: `kridhamardawa-regular.ttf` (v1.00, 17 Juli 2020), `kridhamardawa-bold.ttf` (v1.00, 14 Juli 2020).
- Tanggal rilis di metadata font adalah 17 dan 14 Juli 2020. Dua sumber dalam dokumen arsitektur menyebut 23 atau 24 Juli, sehingga tidak satu pun cocok.
- Pemberitahuan hak cipta: "© 2020 KHP Kridhamardawa Karaton Ngayogyakarta Hadiningrat". Tidak ada teks lisensi yang menyatakan boleh didistribusikan.
- fsType = 0 (installable). Bit ini hanya menandai boleh di-embed secara teknis, bukan izin hukum.
- Cakupan karakter: 81 dari 81 karakter di `kridhamardawa_keymap.json` tersedia di cmap. Karakter keymap adalah ASCII, sehingga font memetakan simbol kepatihan ke kode ASCII.

Keputusan: font tidak dibundel ke repositori atau zip. Mekanisme unggah oleh pengguna dipertahankan, sesuai catatan lisensi di README.

## colrJianpu.ttf
- Nama font dan metadatanya menunjukkan notasi jianpu. Istilah ini tidak boleh dipakai di aplikasi.
- Hanya 26 dari 81 karakter keymap yang tersedia.
- fsType = 4 (preview and print). Font ini tidak boleh di-embed di web.

Keputusan: tidak dipakai dan tidak dimasukkan ke proyek.
