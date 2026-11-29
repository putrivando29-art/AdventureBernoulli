export interface HarapanJawabanRow {
  soal: string;
  harapanJawaban: string;
}

export interface RubrikPenilaianRow {
  jenisSoal: string;
  nomor: string;
  skor: string;
}

export const LKM_META = {
  totalPages: 6,
  pageWidthMm: 210,
  pageHeightMm: 297,
  headerText: 'LKM Distribusi Bernoulli: Adventure Bernoulli',
};

export const PAGE_1_DATA = {
  title: 'Lembar Kerja Mahasiswa',
  subtitle: 'Adventure Bernoulli: Eksplorasi Distribusi Bernoulli',
  tagline: 'Catatan Pertarungan di Kerajaan Swarnadwipa',
  identitasHeader: 'Identitas',
  identitasRows: ['Nama', 'NIM', 'Kelas'] as const,
  institution: 'Universitas Sriwijaya · Kelompok 17',
  tujuanTitle: 'Tujuan Pembelajaran',
  tujuanIntro: 'Setelah bermain dan mengerjakan LKM ini, kamu dapat:',
  tujuanList: [
    'mengidentifikasi ciri percobaan Bernoulli dari permainan Adventure Bernoulli;',
    'menentukan rumus peluang (fungsi peluang) distribusi Bernoulli;',
    'menjelaskan dengan bahasamu sendiri apa itu percobaan Bernoulli dan distribusi Bernoulli.',
  ],
  petunjukLkmTitle: 'Petunjuk Pengerjaan LKM',
  petunjukLkmList: [
    'Baca dan amati setiap informasi yang diberikan.',
    'Jawablah sesuai instruksi pada tiap soal.',
    'Tulis angka desimal dengan koma, misalnya 0,24.',
    'Untuk menulis pangkat: pada versi web, tekan tombol Rumus; pada versi cetak, tulis pangkat di kanan atas bilangan, misalnya 0,7².',
    'Periksa kembali jawabanmu sebelum menekan Kirim LKM.',
  ],
  petunjukGameTitle: 'Petunjuk Penggunaan Game Adventure Bernoulli',
  petunjukGameListPage1: [
    'Masuk dengan email dan kata sandi, lalu isi nama dan kelas.',
    'Mainkan game minimal sampai tahap 3.',
  ],
};

// Fix item 2 of Tujuan Pembelajaran to match PDF 1:1 ("menemukan rumus peluang (fungsi peluang) distribusi Bernoulli;")
PAGE_1_DATA.tujuanList[1] = 'menemukan rumus peluang (fungsi peluang) distribusi Bernoulli;';

export const PAGE_2_DATA = {
  petunjukGameListPage2: [
    {
      num: 3,
      text: 'Perhatikan hasil Serangan Penentu di setiap tahap. Peluang menang setiap tahap baru terlihat di rekap setelah kamu selesai bermain.',
    },
    {
      num: 4,
      text: 'Catat hasil setiap tahap pada tabel di Bagian A.',
    },
  ],
  bagianATitle: 'Bagian A. Mengamati Pertarungan',
  bagianAIntro:
    'Kerajaan Swarnadwipa dijaga oleh para penguasa dungeon. Di setiap tahap, nasib pertarunganmu ditentukan oleh satu Serangan Penentu. Seberapa besar peluangmu untuk menang? Mari selidiki melalui permainan.',
  soal1Text: 'Setelah Serangan Penentu, hasil apa saja yang bisa kamu dapat? Ada berapa macam?',
  soal2Text: 'Mainkan game, lalu isi tabel di bawah ini dengan langkah berikut.',
  soal2Steps: [
    'Setelah selesai bermain, amatilah tabel rekap.',
    'Perhatikan peluang menang dan kalah setiap tahap yang kamu mainkan.',
    'Beri tanda centang (✓) pada kolom Menang atau Kalah sesuai hasilmu.',
    'Tahap yang tidak kamu mainkan diisi "-".',
  ],
  soal2TableHeaders: [
    'Tahap',
    'Peluang menang',
    'Peluang kalah',
    'Menang',
    'Kalah',
  ],
  soal2TableStages: [1, 2, 3, 4, 5],
  soal3Text:
    'Bagaimana caramu menentukan peluang kalah dari peluang menang? Mengapa cara itu benar?',
  bagianBTitle: 'Bagian B. Menemukan Ciri Percobaan',
  soal4Text:
    'Dalam satu tahap, berapa kali undian Serangan Penentu terjadi sampai kamu tahu menang atau kalah? (Tombol yang kamu tekan selama adegan Serangan Penentu bukan undian.)',
  soal5bText:
    'Lihat tabel Soal 2. Adakah tahap dengan peluang menang besar tetapi kamu kalah, atau peluang menang kecil tetapi kamu menang? Jika ada, apa arti peluang menang 0,7 kalau hasilnya tetap bisa kalah?',
  soal5Text:
    'Peluang menang di tahap 3 adalah 0,7. Saat kamu melakukan Serangan Penentu, apakah peluang menangmu masih 0,7?',
};

