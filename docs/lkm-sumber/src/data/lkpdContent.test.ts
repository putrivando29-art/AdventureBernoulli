import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LKM_META,
  PAGE_1_DATA,
  PAGE_2_DATA,
  PAGE_3_DATA,
  PAGE_4_DATA,
  PAGE_5_DATA,
  PAGE_6_DATA,
  formatPageFooter,
} from './lkpdContent';

test('LKM metadata and page footer formatting match PDF 1:1', () => {
  assert.equal(LKM_META.totalPages, 6);
  assert.equal(LKM_META.headerText, 'LKM Distribusi Bernoulli: Adventure Bernoulli');
  assert.equal(formatPageFooter(1), 'Page 1 of 6');
  assert.equal(formatPageFooter(6), 'Page 6 of 6');
  assert.throws(() => formatPageFooter(0), RangeError);
  assert.throws(() => formatPageFooter(7), RangeError);
});

test('Page 1 LKM content matches PDF 1:1', () => {
  assert.equal(PAGE_1_DATA.title, 'Lembar Kerja Mahasiswa');
  assert.equal(PAGE_1_DATA.subtitle, 'Adventure Bernoulli: Eksplorasi Distribusi Bernoulli');
  assert.deepEqual(PAGE_1_DATA.identitasRows, ['Nama', 'NIM', 'Kelas']);
  assert.equal(PAGE_1_DATA.tujuanList.length, 3);
  assert.equal(
    PAGE_1_DATA.tujuanList[1],
    'menemukan rumus peluang (fungsi peluang) distribusi Bernoulli;'
  );
  assert.equal(PAGE_1_DATA.petunjukLkmList.length, 5);
  assert.equal(PAGE_1_DATA.petunjukGameListPage1.length, 2);
  assert.equal(
    PAGE_1_DATA.petunjukGameListPage1[0],
    'Masuk dengan email dan kata sandi, lalu isi nama dan kelas.'
  );
  assert.equal(
    PAGE_1_DATA.petunjukGameListPage1[1],
    'Mainkan game minimal sampai tahap 3.'
  );
});

test('Pages 2 to 6 questions, tables, harapan jawaban, and rubrik match PDF 1:1', () => {
  assert.equal(
    PAGE_2_DATA.petunjukGameListPage2[0].text,
    'Perhatikan hasil Serangan Penentu di setiap tahap. Peluang menang setiap tahap baru terlihat di rekap setelah kamu selesai bermain.'
  );
  assert.equal(PAGE_2_DATA.soal2Steps.length, 4);
  assert.equal(
    PAGE_2_DATA.soal2Steps[0],
    'Setelah selesai bermain, amatilah tabel rekap.'
  );
  assert.equal(
    PAGE_2_DATA.soal2Steps[1],
    'Perhatikan peluang menang dan kalah setiap tahap yang kamu mainkan.'
  );
  assert.equal(PAGE_2_DATA.soal2Steps[3], 'Tahap yang tidak kamu mainkan diisi "-".');
  assert.equal(
    PAGE_2_DATA.soal5Text,
    'Peluang menang di tahap 3 adalah 0,7. Saat kamu melakukan Serangan Penentu, apakah peluang menangmu masih 0,7?'
  );
  assert.equal(PAGE_2_DATA.soal2TableHeaders.length, 5);
  assert.deepEqual(PAGE_2_DATA.soal2TableStages, [1, 2, 3, 4, 5]);
  assert.equal(PAGE_3_DATA.soal7TableRows.length, 2);
  assert.equal(PAGE_4_DATA.buttonsLine, '[ Kirim LKM ] [ Unduh LKM (PDF) ]');
  assert.equal(PAGE_4_DATA.harapanRowsPage4.length, 4);
  assert.equal(
    PAGE_4_DATA.harapanRowsPage4[1].harapanJawaban,
    "Peluang menang dari tabel rekap: 0,5; 0,6; 0,7; 0,4; 0,3. Peluang kalah: 0,5; 0,4; 0,3; 0,6; 0,7. Centang sesuai hasil. Tahap yang tidak dimainkan diisi '-'."
  );
  assert.equal(PAGE_5_DATA.harapanRowsPage5.length, 7);
  assert.equal(PAGE_5_DATA.rubrikRowsPage5.length, 3);
  assert.equal(PAGE_6_DATA.rubrikRowsPage6.length, 1);
  assert.equal(
    PAGE_6_DATA.nilaiAkhirFormula,
    'Nilai akhir = jumlah skor ÷ skor maksimum × 100. Skor maksimum tabel soal 2 bergantung pada banyak tahap yang dimainkan.'
  );
});
