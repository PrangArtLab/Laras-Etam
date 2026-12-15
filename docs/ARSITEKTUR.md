# Pisahkan data musik dari tampilan partitur web

Aplikasi notasi berbasis web yang meniru Avid Sibelius Ultimate sebaiknya dibangun di atas **model data JSON milik sendiri**, bukan di atas format .sib, karena tidak ditemukan spesifikasi publik untuk format biner itu. Model ini menyimpan setiap nada sebagai derajat laras, offset oktaf, akzidental, dan durasi, lalu renderer terpisah menggambar notasi kepatihan, notasi angka, dan staf standar dari data yang sama. Untuk font, nama **"Gridamawa" tidak ditemukan di web**. Kandidat terdekat adalah **Kridhamardawa**, font notasi gending dari Kraton Yogyakarta (2020) yang berbasis KepatihanPro, tetapi kesamaannya belum terbukti dan **lisensinya belum diketahui**, sehingga glif sebaiknya digambar sebagai SVG sendiri sampai lisensi jelas. Pola antarmuka Sibelius, yaitu ribbon, panel yang bisa didok, dan palette mengambang yang mengingat posisinya, dapat ditiru dengan library docking web yang sudah ada. Playback dengan bank General MIDI berbasis SF2 atau SF3 sudah layak secara teknis. Titik lemahnya adalah suara gamelan: **belum ditemukan bank gamelan gratis, lengkap, dan berlisensi jelas**, sementara kenong, suling, dan gambus tidak ditemukan sama sekali sebagai sampel terbuka. Keputusan paling mendesak adalah memastikan lisensi font dan sampel sebelum ada yang didistribusikan.

## Model JSON sendiri lebih aman daripada membaca .sib