export const PAGE_3_DATA = {
  soal6Text:
    'Peluang menang di tahap 2 adalah 0,6. Jika kamu kalah di tahap 1, apakah peluang menang di tahap 2 tetap 0,6? Bagaimana jika kamu menang di tahap 1? Jelaskan.',
  kotakInfo1Title: 'Kotak Informasi 1',
  bagianCTitle: 'Bagian C. Menemukan Rumus Peluang',
  bagianCIntro:
    'Sekarang hasil pertarungan kita tulis dengan angka, memakai X dari Kotak Informasi 1.',
  soal7Text: 'Lihat kembali tahap 3 pada tabel soal 2. Lengkapi tabel berikut.',
  soal7TableHeaders: ['Hasil di tahap 3', 'Nilai X', 'Peluang'],
  soal7TableRows: [
    { hasil: 'Menang', nilaiX: '1', peluang: 'P(X = 1) = ...' },
    { hasil: 'Kalah', nilaiX: '0', peluang: 'P(X = 0) = ...' },
  ],
  soal8Text:
    'Polanya sama untuk setiap tahap. Jika peluang menang suatu tahap ditulis p dan peluang kalahnya ditulis q, lengkapi:',
  soal8Lines: ['P(X = 1) = ...', 'P(X = 0) = ...'],
  soal9Rows: ['0', '1'],
  soal9FollowUp1:
    'Sekarang, perhatikan pˣ dan q¹⁻ˣ, cobalah operasikan kedua bilangan tersebut, bagaimana kamu mengoperasikannya agar mendapatkan angka peluang menang jika x=1, dan mendapatkan peluang kalah jika x=0',
  soal9FollowUp2: 'Apakah hasil pada kolom terakhir sama dengan peluang di soal 7?',
};

export const PAGE_4_DATA = {
  kotakInfo2Title: 'Kotak Informasi 2',
  bagianDTitle: 'Bagian D. Menyimpulkan',
  soal10Text: 'Jawablah dengan bahasamu sendiri.',
  soal10Items: ['Apa itu percobaan Bernoulli?', 'Apa itu distribusi Bernoulli?'],
  refleksiText:
    'Apa yang paling kamu pahami setelah kegiatan ini, dan apa yang masih membingungkan?',
  buttonsLine: '[ Kirim LKM ] [ Unduh LKM (PDF) ]',
  postSubmitNote:
    'Setelah LKM dikirim, materi distribusi Bernoulli dapat dibuka di website sebagai rangkuman.',
  lampiranHarapanTitle: 'Lampiran: Harapan Jawaban',
  lampiranHarapanSubtitle: 'Untuk dosen dan validator. Tidak ditampilkan kepada mahasiswa.',
  harapanRowsPage4: [
    {
      soal: '1',
      harapanJawaban: 'Menang atau kalah, jadi ada dua macam hasil.',
    },
    {
      soal: '2',
      harapanJawaban:
        "Peluang menang dari tabel rekap: 0,5; 0,6; 0,7; 0,4; 0,3. Peluang kalah: 0,5; 0,4; 0,3; 0,6; 0,7. Centang sesuai hasil. Tahap yang tidak dimainkan diisi '-'.",
    },
    {
      soal: '3',
      harapanJawaban:
        'Peluang kalah = 1 − peluang menang. Dalam satu tahap hanya ada dua hasil dan keduanya tidak bisa terjadi bersamaan, jadi jumlah peluangnya harus 1.',
    },
    {
      soal: '4',
      harapanJawaban:
        'Satu kali. Undian terjadi sekali di akhir Serangan Penentu dan langsung menentukan menang atau kalah; tombol yang ditekan selama adegan hanya animasi.',
    },
  ] as HarapanJawabanRow[],
};

