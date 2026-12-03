# Tangkapan layar versi lama Adventure Bernoulli

Semua gambar diambil dari commit yang benar-benar ada di riwayat git, dijalankan dari git worktree terpisah
dengan server lokal, lalu difoto dengan Playwright (viewport 1280 x 720). Tidak ada tampilan yang dibuat ulang.
Pustaka dari CDN (Three.js, jsPDF) dan Firebase diganti salinan lokal atau tiruan hanya agar halaman bisa berjalan
di lingkungan uji; kode website pada commit itu tidak diubah.

| File | Commit | Tanggal commit | Keterangan isi |
|---|---|---|---|
| 01-lkm-self-eval-hal3.png | b30d15c | 2026-10-28 22:46 | LKPD draf Kelompok 17 sebelum expert review, halaman 3: Kotak Informasi 1 sudah memberikan rumus P(X = x) = pˣ · q¹⁻ˣ, tabel hasil dengan kolom X dan P(X = x) |
| 01-lkm-self-eval-hal4.png | b30d15c | 2026-10-28 22:46 | Halaman 4: soal 3 menghitung P(X = 1) dan P(X = 0), Kotak Informasi 2 nilai harapan E(X) = p dan variansi Var(X) = p · q, soal 4 menghitung E(X) dan Var(X) |
| 01-lkm-self-eval-hal5.png | b30d15c | 2026-10-28 22:46 | Halaman 5: latihan soal tendangan penalti (p, q, fungsi peluang, E(X), Var(X)), soal 7, refleksi |
| 02-lkm-expert-review-hal3.png | 0904ff5 | 2026-11-02 10:47 | LKM sesudah expert review, halaman 3: Bagian A Mengamati Pertarungan dan Bagian B Menemukan Ciri Percobaan |
| 02-lkm-expert-review-hal4.png | 0904ff5 | 2026-11-02 10:47 | Halaman 4: Kotak Informasi 1, Bagian C Menemukan Rumus Peluang, soal 7 sampai 9 (rumus ditemukan sendiri di soal 9) |
| 02-lkm-expert-review-hal5.png | 0904ff5 | 2026-11-02 10:47 | Halaman 5: Kotak Informasi 2, Bagian D Menyimpulkan (soal 10), refleksi |
| 03-rekap-self-eval-1.png | ec419d6 | 2026-10-25 08:38 | Rekap akhir versi self evaluation, bagian atas: tabel 9 kolom (Tahap, Kondisi, p, 1 - p, Hasil, X, P(hasil), E(X), Var(X)) |
| 03-rekap-self-eval-2.png | ec419d6 | 2026-10-25 08:38 | Lanjutan rekap yang sama (digulir): ringkasan, peluang urutan hasil, jumlah menang yang diharapkan, catatan bukan binomial, pertanyaan refleksi |
| 04-rekap-sesudah-1.png | af8382e | 2026-10-26 11:33 | Rekap akhir sesudah perubahan (rekap ringkas): Tahap, Kondisi, p, Hasil menang/kalah, tanpa perhitungan |
| 04-rekap-sesudah-2.png | af8382e | 2026-10-26 11:33 | Lanjutan rekap yang sama: ringkasan menang dan kalah serta tombol |
| 05-rekap-peluang-dibuka-1.png | 4502897 | 2026-11-06 05:48 | Rekap akhir sesudah peluang dirahasiakan selama bermain: kolom Peluang menang (p) dibuka di rekap |
| 05-rekap-peluang-dibuka-2.png | 4502897 | 2026-11-06 05:48 | Lanjutan rekap yang sama: penjelasan bahwa hasil ditentukan undian dengan peluang itu, beserta contoh dari hasil sendiri |

Catatan:
- Data permainan pada rekap berasal dari permainan sungguhan di game (tahap 1 sampai 3 dimainkan, lalu berhenti);
  pertarungan dipercepat sampai Serangan Penentu, sedangkan undian tetap memakai decisiveRoll asli, sehingga hasil
  menang dan kalah di setiap gambar bisa berbeda.
- Pada gambar LKM, halaman dibuka langsung tanpa mengisi jawaban, sehingga pesan bawaan website "Masih ada ...
  isian kosong" ikut terlihat di bawah lembar.
- Versi rekap "hanya menang/kalah" (af8382e) masih menampilkan kolom p, karena memang begitu tampilan aslinya pada
  commit itu; peluang baru dirahasiakan selama bermain mulai commit 73bfd90.
- Istilah pada commit b30d15c masih LKPD (Lembar Kerja Peserta Didik); istilah LKM dipakai mulai 0904ff5.
