/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import {
  A4PageShell,
  AnswerBox,
  ArcaCrownIcon,
  CastleSilhouetteSvg,
  ResiPortraitIcon,
  RoyalDivider,
  ThroneRoomDiorama,
} from './components/SwarnadwipaVisuals';
import {
  PAGE_1_DATA,
  PAGE_2_DATA,
  PAGE_3_DATA,
  PAGE_4_DATA,
  PAGE_5_DATA,
  PAGE_6_DATA,
  HARAPAN_5B,
} from './data/lkpdContent';

const PDF_ANSWERED_URL = '/LKM_Distribusi_Bernoulli_Jawaban_Langsung.pdf';
const PDF_ANSWERED_FILENAME = 'LKM_Distribusi_Bernoulli_Jawaban_Langsung.pdf';

const PDF_BLANK_URL = '/LKM_Distribusi_Bernoulli_Swarnadwipa.pdf';
const PDF_BLANK_FILENAME = 'LKM_Distribusi_Bernoulli_Adventure_Bernoulli.pdf';

const SOAL_2_FILLED_ROWS = [
  { tahap: 1, p: '0,5', q: '0,5', menang: '✓', kalah: '', hasilPeluang: '0,5' },
  { tahap: 2, p: '0,6', q: '0,4', menang: '', kalah: '✓', hasilPeluang: '0,4' },
  { tahap: 3, p: '0,7', q: '0,3', menang: '✓', kalah: '', hasilPeluang: '0,7' },
  { tahap: 4, p: '0,4', q: '0,6', menang: '✓', kalah: '', hasilPeluang: '0,4' },
  { tahap: 5, p: '0,3', q: '0,7', menang: '-', kalah: '-', hasilPeluang: '-' },
];

const SOAL_7_FILLED_ROWS = [
  { hasil: 'Menang', nilaiX: '1', peluang: 'P(X = 1) = 0,7' },
  { hasil: 'Kalah', nilaiX: '0', peluang: 'P(X = 0) = 0,3' },
];

const SOAL_9_FILLED_ROWS = [
  { x: '0', px: '0,7⁰ = 1', q1x: '0,3¹ = 0,3', op: '0,3' },
  { x: '1', px: '0,7¹ = 0,7', q1x: '0,3⁰ = 1', op: '0,7' },
];