export const HARAPAN_5B: HarapanJawabanRow = {
  soal: '5b',
  harapanJawaban:
    'Peluang menang 0,7 tidak menjamin menang dalam satu percobaan. Peluang menyatakan seberapa sering menang jika percobaan yang sama diulang sangat banyak kali, misalnya sekitar 70 dari 100 kali.',
};

export const PAGE_5_DATA = {
  harapanRowsPage5: [
    {
      soal: '5',
      harapanJawaban:
        'Ya, masih 0,7. Peluang menang tidak berubah selama tahap itu berlangsung.',
    },
    {
      soal: '6',
      harapanJawaban:
        'Ya, tetap 0,6 dalam kedua keadaan. Hasil di tahap 1 tidak memengaruhi peluang menang di tahap 2, karena setiap tahap adalah percobaan tersendiri.',
    },
    {
      soal: '7',
      harapanJawaban: 'Menang: X = 1, P(X = 1) = 0,7. Kalah: X = 0, P(X = 0) = 0,3.',
    },
    {
      soal: '8',
      harapanJawaban: 'P(X = 1) = p dan P(X = 0) = q = 1 − p.',
    },
    {
      soal: '9',
      harapanJawaban:
        'Baris x = 0: 0,7⁰ = 1; 0,3¹ = 0,3; hasil 1 × 0,3 = 0,3. Baris x = 1: 0,7¹ = 0,7; 0,3⁰ = 1; hasil 0,7 × 1 = 0,7. Ya, hasilnya sama dengan P(X = 0) = 0,3 dan P(X = 1) = 0,7 di soal 7. Rumusnya adalah P(X = x) = pˣ × q¹⁻ˣ.',
    },
    {
      soal: '10',
      harapanJawaban:
        '(1) Percobaan Bernoulli adalah satu kali percobaan yang hanya memiliki dua hasil, sukses atau gagal, dengan peluang sukses p yang ditetapkan untuk percobaan itu; jika percobaan yang sama diulang, nilai p sama pada setiap ulangan. (2) Distribusi Bernoulli menggambarkan hasil satu percobaan Bernoulli: X = 1 jika sukses dengan peluang p dan X = 0 jika gagal dengan peluang q = 1 − p, dengan P(X = x) = pˣ × q¹⁻ˣ.',
    },
    {
      soal: 'Refleksi',
      harapanJawaban: 'Tidak ada jawaban tunggal dan tidak dinilai.',
    },
  ] as HarapanJawabanRow[],
  lampiranRubrikTitle: 'Lampiran: Rubrik Penilaian',
  rubrikRowsPage5: [
    {
      jenisSoal: 'Tabel',
      nomor: '2 (per tahap yang dimainkan), 7, 9',
      skor: '1 jika semua isian baris benar; 0 jika ada yang salah',
    },
    {
      jenisSoal: 'Hitungan',
      nomor: '8',
      skor: '2 benar; 1 salah satu benar; 0 salah atau kosong',
    },
    {
      jenisSoal: 'Uraian',
      nomor: '1, 3, 4, 5, 5b, 6, 9 (pertanyaan akhir), 10 bagian 1 dan 2',
      skor: '4 benar dengan alasan memakai konsep yang tepat dan merujuk data permainan; 3 benar tetapi alasan kurang lengkap; 2 sebagian benar atau ada satu salah paham; 1 salah atau tanpa alasan; 0 kosong',
    },
  ] as RubrikPenilaianRow[],
};

export const PAGE_6_DATA = {
  rubrikRowsPage6: [
    {
      jenisSoal: 'Refleksi',
      nomor: '-',
      skor: 'Tidak dinilai',
    },
  ] as RubrikPenilaianRow[],
  nilaiAkhirFormula:
    'Nilai akhir = jumlah skor ÷ skor maksimum × 100. Skor maksimum = uraian 9 × 4 = 36, hitungan 2, tabel (banyak tahap dimainkan + 2), yaitu 43 jika bermain sampai tahap 3 dan 45 jika sampai tahap 5.',
};

export function formatPageFooter(pageNumber: number): string {
  if (pageNumber < 1 || pageNumber > LKM_META.totalPages) {
    throw new RangeError(`Invalid page number: ${pageNumber}`);
  }
  return `Page ${pageNumber} of ${LKM_META.totalPages}`;
}
