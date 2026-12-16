# CBT-AI - Kelompok Cicih dan Fitri

## Deskripsi
Aplikasi Computer Based Test berbasis web untuk ujian pilihan ganda dan esai.
Dipakai oleh tiga peran: mahasiswa, dosen, dan admin keuangan.

## Fitur Utama
- Tema terang netral keunguan bergaya aplikasi ponsel, ilustrasi orang, layar pengenalan, dan portal login dengan pilihan peran: Mahasiswa, Dosen, Admin
- Animasi beranda setelah loading, pencarian menu
- Admin: cetak bukti pembayaran (barcode NIM, daftar token aktif) dan daftar token ujian tersedia (Menu 4 dan 5)
- Animasi loading saat membuka aplikasi, masuk, keluar, dan mengirim ujian
- Tombol aksi melayang di halaman login (akun uji, alur, bantuan) dan di tiap menu peran
- Menu utama bernomor per peran, mengikuti flowchart
- F1: setiap dosen login dan menyusun soal PG/esai miliknya sendiri (dengan bobot), serta membuat dan menutup token ujian
- F2: penilaian otomatis PG, koreksi esai oleh dosen, nilai akhir, predikat, status MENUNGGU KOREKSI / FINAL, statistik kelas
- F3: mahasiswa baru bisa ujian setelah pembayaran (simulasi) diverifikasi admin

Rumus: nilai akhir = (poin PG + poin esai) / total bobot x 100.
Predikat: >= 85 Sangat Baik, >= 70 Baik, >= 60 Cukup, selain itu Perlu Perbaikan.

## Persyaratan Sistem
- Peramban modern (Chrome, Edge, Firefox). Tanpa pustaka tambahan, tanpa server.

## Akun Uji (fiktif)
- Dosen: D01 / 4821 dan D02 / 7390
- Admin keuangan: A01 / 9001
- Mahasiswa (NIM): 6725301045 (LUNAS), 6725301050 (BELUM), 6725301051 (MENUNGGU), 6725301052 (DITOLAK)
- Token ujian: DPUTS01 (D01), DPQUIZ2 (D02)

## Struktur Berkas
- `index.html`, `style.css`, `app.js` : aplikasi
- `ilustrasi.js` : ilustrasi SVG
- `fonts.css` : font Schibsted Grotesk dan Atkinson Hyperlegible Next (lisensi di `LISENSI_FONT.txt`)
- `data/` : data  (`akun_dosen.csv`, `akun_admin.csv`, `bank_soal.csv`, `ujian.csv`, `pembayaran.csv`, `jawaban_esai.csv`, `rekap_nilai.csv`)
- Saat dijalankan, data disimpan di localStorage peramban. Berkas pada `data/` hanya contoh struktur data dan tidak dibaca atau ditulis aplikasi.
- Untuk kembali ke data awal, hapus data situs (localStorage) pada peramban.

## Bantuan Tambahan
Dalam pengembangan program ini, kami menggunakan Claude AI sebagai agen di Visual Studio Code untuk membantu memperbaiki kode, terutama pada bagian pengerjaan soal esai. Perbaikan dilakukan pada struktur percabangan dan indentasi di dalam fungsi jalankan_sesi_ujian(), khususnya penanganan jawaban esai.

Fungsi kerjakan_soal_esai() juga disesuaikan agar input kosong (peserta menekan Enter) diproses sebagai jawaban yang dilewati, bukan dianggap sebagai kesalahan. Penyesuaian ini merujuk pada Skenario Uji 4.6 di buku panduan, yaitu pengerjaan soal tanpa esai, sehingga soal esai dapat dilewati tanpa mengubah ketentuan lain.

Desain UI/UX aplikasi dibuat menggunakan Figma. Claude AI turut membantu menerapkan dan memperbarui tampilan, menyesuaikan alur aplikasi web dengan flowchart, memperbaiki bug, dan menguji fitur.
Tim Pengembang

## Catatan
Pembayaran hanya simulasi. Seluruh data dan PIN fiktif.

## Anggota Kelompok
Cicih Paramita    (6726600025) - website (HTML, CSS, JavaScript) dan desain UI/UX
Fitri Khaerunnisa (6726600026) - Modul Python bank soal, ujian dan penilaian, pengujian, serta PPT