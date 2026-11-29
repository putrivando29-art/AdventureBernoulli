import React from 'react';
import { LKM_META } from '../data/lkpdContent';

export function CornerFlourishSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1 23V1H23" stroke="#8A6D36" strokeWidth="2" />
      <path d="M5 19V5H19" stroke="#C99A2E" strokeWidth="1.2" />
      <rect x="4" y="4" width="4" height="4" fill="#C99A2E" />
    </svg>
  );
}

export function CastleSilhouetteSvg({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 140"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <path
        d="M0 140 L0 110 Q60 90 120 108 Q180 124 240 104 Q320 82 400 106 L400 140 Z"
        fill="#17130f"
      />
      <g fill="#221b13">
        <rect x="250" y="40" width="22" height="70" />
        <rect x="246" y="32" width="30" height="10" />
        <rect x="246" y="26" width="6" height="8" />
        <rect x="258" y="26" width="6" height="8" />
        <rect x="270" y="26" width="6" height="8" />
        <rect x="272" y="66" width="60" height="44" />
        <rect x="272" y="58" width="8" height="10" />
        <rect x="288" y="58" width="8" height="10" />
        <rect x="304" y="58" width="8" height="10" />
        <rect x="320" y="58" width="8" height="10" />
        <rect x="330" y="50" width="20" height="60" />
        <polygon points="326,52 340,22 354,52" />
      </g>
      <rect x="258" y="56" width="6" height="9" fill="#f6c453" opacity=".8" />
      <rect x="337" y="66" width="6" height="9" fill="#f6c453" opacity=".8" />
    </svg>
  );
}

export function RoyalDivider() {
  return (
    <div className="royal-divider" aria-hidden="true">
      <span>◆</span>
    </div>
  );
}

export function ResiPortraitIcon() {
  return (
    <div className="pt-resi" aria-hidden="true">
      <div className="pt-resi-face">
        <span className="pt-resi-eye" />
        <span className="pt-resi-eye" />
      </div>
    </div>
  );
}

export function ArcaCrownIcon() {
  return (
    <div className="pt-arca" aria-hidden="true">
      <div className="pt-arca-crown">
        <span className="pt-arca-crown-gem" />
        <span className="pt-arca-crown-gem" />
        <span className="pt-arca-crown-gem" />
      </div>
      <div className="pt-arca-eyes">
        <span className="pt-arca-eye" />
        <span className="pt-arca-eye" />
      </div>
      <div className="pt-arca-jaw" />
    </div>
  );
}