export default function App() {
  const [showDirectAnswers, setShowDirectAnswers] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'blank') return false;
    }
    return true;
  });

  const allHarapanRows = [...PAGE_4_DATA.harapanRowsPage4, PAGE_5_DATA.harapanRowsPage5[0], HARAPAN_5B, ...PAGE_5_DATA.harapanRowsPage5.slice(1)];
  const allRubrikRows = [...PAGE_5_DATA.rubrikRowsPage5, ...PAGE_6_DATA.rubrikRowsPage6];

  const activePdfUrl = showDirectAnswers ? PDF_ANSWERED_URL : PDF_BLANK_URL;
  const activePdfFilename = showDirectAnswers ? PDF_ANSWERED_FILENAME : PDF_BLANK_FILENAME;

  return (
    <main className="lkpd-document-wrapper">
      {/* Toolbar Download PDF & Pilihan Mode (Tidak ikut tercetak saat @media print) */}
      <header className="download-toolbar no-print">
        <div className="download-toolbar-title">
          LKM Distribusi Bernoulli · Kerajaan Swarnadwipa
        </div>

        <div className="download-toolbar-actions">
          <div
            style={{
              display: 'inline-flex',
              backgroundColor: '#2B241B',
              border: '1px solid #C99A2E',
              borderRadius: '6px',
              padding: '2px',
              marginRight: '6px',
            }}
          >
            <button
              type="button"
              onClick={() => setShowDirectAnswers(true)}
              style={{
                padding: '6px 12px',
                fontSize: '8.8pt',
                fontWeight: 700,
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: showDirectAnswers ? '#F6C453' : 'transparent',
                color: showDirectAnswers ? '#14110D' : '#F3EAD8',
                whiteSpace: 'nowrap',
              }}
            >
              Jawaban Langsung di LKM
            </button>
            <button
              type="button"
              onClick={() => setShowDirectAnswers(false)}
              style={{
                padding: '6px 12px',
                fontSize: '8.8pt',
                fontWeight: 700,
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: !showDirectAnswers ? '#F6C453' : 'transparent',
                color: !showDirectAnswers ? '#14110D' : '#F3EAD8',
                whiteSpace: 'nowrap',
              }}
            >
              Versi Kosong (Mahasiswa)
            </button>
          </div>

          <a
            href={activePdfUrl}
            download={activePdfFilename}
            className="btn-swarna-download"
          >
            <Download size={16} />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-swarna-print"
          >
            <Printer size={16} />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </header>

      {/* =====================================================================
          HALAMAN 1: SAMPUL LKM (DESAIN SWARNADWIPA + ISI LKM)
      ===================================================================== */}
      <A4PageShell pageNumber={1}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            paddingTop: '6mm',
          }}
        >
          {/* Ornamen Puncak */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '72mm',
              marginBottom: '2mm',
            }}
            aria-hidden="true"
          >
            <svg width="56" height="28" viewBox="0 0 56 28" fill="none">
              <path
                d="M6 24L10 10L20 17L28 4L36 17L46 10L50 24H6Z"
                fill="#C99A2E"
                stroke="#8A6D36"
                strokeWidth="1.5"
              />
              <circle cx="28" cy="4" r="2.5" fill="#8A6D36" />
              <circle cx="10" cy="10" r="2" fill="#8A6D36" />
              <circle cx="46" cy="10" r="2" fill="#8A6D36" />
              <rect x="6" y="24" width="44" height="3" fill="#8A6D36" />
            </svg>
            <RoyalDivider />
          </div>

          {/* Judul Utama LKM */}
          <h1
            style={{
              fontFamily: 'var(--font-title)',
              fontWeight: 800,
              fontSize: '23pt',
              color: '#1F1A14',
              letterSpacing: '0.06em',
              lineHeight: 1.18,
              margin: 0,
            }}
          >
            {PAGE_1_DATA.title}
          </h1>

          {/* Subjudul Materi */}
          <div style={{ marginTop: '5mm', width: '162mm' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
              }}
            >
              <span
                style={{ height: '1.5px', flex: 1, backgroundColor: '#C99A2E' }}
                aria-hidden="true"
              />
              <h2
                style={{
                  fontFamily: 'var(--font-title)',
                  fontWeight: 700,
                  fontSize: '13.5pt',
                  color: '#B8862A',
                  margin: 0,
                  letterSpacing: '0.02em',
                }}
              >
                {PAGE_1_DATA.subtitle}
              </h2>
              <span
                style={{ height: '1.5px', flex: 1, backgroundColor: '#C99A2E' }}
                aria-hidden="true"
              />
            </div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontStyle: 'italic',
                fontSize: '10.5pt',
                color: '#2B241B',
                margin: '2mm 0 0 0',
              }}
            >
              {PAGE_1_DATA.tagline}
            </p>
          </div>

          {/* Kartu Identitas Mahasiswa (Identitas: Nama, NIM, Kelas) */}
          <div
            style={{
              marginTop: '8mm',
              width: '125mm',
              backgroundColor: '#FFFDF9',
              border: '1.5px solid #C99A2E',
              outline: '1px solid rgba(201, 154, 46, 0.45)',
              outlineOffset: '2px',
              borderRadius: '10px',
              overflow: 'hidden',
              textAlign: 'left',
            }}
          >
            <div
              style={{
                backgroundColor: '#1F1A14',
                borderBottom: '1px solid #C99A2E',
                padding: '5px 16px',
                fontFamily: 'var(--font-title)',
                fontWeight: 700,
                fontSize: '9.5pt',
                color: '#F6C453',
                letterSpacing: '0.04em',
              }}
            >
              {PAGE_1_DATA.identitasHeader}
            </div>
            <div style={{ padding: '6px 18px 10px 18px' }}>
              {PAGE_1_DATA.identitasRows.map((label) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    height: '8mm',
                    fontSize: '10pt',
                    fontWeight: 600,
                    color: '#14110D',
                  }}
                >
                  <span style={{ width: '18mm', flexShrink: 0 }}>{label}</span>
                  <span style={{ marginRight: '3mm' }}>:</span>
                  <span
                    style={{
                      flex: 1,
                      borderBottom: '1.5px dashed #8A6D36',
                      height: '1px',
                      marginBottom: '3px',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Diorama Ruang Singgasana Swarnadwipa */}
          <ThroneRoomDiorama />

          {/* Identitas Institusi */}
          <div
            style={{
              marginTop: '10mm',
              backgroundColor: '#1F1A14',
              border: '1.5px solid #C99A2E',
              borderRadius: '8px',
              padding: '8px 28px',
              textAlign: 'center',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            }}
          >
            <div
              style={{
                color: '#F6C453',
                fontFamily: 'var(--font-title)',
                fontSize: '10.5pt',
                fontWeight: 700,
                letterSpacing: '0.03em',
              }}
            >
              {PAGE_1_DATA.institution}
            </div>
          </div>
        </div>
      </A4PageShell>

      {/* =====================================================================
          HALAMAN 2: TUJUAN PEMBELAJARAN & PETUNJUK LKM / GAME
      ===================================================================== */}
      <A4PageShell pageNumber={2}>
        {/* Banner Header Halaman */}
        <div
          style={{
            width: '170mm',
            height: '18mm',
            backgroundColor: '#1F1A14',
            border: '1.5px solid #C99A2E',
            borderRadius: '8px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-title)',
              fontWeight: 700,
              fontSize: '12.5pt',
              color: '#F6C453',
              margin: 0,
              letterSpacing: '0.02em',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {PAGE_1_DATA.subtitle}
          </h2>
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: '72mm',
              opacity: 0.95,
              pointerEvents: 'none',
            }}
          >
            <CastleSilhouetteSvg className="w-full h-full" />
          </div>
        </div>

        {/* Panel Tujuan Pembelajaran */}
        <div
          style={{
            marginTop: '6mm',
            backgroundColor: '#FDF8EC',
            border: '1px solid #C99A2E',
            borderLeft: '4px solid #C99A2E',
            borderRadius: '8px',
            padding: '12px 16px',
          }}
        >
          <h3 className="swarna-section-title" style={{ fontSize: '12pt' }}>
            {PAGE_1_DATA.tujuanTitle}
          </h3>
          <p style={{ margin: '0 0 5px 0', fontSize: '10pt', color: '#14110D' }}>
            {PAGE_1_DATA.tujuanIntro}
          </p>
          <ol className="swarna-ol" style={{ fontSize: '10pt', lineHeight: 1.55 }}>
            {PAGE_1_DATA.tujuanList.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
        </div>

        {/* Dua Kartu Petunjuk Berdampingan */}
        <div
          style={{
            marginTop: '7mm',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6mm',
          }}
        >
          {/* Kartu Kolom Kiri: Petunjuk Pengerjaan LKM */}
          <div
            style={{
              backgroundColor: '#FFFDF9',
              border: '1.5px solid #C99A2E',
              borderRadius: '10px',
              minHeight: '105mm',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                backgroundColor: '#2B241B',
                borderBottom: '1.5px solid #C99A2E',
                padding: '10px 14px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-title)',
                  fontWeight: 700,
                  fontSize: '10.5pt',
                  color: '#F6C453',
                  margin: 0,
                }}
              >
                {PAGE_1_DATA.petunjukLkmTitle}
              </h3>
            </div>
            <div style={{ padding: '14px', fontSize: '9.8pt', color: '#14110D' }}>
              <ol
                className="swarna-ol"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  lineHeight: 1.5,
                }}
              >
                {PAGE_1_DATA.petunjukLkmList.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* Kartu Kolom Kanan: Petunjuk Penggunaan Game Adventure Bernoulli */}
          <div
            style={{
              backgroundColor: '#FFFDF9',
              border: '1.5px solid #C99A2E',
              borderRadius: '10px',
              minHeight: '105mm',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                backgroundColor: '#2B241B',
                borderBottom: '1.5px solid #C99A2E',
                padding: '10px 14px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-title)',
                  fontWeight: 700,
                  fontSize: '10.5pt',
                  color: '#F6C453',
                  margin: 0,
                }}
              >
                {PAGE_1_DATA.petunjukGameTitle}
              </h3>
            </div>
            <div style={{ padding: '14px', fontSize: '9.8pt', color: '#14110D' }}>
              <ol
                className="swarna-ol"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  lineHeight: 1.5,
                }}
              >
                {PAGE_1_DATA.petunjukGameListPage1.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
                {PAGE_2_DATA.petunjukGameListPage2.map((item) => (
                  <li key={item.num}>{item.text}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </A4PageShell>

      {/* =====================================================================
          HALAMAN 3: BAGIAN A (SOAL 1-3) & BAGIAN B (SOAL 4-5)
      ===================================================================== */}
      <A4PageShell pageNumber={3}>
        {/* Bagian A. Mengamati Pertarungan */}
        <h2 className="swarna-section-title">{PAGE_2_DATA.bagianATitle}</h2>
        <p style={{ margin: '0 0 2mm 0', fontSize: '9.4pt' }}>
          {PAGE_2_DATA.bagianAIntro}
        </p>

        {/* Soal 1 */}
        <div style={{ marginBottom: '2mm' }}>
          <p style={{ margin: '0 0 1mm 0', fontSize: '9.4pt' }}>
            <strong>Soal 1.</strong> {PAGE_2_DATA.soal1Text}
          </p>
          <AnswerBox
            id="soal1"
            heightMm={17}
            lines={2}
            answerContent={
              showDirectAnswers ? PAGE_4_DATA.harapanRowsPage4[0].harapanJawaban : undefined
            }
          />
        </div>

        {/* Soal 2 */}
        <div style={{ marginBottom: '2mm' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '1mm',
            }}
          >
            <ArcaCrownIcon />
            <p style={{ margin: 0, fontSize: '9.4pt' }}>
              <strong>Soal 2.</strong> {PAGE_2_DATA.soal2Text}
            </p>
          </div>
          <ol
            className="swarna-ol"
            style={{ fontSize: '9pt', lineHeight: 1.35, marginBottom: '1.5mm' }}
          >
            {PAGE_2_DATA.soal2Steps.map((step, idx) => (
              <li key={idx} style={{ marginBottom: '0.4mm' }}>
                {step}
              </li>
            ))}
          </ol>

          <table className="lkpd-table">
            <thead>
              <tr style={{ height: '8mm', whiteSpace: 'nowrap' }}>
                <th style={{ width: '18mm' }}>Tahap</th>
                <th style={{ width: '44mm' }}>Peluang menang</th>
                <th style={{ width: '44mm' }}>Peluang kalah</th>
                <th style={{ width: '32mm' }}>Menang</th>
                <th style={{ width: '32mm' }}>Kalah</th>
              </tr>
            </thead>
            <tbody>
              {SOAL_2_FILLED_ROWS.map((row, idx) => (
                <tr
                  key={row.tahap}
                  style={{
                    height: '7mm',
                    backgroundColor: idx % 2 === 0 ? '#FFFDF9' : '#F3ECE0',
                  }}
                >
                  <td style={{ textAlign: 'center', fontWeight: 700 }}>{row.tahap}</td>
                  <td style={{ textAlign: 'center', fontWeight: showDirectAnswers ? 600 : 400 }}>
                    {showDirectAnswers ? row.p : ''}
                  </td>
                  <td style={{ textAlign: 'center', fontWeight: showDirectAnswers ? 600 : 400 }}>
                    {showDirectAnswers ? row.q : ''}
                  </td>
                  <td style={{ textAlign: 'center', fontWeight: 700 }}>
                    {showDirectAnswers ? row.menang : ''}
                  </td>
                  <td style={{ textAlign: 'center', fontWeight: 700 }}>
                    {showDirectAnswers ? row.kalah : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {showDirectAnswers ? (
            <div
              style={{
                marginTop: '1.5mm',
                fontSize: '8.5pt',
                color: '#5C4E38',
                fontStyle: 'italic',
                lineHeight: 1.35,
              }}
            >
              <strong>Harapan Jawaban Tabel:</strong> {PAGE_4_DATA.harapanRowsPage4[1].harapanJawaban}
            </div>
          ) : null}
        </div>

        {/* Soal 3 */}
        <div style={{ marginBottom: '2mm' }}>
          <p style={{ margin: '0 0 1mm 0', fontSize: '9.4pt' }}>
            <strong>Soal 3.</strong> {PAGE_2_DATA.soal3Text}
          </p>
          <AnswerBox
            id="soal3"
            heightMm={17}
            lines={2}
            answerContent={
              showDirectAnswers ? PAGE_4_DATA.harapanRowsPage4[2].harapanJawaban : undefined
            }
          />
        </div>

        <RoyalDivider />

        {/* Bagian B. Menemukan Ciri Percobaan */}
        <h2 className="swarna-section-title" style={{ marginTop: '1mm' }}>
          {PAGE_2_DATA.bagianBTitle}
        </h2>

        {/* Soal 4 */}
        <div style={{ marginBottom: '2mm' }}>
          <p style={{ margin: '0 0 1mm 0', fontSize: '9.4pt' }}>
            <strong>Soal 4.</strong> {PAGE_2_DATA.soal4Text}
          </p>
          <AnswerBox
            id="soal4"
            heightMm={16}
            lines={2}
            answerContent={
              showDirectAnswers ? PAGE_4_DATA.harapanRowsPage4[3].harapanJawaban : undefined
            }
          />
        </div>

        {/* Soal 5 */}
        <div>
          <p style={{ margin: '0 0 1mm 0', fontSize: '9.4pt' }}>
            <strong>Soal 5.</strong> {PAGE_2_DATA.soal5Text}
          </p>
          <AnswerBox
            id="soal5"
            heightMm={16}
            lines={2}
            answerContent={
              showDirectAnswers ? PAGE_5_DATA.harapanRowsPage5[0].harapanJawaban : undefined
            }
          />
        </div>
        {/* Soal 5b */}
        <div style={{ marginTop: '2mm' }}>
          <p style={{ margin: '0 0 1mm 0', fontSize: '9.4pt' }}>
            <strong>Soal 5b.</strong> {PAGE_2_DATA.soal5bText}
          </p>
          <AnswerBox
            id="soal5b"
            heightMm={20}
            lines={2}
            answerContent={
              showDirectAnswers ? HARAPAN_5B.harapanJawaban : undefined
            }
          />
        </div>
      </A4PageShell>

      {/* =====================================================================
          HALAMAN 4: SOAL 6, KOTAK INFORMASI 1, & BAGIAN C (SOAL 7-9)
      ===================================================================== */}
      <A4PageShell pageNumber={4}>
        {/* Soal 6 */}
        <div>
          <p style={{ margin: '0 0 1.2mm 0', fontSize: '9.5pt' }}>
            <strong>Soal 6.</strong> {PAGE_3_DATA.soal6Text}
          </p>
          <AnswerBox
            id="soal6"
            heightMm={23}
            lines={3}
            answerContent={
              showDirectAnswers ? PAGE_5_DATA.harapanRowsPage5[1].harapanJawaban : undefined
            }
          />
        </div>

        {/* Kotak Informasi 1 */}
        <div className="info-box-prasasti" style={{ marginTop: '3mm' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              marginBottom: '1.2mm',
            }}
          >
            <ResiPortraitIcon />
            <h3
              style={{
                fontFamily: 'var(--font-title)',
                fontWeight: 700,
                fontSize: '10.5pt',
                color: '#8A6D36',
                margin: 0,
              }}
            >
              {PAGE_3_DATA.kotakInfo1Title}
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '9.4pt', lineHeight: 1.42 }}>
            Satu kali percobaan yang hanya memiliki dua hasil, dengan peluang sukses p yang
            ditetapkan untuk percobaan itu, disebut <strong>percobaan Bernoulli</strong>. Setiap
            tahap dalam game adalah satu percobaan Bernoulli dengan nilai p-nya sendiri. Jika
            percobaan yang sama diulang beberapa kali, nilai p harus sama pada setiap ulangan.
            Hasil menang disebut sukses
            dan diberi nilai X = 1. Hasil kalah disebut gagal dan diberi nilai X = 0.
            Peluang sukses dinyatakan dengan p dan peluang gagal dengan q.
          </p>
        </div>

        <RoyalDivider />

        {/* Bagian C. Menemukan Rumus Peluang */}
        <h2 className="swarna-section-title">{PAGE_3_DATA.bagianCTitle}</h2>
        <p style={{ margin: '0 0 1.8mm 0', fontSize: '9.4pt' }}>
          {PAGE_3_DATA.bagianCIntro}
        </p>

        {/* Soal 7 */}
        <div style={{ marginBottom: '2.5mm' }}>
          <p style={{ margin: '0 0 1.2mm 0', fontSize: '9.4pt' }}>
            <strong>Soal 7.</strong> {PAGE_3_DATA.soal7Text}
          </p>
          <table className="lkpd-table" style={{ width: '102mm' }}>
            <thead>
              <tr style={{ height: '7.5mm' }}>
                <th style={{ width: '36mm' }}>Hasil di tahap 3</th>
                <th style={{ width: '22mm' }}>Nilai X</th>
                <th style={{ width: '44mm' }}>Peluang</th>
              </tr>
            </thead>
            <tbody>
              {(showDirectAnswers ? SOAL_7_FILLED_ROWS : PAGE_3_DATA.soal7TableRows).map(
                (row, idx) => (
                  <tr
                    key={row.hasil}
                    style={{
                      height: '7mm',
                      backgroundColor: idx % 2 === 0 ? '#FFFDF9' : '#F3ECE0',
                    }}
                  >
                    <td>{row.hasil}</td>
                    <td style={{ textAlign: 'center', fontWeight: 700 }}>{row.nilaiX}</td>
                    <td style={{ fontWeight: showDirectAnswers ? 700 : 400 }}>
                      {row.peluang}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>

        {/* Soal 8 */}
        <div style={{ marginBottom: '2.5mm' }}>
          <p style={{ margin: '0 0 1.2mm 0', fontSize: '9.4pt' }}>
            <strong>Soal 8.</strong> {PAGE_3_DATA.soal8Text}
          </p>
          <div
            style={{
              backgroundColor: '#FFFDF9',
              border: '1.5px solid #8A6D36',
              borderLeft: showDirectAnswers ? '4px solid #C99A2E' : '1.5px solid #8A6D36',
              borderRadius: '7px',
              padding: '2mm 6mm',
              display: 'flex',
              gap: '16mm',
              fontSize: '9.4pt',
              fontWeight: 700,
            }}
          >
            {showDirectAnswers ? (
              <>
                <span>P(X = 1) = p</span>
                <span>P(X = 0) = q = 1 − p</span>
              </>
            ) : (
              PAGE_3_DATA.soal8Lines.map((line, idx) => <span key={idx}>{line}</span>)
            )}
          </div>
        </div>

        {/* Soal 9 */}
        <div>
          <p style={{ margin: '0 0 1.2mm 0', fontSize: '9.4pt' }}>
            <strong>Soal 9.</strong> Kedua peluang di soal 8 dapat ditulis dengan satu
            rumus, dalam rumus tersebut ada peluang menang yaitu p<sup>x</sup> dan peluang
            kalah q<sup>1−x</sup>. Mari kita cek dengan angka tahap 3, yaitu p = 0,7 dan q =
            0,3. Ingat: bilangan selain nol yang dipangkatkan 0 hasilnya 1. Sekarang,
            perhatikan nilai p<sup>x</sup> dan q<sup>1−x</sup> pada tabel berikut, cobalah
            operasikan kedua nilai tersebut agar mendapatkan peluang menang (p) jika x=1,
            dan mendapatkan peluang kalah (q) jika x=0
          </p>

          <table className="lkpd-table" style={{ width: '132mm', marginBottom: '1.8mm' }}>
            <thead>
              <tr style={{ height: '13.5mm' }}>
                <th style={{ width: '14mm' }}>x</th>
                <th style={{ width: '28mm' }}>
                  p<sup>x</sup>
                </th>
                <th style={{ width: '28mm' }}>
                  q<sup>1−x</sup>
                </th>
                <th style={{ width: '62mm', textTransform: 'none', padding: '1.5mm 2.5mm' }}>
                  <div style={{ fontSize: '9.2pt', marginBottom: '1.5mm' }}>
                    Tuliskan rumusnya di bawah ini:
                  </div>
                  <div style={{ minHeight: '4.8mm', fontSize: '9.2pt', color: '#FFFFFF' }}>
                    {showDirectAnswers ? (
                      <>
                        P(X = x) = p<sup>x</sup> × q<sup>1−x</sup>
                      </>
                    ) : null}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {SOAL_9_FILLED_ROWS.map((row, idx) => (
                <tr
                  key={row.x}
                  style={{
                    height: '7mm',
                    backgroundColor: idx % 2 === 0 ? '#FFFDF9' : '#F3ECE0',
                  }}
                >
                  <td style={{ textAlign: 'center', fontWeight: 700 }}>{row.x}</td>
                  <td style={{ textAlign: 'center', fontWeight: showDirectAnswers ? 600 : 400 }}>
                    {showDirectAnswers ? row.px : ''}
                  </td>
                  <td style={{ textAlign: 'center', fontWeight: showDirectAnswers ? 600 : 400 }}>
                    {showDirectAnswers ? row.q1x : ''}
                  </td>
                  <td style={{ textAlign: 'center', fontWeight: showDirectAnswers ? 700 : 400 }}>
                    {showDirectAnswers ? row.op : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p style={{ margin: '0 0 1.2mm 0', fontSize: '9.2pt' }}>
            {PAGE_3_DATA.soal9FollowUp2}
          </p>
          <AnswerBox
            id="soal9"
            heightMm={21}
            lines={3}
            answerContent={
              showDirectAnswers ? (
                <span>
                  Baris x = 0: 0,7<sup>0</sup> = 1; 0,3<sup>1</sup> = 0,3; hasil 1 × 0,3 =
                  0,3. Baris x = 1: 0,7<sup>1</sup> = 0,7; 0,3<sup>0</sup> = 1; hasil 0,7 ×
                  1 = 0,7. Ya, hasilnya sama dengan P(X = 0) = 0,3 dan P(X = 1) = 0,7 di
                  soal 7. Rumusnya adalah <strong>P(X = x) = p<sup>x</sup> × q<sup>1−x</sup></strong>.
                </span>
              ) : undefined
            }
          />
        </div>
      </A4PageShell>

      {/* =====================================================================
          HALAMAN 5: KOTAK INFORMASI 2 & BAGIAN D. MENYIMPULKAN (SOAL 10 & REFLEKSI)
      ===================================================================== */}
      <A4PageShell pageNumber={5}>
        {/* Kotak Informasi 2 */}
        <div className="info-box-prasasti">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              marginBottom: '1.5mm',
            }}
          >
            <ResiPortraitIcon />
            <h3
              style={{
                fontFamily: 'var(--font-title)',
                fontWeight: 700,
                fontSize: '10.5pt',
                color: '#8A6D36',
                margin: 0,
              }}
            >
              {PAGE_4_DATA.kotakInfo2Title}
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '9.6pt', lineHeight: 1.46 }}>
            <strong>Peubah acak</strong> adalah lambang, seperti X, yang nilainya ditentukan
            oleh hasil suatu percobaan. Peubah acak X yang menyatakan hasil satu percobaan
            Bernoulli (X = 1 jika sukses, X = 0 jika gagal) dikatakan{' '}
            <strong>berdistribusi Bernoulli</strong>. Rumus P(X = x) = p<sup>x</sup> × q
            <sup>1−x</sup>, untuk x = 0 atau x = 1, disebut <strong>fungsi peluang</strong>{' '}
            distribusi Bernoulli.
          </p>
        </div>

        <RoyalDivider />

        {/* Bagian D. Menyimpulkan */}
        <h2 className="swarna-section-title" style={{ marginTop: '2mm' }}>
          {PAGE_4_DATA.bagianDTitle}
        </h2>

        {/* Soal 10 */}
        <div style={{ marginTop: '2mm' }}>
          <p style={{ margin: '0 0 1.5mm 0', fontSize: '9.8pt' }}>
            <strong>Soal 10.</strong> {PAGE_4_DATA.soal10Text}
          </p>
          <ol className="swarna-ol" style={{ fontSize: '9.8pt', marginBottom: '2.5mm' }}>
            {PAGE_4_DATA.soal10Items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
          <AnswerBox
            id="soal10"
            heightMm={66}
            lines={8}
            lineLabels={{ 1: '1.', 5: '2.' }}
            answerContent={
              showDirectAnswers ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div>
                    <strong>1.</strong> Percobaan Bernoulli adalah satu kali percobaan yang
                    hanya memiliki dua hasil, sukses atau gagal, dengan peluang sukses p yang
                    ditetapkan untuk percobaan itu; jika percobaan yang sama diulang, nilai p sama
                    pada setiap ulangan.
                  </div>
                  <div>
                    <strong>2.</strong> Distribusi Bernoulli menggambarkan hasil satu
                    percobaan Bernoulli: X = 1 jika sukses dengan peluang p dan X = 0 jika
                    gagal dengan peluang q = 1 − p, dengan P(X = x) = p<sup>x</sup> × q
                    <sup>1−x</sup>.
                  </div>
                </div>
              ) : undefined
            }
          />
        </div>

        {/* Refleksi */}
        <div style={{ marginTop: '5mm' }}>
          <p style={{ margin: '0 0 2mm 0', fontSize: '9.8pt' }}>
            <strong>Refleksi.</strong> {PAGE_4_DATA.refleksiText}
          </p>
          <AnswerBox
            id="refleksi"
            heightMm={50}
            lines={6}
            answerContent={
              showDirectAnswers ? PAGE_5_DATA.harapanRowsPage5[6].harapanJawaban : undefined
            }
          />
        </div>

        {/* Baris Visual Tombol Statis & Catatan Rangkuman */}
        <div
          style={{
            marginTop: '5mm',
            backgroundColor: '#FDF8EC',
            border: '1.5px solid #C99A2E',
            borderRadius: '8px',
            padding: '8px 14px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-title)',
              fontWeight: 700,
              fontSize: '9.5pt',
              color: '#8A6D36',
              letterSpacing: '0.03em',
              marginBottom: '3px',
            }}
          >
            <span>[ Kirim LKM ] </span>
            <a
              href={activePdfUrl}
              download={activePdfFilename}
              style={{ color: '#8A6D36', textDecoration: 'underline' }}
            >
              [ Unduh LKM (PDF) ]
            </a>
          </div>
          <p style={{ margin: 0, fontSize: '9pt', color: '#5C4E38', fontStyle: 'italic' }}>
            {PAGE_4_DATA.postSubmitNote}
          </p>
        </div>
      </A4PageShell>

      {/* =====================================================================
          HALAMAN 6: LAMPIRAN RUBRIK PENILAIAN (TANPA TABEL KUNCI JAWABAN TERPISAH SAAT MODE JAWABAN LANGSUNG)
      ===================================================================== */}
      <A4PageShell pageNumber={6}>
        {!showDirectAnswers ? (
          <div style={{ marginBottom: '3.5mm' }}>
            <h2
              style={{
                fontFamily: 'var(--font-title)',
                fontWeight: 700,
                fontSize: '13.5pt',
                color: '#1F1A14',
                margin: 0,
                letterSpacing: '0.02em',
              }}
            >
              {PAGE_4_DATA.lampiranHarapanTitle}
            </h2>
            <p
              style={{
                fontStyle: 'italic',
                fontSize: '8.8pt',
                color: '#5C4E38',
                margin: '0.5mm 0 1.5mm 0',
              }}
            >
              {PAGE_4_DATA.lampiranHarapanSubtitle}
            </p>

            <table
              className="lkpd-table"
              style={{ fontSize: '8.2pt', lineHeight: 1.3 }}
            >
              <thead>
                <tr>
                  <th style={{ width: '18mm', padding: '3px 5px' }}>Soal</th>
                  <th style={{ textAlign: 'left', padding: '3px 6px' }}>Harapan jawaban</th>
                </tr>
              </thead>
              <tbody>
                {allHarapanRows.map((row, idx) => (
                  <tr
                    key={row.soal}
                    style={{
                      backgroundColor: idx % 2 === 0 ? '#FFFDF9' : '#F3ECE0',
                    }}
                  >
                    <td
                      style={{
                        textAlign: 'center',
                        fontWeight: 700,
                        padding: '2.8px 5px',
                        verticalAlign: 'top',
                      }}
                    >
                      {row.soal}
                    </td>
                    <td style={{ padding: '2.8px 6px', verticalAlign: 'top' }}>
                      {row.harapanJawaban}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {/* Lampiran: Rubrik Penilaian */}
        <div>
          <h2
            style={{
              fontFamily: 'var(--font-title)',
              fontWeight: 700,
              fontSize: '14pt',
              color: '#1F1A14',
              margin: '0 0 1mm 0',
              letterSpacing: '0.02em',
            }}
          >
            {PAGE_5_DATA.lampiranRubrikTitle}
          </h2>
          {showDirectAnswers ? (
            <p
              style={{
                fontStyle: 'italic',
                fontSize: '9pt',
                color: '#5C4E38',
                margin: '0 0 2mm 0',
              }}
            >
              {PAGE_4_DATA.lampiranHarapanSubtitle}
            </p>
          ) : null}

          <RoyalDivider />

          <table
            className="lkpd-table"
            style={{ fontSize: '9pt', lineHeight: 1.4, marginTop: '2.5mm' }}
          >
            <thead>
              <tr>
                <th style={{ width: '26mm', textAlign: 'left', padding: '5px 8px' }}>
                  Jenis soal
                </th>
                <th style={{ width: '56mm', textAlign: 'left', padding: '5px 8px' }}>
                  Nomor
                </th>
                <th style={{ textAlign: 'left', padding: '5px 8px' }}>Skor</th>
              </tr>
            </thead>
            <tbody>
              {allRubrikRows.map((row, idx) => (
                <tr
                  key={row.jenisSoal}
                  style={{
                    backgroundColor: idx % 2 === 0 ? '#FFFDF9' : '#F3ECE0',
                  }}
                >
                  <td
                    style={{
                      fontWeight: 700,
                      padding: '5px 8px',
                      verticalAlign: 'top',
                    }}
                  >
                    {row.jenisSoal}
                  </td>
                  <td style={{ padding: '5px 8px', verticalAlign: 'top' }}>
                    {row.nomor}
                  </td>
                  <td style={{ padding: '5px 8px', verticalAlign: 'top' }}>{row.skor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Rumus Nilai Akhir */}
        <div
          style={{
            marginTop: '4mm',
            backgroundColor: '#FDF8EC',
            border: '1px solid #C99A2E',
            borderRadius: '6px',
            padding: '7px 12px',
            fontWeight: 700,
            fontSize: '9.2pt',
            color: '#14110D',
          }}
        >
          {PAGE_6_DATA.nilaiAkhirFormula}
        </div>
      </A4PageShell>
    </main>
  );
}