Format native Sibelius sulit dijadikan fondasi. PRONOM mencatat Sibelius Score sebagai `fmt/1990` dengan ekstensi .sib dan signature biner `0F534942454C495553`, tetapi hanya mencantumkan versi 2022.7 sampai 2022.11 dan tidak menyatakan apakah formatnya terdokumentasi ([PRONOM fmt/1990](https://pronom.nationalarchives.gov.uk/fmt/1990)). Dokumentasi developer Avid hanya menyebut bahwa layanan cloud menerima **.sco/.sib, MusicXML, dan PDF**, tanpa menjelaskan struktur file ([Avid developer: introduction](https://developer.avid.com/sibelius/public/introduction.html); [Avid developer: FAQ](https://developer.avid.com/sibelius/public/faqs.html)). Blog Ashley Blewer (2024) menyebut bahwa "official format definition is now online", tetapi halaman Library of Congress yang dimaksud tidak berhasil dibuka, dan blog yang sama menyebut lisensi Sibelius "expressly forbids" reverse engineering ([Ashley Blewer](https://bits.ashleyblewer.com/blog/2024/01/26/researching-file-formats-22-sibelius/)). Dua sumber ini bertentangan, sehingga parser .sib tidak boleh menjadi jalur utama.

Sumber kebenaran sebaiknya berupa **JSON dengan field `schemaVersion`** di akar dokumen, dengan entitas score, parts, staves, measures, dan events (not, istirahat, akord, dinamika, arahan). Layout (halaman, sistem, posisi) dipisah dari data musik. Pemisahan ini mengikuti MusicXML, yang membedakan `score-partwise` dan `score-timewise`, dan MuseScore, yang menyimpan .mscz sebagai arsip zip berisi XML dan gambar ([MuseScore Handbook](https://musescore.org/en/handbook/file-formats)). Untuk penyimpanan, pola arsip zip berisi JSON dan aset bisa ditiru, dengan autosave berkala ke IndexedDB. Pola undo yang paling cocok adalah **command pattern** dengan log perintah yang bisa dibalik, seperti pada Qt Undo Framework ([Qt 6.8, Undo Framework](https://doc.qt.io/qt-6.8/qundo.html)). Catatan riset ini tidak menemukan sumber khusus notasi untuk autosave dan migrasi skema, jadi kedua bagian itu bersumber dari praktik rekayasa umum.

Pertukaran data memakai MusicXML. Versi 4.0 tersedia di W3C, dan file .mxl adalah arsip zip dengan `META-INF/container.xml` yang menunjuk ke root MusicXML ([W3C: Compressed .MXL Files](https://www.w3.org/2021/06/musicxml40/tutorial/compressed-mxl-files)). Simbol yang tidak punya elemen khusus bisa disimpan di `<other-notation>`, tetapi tanpa atribut `smufl` aplikasi lain **tidak akan mengenalinya** ([W3C: other-notation](https://www.w3.org/2021/06/musicxml40/musicxml-reference/elements/other-notation)). Artinya, ekspor MusicXML membawa not standar dengan baik, sedangkan informasi kepatihan dan notasi angka akan hilang bagi aplikasi lain. Kehilangan ini harus didokumentasikan kepada pengguna. Laporan forum MuseScore tentang impor MusicXML hasil ekspor Sibelius juga muncul, tetapi belum diverifikasi satu per satu, sehingga impor harus diuji per versi Sibelius.

| Format | Peran yang disarankan | Catatan dari riset |
|---|---|---|
| .sib / .sibx | Tidak dipakai sebagai sumber | Tidak ada spesifikasi publik terverifikasi; klaim .sibx belum terkonfirmasi |
| MusicXML / .mxl | Impor dan ekspor pertukaran | Standar W3C; kehilangan informasi kepatihan dan angka |
| MEI | Tidak dipakai, kecuali arsip akademik | Disebut "an encoding framework, not a data format" ([MEI v5](https://music-encoding.org/guidelines/v5/content/introduction.html)); terlalu kompleks untuk aplikasi web |
| Guitar Pro | Tidak dipakai | Berorientasi tab gitar dan bass; struktur GP6/GP7 belum diverifikasi |
| JSON versi + zip | Sumber kebenaran | Model milik sendiri, bisa memuat notasi kustom tanpa batasan skema luar |

## Gridamawa belum ditemukan, jadi glif kepatihan perlu jalur sendiri

Pencarian "Gridamawa" hanya menghasilkan font lain dengan nama mirip, seperti Grida dari Max Glimm Type, tanpa kaitan dengan notasi gamelan ([MyFonts - Grida](https://myfonts.com/collections/grida-font-max-glimm-type)). Kandidat terdekat adalah **Kridhamardawa**, yang dirilis Kraton Yogyakarta secara daring pada 2020 sebagai alternatif penulisan notasi gending. Font ini tersedia dalam versi regular dan tebal, dan menurut rilis resminya bisa menghemat ruang hingga 40 persen ([Djawanews](https://www.djawanews.com/berita-hari-ini/berita-jogja-kraton-yogyakarta-rilis-font-kridhamardawa-untuk-notasi-gending-gamelan-1224)). Wikipedia menyebut font ini berbasis KepatihanPro dengan glif yang lebih gelap dan tinggi baris yang dikurangi ([Wikipedia - Gamelan notation](https://en.wikipedia.org/wiki/Gamelan_notation)). Dua sumber juga tidak sepakat soal tanggal rilis, 23 Juli menurut Djawanews dan 24 Juli menurut Wikipedia. Apakah Kridhamardawa adalah font yang dimaksud pengguna belum terbukti. Kedua nama mirip secara bunyi, tetapi itu saja belum cukup untuk menyimpulkan bahwa keduanya sama.

KepatihanPro lebih tua dan lebih jelas asal-usulnya. Font Kepatihan dibuat Carter Scholz pada 1987 dan dianggap font notasi gamelan pertama, lalu versi PostScript dibuat Matthew Arciniega (1994) dan versi TrueType oleh Raymond Weisling (2000) ([Wikipedia](https://en.wikipedia.org/wiki/Gamelan_notation)). Weisling mencatat bahwa KepatihanPro tidak memiliki varian bold atau italic yang sebenarnya ([KepatihanNotes.pdf](https://www.gamelan.org/library/fonts/KepatihanNotes.pdf)). Halaman unduhan gamelan.org tidak mencantumkan lisensi, tahun, atau encoding Unicode ([gamelan.org - KepatihanPro](https://gamelan.org/?p=4380)). Font-font Kepatihan lama memakai encoding non-Unicode, dengan huruf ASCII yang diberi glif kepatihan, sehingga **tidak ada pemetaan Unicode resmi** untuk notasi ini.

Pemetaan terdekat yang tersedia secara publik adalah **Doulos SIL Cipher** beserta keyboard Keyman "Cipher Music (SIL)". Font ini menempatkan simbol pada titik kode standar Unicode, dan keyboard-nya memakai overline sebagai default untuk kepatihan Indonesia ([Keyman](https://help.keyman.com/keyboard/sil_cipher_music)). Keyman juga memakai combining overline dan underline, tetapi keyboard itu menyebut Graphite, bukan OpenType, sebagai mesin shaping. Browser mungkin tidak menempatkan combining mark itu dengan benar, dan ini belum diuji. Karena itu aplikasi web sebaiknya **tidak menyimpan simbol sebagai karakter Unicode**, melainkan menyimpan angka 1 sampai 7 dengan atribut oktaf, durasi, dan tanda, lalu merendernya.

Renderer yang paling praktis mengikuti pola abc2svg, yang menulis angka sebagai SVG `<text>`, lalu menggambar aksidental sebagai path dan garis durasi sebagai path horizontal ([abc2svg gamelan-1.js](https://web.do.metacpan.org/dist/App-Music-ChordPro/view/lib/ChordPro/res/abc/abc2svg/gamelan-1.js)). Dengan pola ini, font Kridhamardawa atau KepatihanPro bisa dimuat lewat `@font-face` jika lisensinya mengizinkan, dan jika tidak, glif digambar sendiri. VexFlow dan Verovio memakai font SMuFL dan memerlukan proses pembuatan font sebelum dipakai, sehingga kurang cocok untuk kepatihan ([VexFlow wiki](https://github.com/0xfe/vexflow/wiki/VexFlow-Font-Rendering); [Verovio book: SMuFL](https://book.verovio.org/advanced-topics/smufl.html)). Jika suatu saat font bisa disematkan, lisensi SIL OFL mensyaratkan paket font lengkap ikut disediakan, versi modifikasi tidak boleh dijual sendiri, dan nama font cadangan tidak boleh dipakai untuk versi yang diubah ([OFL FAQ](https://openfontlicense.org/ofl-faq/)). Lisensi Kridhamardawa dan KepatihanPro belum diketahui, dan Doulos SIL Cipher disebut OFL hanya dalam ringkasan Wikipedia, sehingga ketiganya harus diperiksa dari paket aslinya.

Notasi angka Indonesia menghadapi masalah berbeda. Tidak ditemukan standar tertulis dari Kemendikbud atau lembaga lain, dan sumber yang ada berbeda satu sama lain. Oleh karena itu, konvensi sebaiknya dibuat **konfigurasi yang bisa diatur**, dengan default yang didokumentasikan.

| Elemen | Konvensi yang tercatat | Sumber |
|---|---|---|
| Nada | Angka 1 sampai 7 untuk do sampai si; 0 untuk istirahat | [Wikipedia](https://en.wikipedia.org/wiki/Numbered_musical_notation) |
| Oktaf | Satu titik per oktaf, ditumpuk vertikal; solmisasi-lily menulis dua titik mendatar | [Wikipedia](https://en.wikipedia.org/wiki/Numbered_musical_notation); [solmisasi-lily](https://henriyulianto.github.io/solmisasi-lily) |
| Durasi | Angka biasa = seperempat; garis bawah membagi dua; tanda hubung menambah satu ketukan; titik menambah setengah nilai | [Wikipedia](https://en.wikipedia.org/wiki/Numbered_musical_notation) |
| Garis durasi | Wikipedia memakai garis bawah; solmisasi-lily memakai balok horizontal di atas | [solmisasi-lily](https://henriyulianto.github.io/solmisasi-lily) |
| Kres dan mol | "/" setelah angka untuk naik setengah nada; "\\" untuk turun, misalnya 1/ = Cis | [Wikipedia](https://en.wikipedia.org/wiki/Numbered_musical_notation) |
| Kunci | Mayor 1=F♯, minor 6=f | [solmisasi-lily](https://henriyulianto.github.io/solmisasi-lily) |
| Kepatihan | Titik untuk oktaf; pin untuk nada yang berlanjut; gong (lingkaran), kenong (^), kempul (ˇ), ketuk (+), kempyang (–) | [Wikipedia](https://en.wikipedia.org/wiki/Gamelan_notation) |

Tabel ini menunjukkan dua hal. Pertama, garis di atas dan di bawah angka tidak konsisten antarsumber, bahkan Wikipedia mencatat bahwa garis atas dan bawah untuk pembagian durasi tidak selalu sama dalam praktik. Kedua, tanda colotomic kepatihan (gong, kenong, kempul, ketuk) disebut Wikipedia "may be omitted" karena tidak disepakati sebagai standar. Aplikasi sebaiknya menyediakan profil konfigurasi: gaya titik oktaf, posisi garis durasi, simbol kres dan mol, nada dasar, dan tampil atau tidaknya tanda colotomic. Default-nya harus disetujui guru atau dicocokkan dengan buku teks yang dipakai di sekolah.

## Pola Sibelius dapat ditiru dengan shell dockable dan palette mengambang

Sibelius Ultimate menyusun perintah dalam ribbon dengan tab File, Home, Note Input, Notations, Text, Play, Layout, Appearance, Parts, Review, dan View ([Sibelius Reference 2020.3](https://resources.avid.com/SupportFiles/Sibelius/2020.3/Sibelius_Reference.pdf)). Ribbon diperkenalkan di Sibelius 7 dan menggantikan menu bar, dengan shortcut lama yang dipertahankan ([Scoring Notes, 2012](https://www.scoringnotes.com/opinion/reflecting-on-the-ribbon/)); sumber ini berupa opini penulis, bukan dokumentasi resmi. Panel terbagi dua jenis. Mixer, Ideas, Keyboard, dan Fretboard bisa didok di tepi jendela, sedangkan **Keypad, Navigator, dan Video adalah jendela tradisional yang tidak bisa didok** dan mengambang di atas jendela utama. Sibelius juga mengingat panel yang tampil beserta posisinya ([Sibelius Reference 2020.3, hlm. 813–814](https://resources.avid.com/SupportFiles/Sibelius/2020.3/Sibelius_Reference.pdf)). Status bar di bagian bawah menampilkan readout di kiri dan kontrol zoom di kanan. Rilis 2025.7 menambahkan opsi menyembunyikan ribbon dan status bar ([Whats New in Sibelius 2025.10](https://resources.avid.com/SupportFiles/Sibelius/2025.10/Whats_New_in_Sibelius.pdf)).

Pola ini membentuk tiga lapisan untuk versi web. Toolbar atas memakai **Radix Toolbar** yang menyediakan roving tabindex, navigasi panah, Home dan End, serta mengikuti pola WAI-ARIA ([Radix Toolbar](https://www.radix-ui.com/primitives/docs/components/toolbar); [W3C APG: Toolbar](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/)). Panel Inspector dan Properti berada di tepi kanan yang bisa didok. Palette seperti Keypad menjadi **jendela mengambang non-modal** yang digeser dari title bar dan mengingat posisinya. Untuk shell panel, dua library yang paling relevan adalah Dockview dan FlexLayout. Dockview (MIT untuk paket inti) mendukung floating group, popout window, drag tab dengan drop zone, dan serialisasi state ([dockview llms.txt](https://dockview.dev/llms.txt)). Fitur undo dan redo serta smart guides berada di paket enterprise yang berbayar. Satu uji LogRocket juga menyebut bahwa keyboard docking memerlukan paket enterprise ([LogRocket](https://blog.logrocket.com/can-workspace-replace-dockview-and-flexlayout/)). FlexLayout memakai model JSON dan menyediakan tombol float dan popout bawaan. Golden Layout v2 tidak disarankan untuk React oleh dokumentasinya sendiri ([Golden Layout v2](https://golden-layout.github.io/golden-layout/version-2)). Workspace dari react-resizable-panels baru dirilis (v4.16.0), tetapi perbandingannya hanya berasal dari satu artikel dengan satu aplikasi uji.

Partitur sendiri dirender sebagai SVG per halaman. Verovio menyediakan `renderToSVG(pageNo)` dan memakai id serta class MEI pada elemen SVG, sehingga pemilihan not dan bar bisa dilakukan lewat DOM ([Verovio book: CSS and SVG](https://book.verovio.org/interactive-notation/css-and-svg.html)). OpenSheetMusicDisplay menegaskan dirinya "a renderer, not a full interactive sheet music editor" ([OSMD README](https://unpkg.com/opensheetmusicdisplay@2.0.0/README.md)). Dokumen proyek Rescored menyebut SVG lebih lambat di atas 100 bar dan menyarankan canvas, tetapi tanpa benchmark ([Rescored](https://huggingface.co/spaces/calebhan/rescored/blob/main/docs/frontend/notation-rendering.md)). Karena itu, pilihan canvas atau SVG belum bisa diputuskan. Yang masuk akal adalah merender per halaman dan membuang halaman yang jauh dari viewport, seperti pola virtualisasi TanStack ([TanStack Table: Virtualization](https://tanstack.com/table/latest/docs/framework/react/guide/virtualization.md)).

Ada dua tuntutan dari standar yang perlu dipenuhi. Pertama, shortcut berbasis karakter tunggal, seperti tombol koma untuk Command Search di Sibelius, harus bisa dimatikan atau diremap, atau hanya aktif saat fokus berada di komponen yang tepat ([W3C: WCAG 2.1.4](https://www.w3.org/WAI/WCAG21/Understanding/character-key-shortcuts)). Sibelius memang memungkinkan remap ([Scoring Notes, Command Search](https://www.scoringnotes.com/tips/comma-sense-command-search-in-sibelius/)). Kedua, partitur SVG tidak dibaca sebagai musik oleh pembaca layar. Diperlukan lapisan teks yang mengumumkan seleksi, misalnya "birama 4, staf 2, not seperempat C4". Sumber untuk lapisan ini belum ditemukan.

## Gamelan menjadi titik lemah playback, bukan teknologi audio

Untuk instrumen General MIDI, teknologi sudah tersedia. **spessasynth_lib** berjalan di AudioWorklet pada thread terpisah, mendukung SF2, SF3, dan DLS, dan berlisensi Apache-2.0. Dokumentasinya menyebut bahwa Chromium memiliki batas memori tetap untuk soundfont besar, dan klaim soundfont 1 GB bisa dikecilkan hingga 5 MB dengan kompresi dan pemangkasan, meskipun ini klaim vendor ([spessasynth_lib README](https://unpkg.com/spessasynth_lib@3.25.16/README.md)). **soundfont-player** (MIT) lebih ringan dan menjadwalkan nada dengan `play(note, when)` memakai jam AudioContext, serta bisa memuat hanya nada yang didaftarkan untuk mengurangi waktu dekode ([soundfont-player README](https://unpkg.com/soundfont-player@0.12.0/README.md)). Ukuran bank yang tercatat adalah **35,9 MB** untuk MuseScore_General.sf3, **13,8 MB** untuk FluidR3Mono_GM.sf3, dan **5,7 MB** untuk TimGM6mb.sf2, dari dokumentasi MuseScore yang sudah lama ([MuseScore handbook](https://musescore.org/en/handbook/soundfonts)). **sfizz** via WebAssembly cocok untuk SFZ, tetapi demo sfizz-webaudio memuat semua sampel ke memori, sehingga bank besar seperti Sonatina (sekitar 500 MB tanpa kompresi) kemungkinan bermasalah di Chromium ([sfizz-webaudio](https://github.com/sfztools/sfizz-webaudio); [Sonatina](https://github.com/peastman/sso)). Angka **latensi** browser tidak ditemukan dari sumber yang bisa dikutip. `AudioContext.baseLatency` dan `outputLatency` adalah properti yang perlu dibaca dan diukur pada perangkat target ([web.dev: audio output latency](https://web.dev/articles/audio-output-latency?hl=th)).

Gamelan berbeda. Tidak ditemukan bank gamelan Indonesia yang lengkap, gratis, dan berlisensi jelas di level library. Yang ada adalah sampel lepas di Freesound dengan lisensi per file, dan semuanya belum cukup untuk membangun instrumen lengkap.

| Sumber | Isi | Lisensi yang tercatat | Status untuk aplikasi |
|---|---|---|---|
| Casa da Música Virtual Gamelan ([Freesound 261745](https://freesound.org/s/261745); [261996](https://freesound.org/s/261996)) | Lebih dari 250 suara Jawa, pelog dan slendro, gong, kendang | CC BY 3.0 untuk bonang BPSL6 dan gender GSPL4; satu file lain (261731) tanpa lisensi; lisensi library belum ditemukan | Kandidat utama, perlu verifikasi |
| Latent Sonorities ([pack 40343](https://freesound.org/people/memeshift/packs/40343)) | Gong ageng, kethuk-kempyang, saron, slenthem, bonang barung, kempul | Hanya "Terms of use" tanpa lisensi tercantum | Belum jelas |
| Gong Lanang ([Freesound 24613](https://freesound.org/people/anamorphosis/sounds/24613)) | Satu gong; laras tidak disebut | Sampling+ 1.0 | Terbatas pada satu instrumen |
| Kendang ([Freesound 348234](https://freesound.org/people/redafs/sounds/348234)) | Satu sampel | CC BY 4.0 | Terbatas |
| Rekaman keraton ([Freesound 255544](https://freesound.org/s/255544)) | Rekaman utuh, bukan per nada | CC BY 4.0 | Bukan sampel per nada |
| Spirit of Hope balungan pelog ([Polyphone](https://www.polyphone.io/en/soundfonts/melodic-percussion/517-spirit-of-hope-gamelan-balungan-pelog)) | 7 nada dari slenthem, demung, saron, peking; 15,8 MB | "public domain" di aggregator, belum terverifikasi | Paling dekat untuk SF2, tetapi lisensinya harus diperiksa |
| gamelan.org library ([sumber](https://gamelan.org/library/index.shtml)) | Materi gamelan | Hanya untuk "study and research" | Tidak untuk playback |

Dua klaim lisensi juga saling bertentangan. Blog bigcat (2014) menyebut sampel gamelan Akito Van Troyer di OLPC "made available under the GPL" dengan kualitas "toys rather than production ready instruments" ([Bigcat blog](https://bigcatinstruments.blogspot.com/2014/02)). Sumber lain menyebut koleksi OLPC/Berklee berlisensi CC BY ([ccMixter](https://ccmixter.org/olpc-berklee-sample-pool)), tetapi tidak menyebut gamelan termasuk di dalamnya. Klaim ini tidak bisa didamaikan dan tidak boleh dipakai sebelum sumber primernya dibuka.

Tuning menambah kompleksitas. Tidak ditemukan nilai cent yang berlaku umum untuk pelog atau slendro, karena setiap set sampel mengikat tuning ke satu gamelan. Van Troyer mencatat bahwa tuning gamelan Bali berbeda antar instrumen dan menghasilkan beat sekitar 5 sampai 9 Hz ([Van Troyer article](https://electroacoustique.ca/en/econtact/10_3/hearon_troyer_gamelan/)). Tone.js Sampler melakukan repitching otomatis dari sampel terdekat ([Tone.js Sampler](https://tonejs.github.io/docs/15.0.4/classes/Sampler.html)), tetapi untuk gangsa repitching besar akan mengubah timbre. `playbackRate` mengubah kecepatan dan pitch sekaligus, sehingga tidak bisa dipakai untuk menggeser pitch tanpa mengubah durasi ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/AudioBufferSourceNode.playbackRate)). Pendekatan yang masuk akal adalah **satu sampel per derajat laras** dengan detune kecil bila nada perlu berada di antara dua derajat. Dukungan scala (scl/kbm) tidak terbukti di pustaka mana pun dalam riset ini.

Model data untuk audio sebaiknya dipisah menjadi tiga tabel: instrumen (saron, demung, slenthem, bonang, kenong, dan seterusnya), laras (slendro atau pelog, dengan nama gamelan sumber), dan sampel (instrumen, laras, derajat, oktaf, berkas). Notasi kepatihan dan angka hanya memetakan teks ke derajat, oktaf, dan durasi, sehingga keduanya berbagi satu jalur audio. Kedua notasi juga tidak menyimpan informasi suara. Pemetaan simbol kepatihan ke derajat tetap harus diverifikasi dengan buku referensi sebelum implementasi.

## Rekomendasi teknologi per lapisan

| Lapisan | Rekomendasi | Dasar dan status |
|---|---|---|
| Penyimpanan | JSON `schemaVersion` dalam zip dengan aset, autosave ke IndexedDB | Pola .mscz; autosave belum bersumber |
| Undo dan redo | Command pattern dengan log perintah | Pola Qt; bukan spesifik notasi |
| Impor dan ekspor | MusicXML dan .mxl | Standar W3C; impor Sibelius perlu uji per versi |
| Notasi kepatihan dan angka | Renderer SVG sendiri, teks angka lewat `@font-face` bila lisensi jelas | Pola abc2svg; font belum bisa dipastikan |
| Staf standar dan pratinjau | Verovio, per halaman lewat `renderToSVG` | Lisensi kode belum diverifikasi dari README |
| Shell panel | Dockview (MIT untuk inti) atau FlexLayout | Keduanya punya floating dan popout |
| Toolbar | Radix Toolbar | Roving focus sesuai WAI-ARIA |
| Playback GM | spessasynth_lib (SF2/SF3) atau soundfont-player | Lisensi Apache-2.0 dan MIT |
| Playback gamelan | Satu sampel per derajat laras per set | Hanya setelah lisensi jelas |

Stack yang paling konsisten adalah TypeScript dengan React, karena Radix, Dockview, dan FlexLayout tersedia untuk React. Saya tidak meneliti sendiri performa React terhadap partitur panjang.

## Yang belum terverifikasi

| Hal | Status | Cara memastikan |
|---|---|---|
| "Gridamawa" sama dengan Kridhamardawa | Belum terbukti | Pengguna memeriksa nama dan sumber berkas font yang dimiliki |
| Lisensi Kridhamardawa dan KepatihanPro | Tidak diketahui | Cek paket font, situs kratonjogja.id, atau tanya pihak Kraton |
| Tanggal rilis Kridhamardawa (23 atau 24 Juli 2020) | Sumber bertentangan | Cek artikel resmi Kraton |
| Lisensi Doulos SIL Cipher | OFL hanya menurut ringkasan Wikipedia | Cek paket dari SIL |
| Combining mark di browser | Belum diuji | Uji dengan contoh nyata di Chrome dan Firefox |
| Konvensi notasi angka guru SMP | Belum dikonfirmasi | Lihat buku teks atau tanya guru |
| Lisensi Casa da Música, Latent Sonorities, dan Spirit of Hope | Tidak jelas | Cek per file di Freesound atau hubungi pengunggah |
| Sampel kenong, suling, dan gambus | Tidak ditemukan | Cari lagi atau rekam sendiri |
| Latensi Web Audio | Tidak ada angka | Ukur di perangkat target |
| Canvas atau SVG untuk partitur panjang | Tidak ada benchmark | Buat benchmark dengan partitur nyata |
| Status dokumentasi .sib | Bertentangan | Baca halaman LoC fdd000609 dan Sibelius Assessment |
| Perilaku palette Sibelius 2025 dan 2026; shortcut versi modern | Hanya referensi 2020.3 yang dibaca; shortcut yang terverifikasi dari Sibelius 5 | Cek dokumentasi versi terbaru dari Avid |
| Lisensi Verovio dan OSMD | Belum diverifikasi dari README | Cek berkas LICENSE di repositori |

## Langkah berikutnya

Langkah pertama bergantung pada pengguna, karena beberapa pertanyaan hanya bisa dijawab dari berkas yang dimiliki. **Saya meminta pengguna mengirim file prototipe** jika sudah ada, baik berupa model data, berkas aplikasi, atau contoh .sib dan MusicXML hasil ekspor Sibelius untuk menguji impor. Saya juga meminta berkas font yang dimiliki beserta nama berkas dan sumber asalnya, teks lisensi bila ada, serta beberapa halaman contoh notasi angka dan kepatihan dari buku teks yang dipakai di sekolah atau dari buku Dasar-Dasar Musik (2016) yang disebut dalam catatan proyek. Berkas-berkas ini menentukan default konfigurasi notasi angka dan apakah Kridhamardawa benar-benar font yang dimaksud.

Setelah berkas tersedia, urutan pengerjaan yang disarankan adalah sebagai berikut.

| Urutan | Langkah | Hasil yang diharapkan |
|---|---|---|
| 1 | Verifikasi lisensi font dan sampel sebelum distribusi apa pun | Daftar font dan sampel yang boleh dipakai |
| 2 | Uji combining mark Doulos SIL Cipher di browser | Keputusan: pakai font atau SVG sendiri |
| 3 | Bangun prototipe vertikal: satu baris kepatihan, satu baris angka, dan playback dua instrumen GM | Bukti bahwa model data dan renderer bekerja |
| 4 | Benchmark spessasynth_lib dan soundfont-player pada perangkat target, termasuk latensi | Pilihan pustaka audio |
| 5 | Impor dan ekspor MusicXML dari file Sibelius pengguna | Daftar kehilangan informasi per fitur |
| 6 | Tambah shell Dockview dengan toolbar dan palette mengambang | Pengujian docking, popout, dan pengingatan posisi |

## Kesimpulan

Teknologi untuk membangun aplikasi ini sudah tersedia, dan hambatan terbesar bukan di kode. Hambatannya ada pada **lisensi dan konvensi**: font kepatihan yang belum jelas asal dan izinnya, sampel gamelan yang belum punya lisensi terbuka lengkap, dan notasi angka Indonesia yang belum distandarkan. Pemisahan model data dari renderer bukan sekadar pilihan arsitektur, tetapi juga cara untuk menyerap ketidakpastian ini. Jika model menyimpan derajat, oktaf, dan durasi, maka font yang akhirnya dipakai, konvensi yang dipilih guru, dan sampel yang lolos lisensi dapat diganti tanpa mengubah data pengguna.

Ada juga implikasi untuk strategi produk. Sibelius dijadikan acuan pola antarmuka, tetapi pola ribbon, panel, dan palette adalah konvensi umum perangkat lunak, sehingga aplikasi dapat mengambil polanya tanpa meniru nama, branding, atau format milik Avid. Keunggulan yang bisa dibangun adalah notasi Indonesia dan kepatihan yang diatur sesuai kebutuhan sekolah, bukan kemiripan dengan Sibelius.

---

Catatan dari peneliti: laporan ini disusun dari empat catatan riset (font dan notasi, penyimpanan, playback, dan UI). Sebagian sumber tidak bisa dibuka selama riset, seperti kratonjogja.id, software.sil.org, dan halaman LoC, sehingga klaim yang bergantung padanya ditandai sebagai belum terverifikasi.