export function AnswerBox({
  id,
  heightMm,
  lines,
  lineLabels,
  answerContent,
}: {
  id: string;
  heightMm: number;
  lines: number;
  lineLabels?: Record<number, string>;
  answerContent?: React.ReactNode;
}) {
  if (answerContent) {
    return (
      <div
        className="answer-box answer-box-filled"
        data-testid={`answer-box-${id}`}
      >
        <span className="answer-filled-badge">Harapan Jawaban:</span>
        <div className="answer-filled-text">{answerContent}</div>
      </div>
    );
  }

  const lineIndices = Array.from({ length: lines }, (_, idx) => idx + 1);

  return (
    <div
      className="answer-box"
      style={{ height: `${heightMm}mm` }}
      data-testid={`answer-box-${id}`}
    >
      <div className="write-lines-container">
        {lineIndices.map((lineNumber) => {
          const subLabel = lineLabels?.[lineNumber];
          return (
            <div key={lineNumber} className="write-line">
              {subLabel ? <span className="write-line-sublabel">{subLabel}</span> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function A4PageShell({
  pageNumber,
  totalPages = LKM_META.totalPages,
  children,
}: {
  pageNumber: number;
  totalPages?: number;
  children: React.ReactNode;
}) {
  return (
    <section
      className="a4-page"
      data-testid={`a4-page-${pageNumber}`}
      aria-label={`Page ${pageNumber} of ${totalPages}`}
    >
      {/* Elemen 1: Bingkai Prasasti & Ornamen Siku Kerajaan */}
      <div className="prasasti-frame" aria-hidden="true">
        <div className="prasasti-frame-inner" />
        <CornerFlourishSvg className="corner-flourish corner-tl" />
        <CornerFlourishSvg className="corner-flourish corner-tr" />
        <CornerFlourishSvg className="corner-flourish corner-br" />
        <CornerFlourishSvg className="corner-flourish corner-bl" />
      </div>

      <div className="a4-content">{children}</div>

      {/* Elemen 6: Footer Perisai */}
      <footer className="page-footer">
        <span>{LKM_META.headerText}</span>
        <span className="footer-shield">{`Page ${pageNumber} of ${totalPages}`}</span>
      </footer>
    </section>
  );
}

export function ThroneRoomDiorama() {
  return (
    <div
      style={{
        width: '170mm',
        height: '86mm',
        marginTop: '8mm',
        borderRadius: '10px',
        border: '1.5px solid #C99A2E',
        outline: '1px solid rgba(201, 154, 46, 0.45)',
        outlineOffset: '2px',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #1B2030 0%, #1F1A14 65%, #2B241B 100%)',
      }}
      aria-hidden="true"
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.42,
          pointerEvents: 'none',
        }}
      >
        <CastleSilhouetteSvg className="w-full h-full" />
      </div>

      <svg
        viewBox="0 0 680 340"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          <radialGradient id="torchGlowLeft" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6C453" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FF8A00" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF8A00" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="torchGlowRight" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6C453" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#FF8A00" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF8A00" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="resiCrystalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F6C453" stopOpacity="1" />
            <stop offset="50%" stopColor="#B99CFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#3A1F5C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="resiRobeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#28143F" />
            <stop offset="100%" stopColor="#3A1F5C" />
          </linearGradient>
        </defs>

        <circle cx="95" cy="28" r="1.4" fill="#F6C453" opacity="0.8" />
        <circle cx="155" cy="42" r="1.1" fill="#FFFDF9" opacity="0.6" />
        <circle cx="340" cy="20" r="1.6" fill="#F6C453" opacity="0.85" />
        <circle cx="515" cy="34" r="1.2" fill="#FFFDF9" opacity="0.7" />
        <circle cx="580" cy="24" r="1.5" fill="#F6C453" opacity="0.75" />

        <polygon points="0,255 680,255 680,340 0,340" fill="#17130F" />
        <line x1="0" y1="255" x2="680" y2="255" stroke="#C99A2E" strokeWidth="1" opacity="0.45" />
        <line x1="90" y1="255" x2="20" y2="340" stroke="#2B241B" strokeWidth="1.5" />
        <line x1="220" y1="255" x2="180" y2="340" stroke="#2B241B" strokeWidth="1.5" />
        <line x1="340" y1="255" x2="340" y2="340" stroke="#2B241B" strokeWidth="1.5" />
        <line x1="460" y1="255" x2="500" y2="340" stroke="#2B241B" strokeWidth="1.5" />
        <line x1="590" y1="255" x2="660" y2="340" stroke="#2B241B" strokeWidth="1.5" />

        {/* 4 Pilar Batu Kuno */}
        <g fill="#262019" stroke="#3D3326" strokeWidth="1.2">
          <rect x="22" y="18" width="38" height="240" />
          <rect x="16" y="12" width="50" height="12" fill="#332B22" />
          <rect x="16" y="248" width="50" height="12" fill="#332B22" />
          <line x1="34" y1="30" x2="34" y2="244" stroke="#1A1510" strokeWidth="1.5" />
          <line x1="48" y1="30" x2="48" y2="244" stroke="#1A1510" strokeWidth="1.5" />
        </g>
        <g fill="#2B241B" stroke="#463A2B" strokeWidth="1.2">
          <rect x="104" y="28" width="32" height="228" />
          <rect x="99" y="22" width="42" height="10" fill="#382F24" />
          <rect x="99" y="248" width="42" height="10" fill="#382F24" />
        </g>
        <g fill="#2B241B" stroke="#463A2B" strokeWidth="1.2">
          <rect x="544" y="28" width="32" height="228" />
          <rect x="539" y="22" width="42" height="10" fill="#382F24" />
          <rect x="539" y="248" width="42" height="10" fill="#382F24" />
        </g>
        <g fill="#262019" stroke="#3D3326" strokeWidth="1.2">
          <rect x="620" y="18" width="38" height="240" />
          <rect x="614" y="12" width="50" height="12" fill="#332B22" />
          <rect x="614" y="248" width="50" height="12" fill="#332B22" />
          <line x1="632" y1="30" x2="632" y2="244" stroke="#1A1510" strokeWidth="1.5" />
          <line x1="646" y1="30" x2="646" y2="244" stroke="#1A1510" strokeWidth="1.5" />
        </g>

        {/* 2 Obor Dinding Menyala */}
        <circle cx="155" cy="112" r="42" fill="url(#torchGlowLeft)" />
        <rect x="151" y="114" width="8" height="24" fill="#4A3520" stroke="#1F1A14" strokeWidth="1" />
        <polygon points="155,88 145,114 165,114" fill="#FF8A00" />
        <polygon points="155,95 149,114 161,114" fill="#F6C453" />

        <circle cx="525" cy="112" r="42" fill="url(#torchGlowRight)" />
        <rect x="521" y="114" width="8" height="24" fill="#4A3520" stroke="#1F1A14" strokeWidth="1" />
        <polygon points="525,88 515,114 535,114" fill="#FF8A00" />
        <polygon points="525,95 519,114 531,114" fill="#F6C453" />

        {/* TENGAH: BOSS — ARCA DURGARAKSA */}
        <g transform="translate(245, 42)">
          <rect x="25" y="38" width="140" height="175" rx="6" fill="#231D16" stroke="#8A6D36" strokeWidth="1.5" />
          <rect x="5" y="88" width="180" height="118" rx="6" fill="#5C6658" stroke="#2D332B" strokeWidth="2" />
          <rect x="10" y="92" width="46" height="22" fill="#7D8A78" />
          <rect x="134" y="92" width="46" height="22" fill="#7D8A78" />
          <rect x="38" y="132" width="114" height="72" fill="#4A5347" stroke="#2D332B" strokeWidth="1.5" />
          <polygon points="95,142 115,162 95,182 75,162" fill="#A88F4A" stroke="#2D332B" strokeWidth="1.5" />
          <rect x="42" y="32" width="106" height="78" rx="4" fill="#5C6658" stroke="#2D332B" strokeWidth="2.2" />
          <rect x="46" y="36" width="35" height="16" fill="#7D8A78" />
          <rect x="112" y="40" width="30" height="14" fill="#7D8A78" />
          <rect x="38" y="14" width="114" height="22" fill="#A88F4A" stroke="#2D332B" strokeWidth="2" />
          <polygon points="44,14 58,-6 72,14" fill="#C99A2E" stroke="#2D332B" strokeWidth="1.5" />
          <polygon points="78,14 95,-12 112,14" fill="#F6C453" stroke="#2D332B" strokeWidth="1.5" />
          <polygon points="118,14 132,-6 146,14" fill="#C99A2E" stroke="#2D332B" strokeWidth="1.5" />
          <rect x="90" y="19" width="10" height="10" fill="#FFB02E" />
          <rect x="58" y="56" width="24" height="14" fill="#FFB02E" stroke="#1F1A14" strokeWidth="1.5" />
          <rect x="108" y="56" width="24" height="14" fill="#FFB02E" stroke="#1F1A14" strokeWidth="1.5" />
          <rect x="64" y="59" width="12" height="6" fill="#FFFDF9" opacity="0.7" />
          <rect x="114" y="59" width="12" height="6" fill="#FFFDF9" opacity="0.7" />
          <rect x="54" y="82" width="82" height="24" fill="#3B423A" stroke="#1F1A14" strokeWidth="1.8" />
          <rect x="64" y="82" width="10" height="10" fill="#7D8A78" />
          <rect x="90" y="82" width="10" height="10" fill="#7D8A78" />
          <rect x="116" y="82" width="10" height="10" fill="#7D8A78" />
          <rect x="-12" y="156" width="42" height="48" rx="4" fill="#5C6658" stroke="#2D332B" strokeWidth="2" />
          <rect x="160" y="156" width="42" height="48" rx="4" fill="#5C6658" stroke="#2D332B" strokeWidth="2" />
        </g>

        {/* KIRI DEPAN: PENGEMBARA */}
        <g transform="translate(132, 152)">
          <ellipse cx="45" cy="128" rx="38" ry="8" fill="#0D0A07" opacity="0.7" />
          <polygon points="18,46 66,46 76,122 10,122" fill="#2A3A4A" stroke="#14110D" strokeWidth="2" />
          <polygon points="14,50 48,54 36,122 6,122" fill="#8A6D36" stroke="#14110D" strokeWidth="1.5" />
          <rect x="14" y="42" width="54" height="14" rx="3" fill="#C99A2E" stroke="#14110D" strokeWidth="1.5" />
          <rect x="26" y="12" width="32" height="30" rx="4" fill="#3B3228" stroke="#14110D" strokeWidth="2" />
          <rect x="24" y="18" width="36" height="7" fill="#C99A2E" />
          <g transform="rotate(-28, 72, 68)">
            <rect x="66" y="58" width="18" height="7" fill="#8A6D36" stroke="#14110D" strokeWidth="1.2" />
            <rect x="72" y="-12" width="8" height="70" fill="#F6C453" stroke="#FFFDF9" strokeWidth="1.5" />
            <polygon points="72,-12 76,-24 80,-12" fill="#FFFDF9" />
          </g>
        </g>

        {/* KANAN DEPAN: RESI BAYANG */}
        <g transform="translate(465, 146)">
          <ellipse cx="46" cy="134" rx="38" ry="8" fill="#0D0A07" opacity="0.7" />
          <circle cx="12" cy="24" r="24" fill="url(#resiCrystalGlow)" />
          <rect x="9" y="34" width="6" height="98" fill="#5C3D24" stroke="#14110D" strokeWidth="1.5" />
          <polygon points="12,8 22,22 12,36 2,22" fill="#B99CFF" stroke="#F6C453" strokeWidth="1.8" />
          <polygon points="12,13 17,22 12,31 7,22" fill="#F6C453" />
          <polygon
            points="26,44 74,44 86,128 18,128"
            fill="url(#resiRobeGrad)"
            stroke="#C99A2E"
            strokeWidth="1.8"
          />
          <rect x="28" y="44" width="44" height="10" fill="#8A6D36" stroke="#C99A2E" strokeWidth="1" />
          <rect x="44" y="54" width="12" height="72" fill="#28143F" stroke="#C99A2E" strokeWidth="1" />
          <polygon
            points="24,44 50,6 76,44"
            fill="#28143F"
            stroke="#C99A2E"
            strokeWidth="1.8"
          />
          <rect x="33" y="16" width="34" height="28" rx="4" fill="#3A1F5C" stroke="#C99A2E" strokeWidth="1.5" />
          <rect x="38" y="21" width="24" height="20" rx="3" fill="#050408" />
          <rect x="42" y="29" width="5" height="3.5" fill="#FFFFFF" />
          <rect x="53" y="29" width="5" height="3.5" fill="#FFFFFF" />
        </g>
      </svg>
    </div>
  );
}
