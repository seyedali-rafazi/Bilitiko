'use client';

import { useState } from 'react';

/** Maps Persian/English airline keywords & IATA codes to local /airlines/{CODE}.png files. */
const AIRLINE_LOGO_RULES: Array<{ keywords: string[]; file: string }> = [
  { keywords: ['ایران ایرتور', 'ایرتور', 'airtour', 'b9', 'irb'], file: '/airlines/B9.png' },
  { keywords: ['ایران ایر', 'هما', 'iran air', 'iranair', 'ir-', 'ira'], file: '/airlines/IR.png' },
  { keywords: ['ماهان', 'mahan', 'w5', 'irm'], file: '/airlines/W5.png' },
  { keywords: ['آسمان', 'aseman', 'ep', 'irc'], file: '/airlines/EP.png' },
  { keywords: ['قشم', 'qeshm', 'qb', 'qsm'], file: '/airlines/QB.png' },
  { keywords: ['آتا', 'ata', 'i3', 'tbz'], file: '/airlines/I3.png' },
  { keywords: ['کاسپین', 'caspian', 'iv', 'cpn'], file: '/airlines/IV.png' },
  { keywords: ['زاگرس', 'zagros', 'zv', 'izg'], file: '/airlines/ZV.png' },
  { keywords: ['معراج', 'meraj', 'ji', 'mrj'], file: '/airlines/JI.png' },
  { keywords: ['تابان', 'taban', 'hh', 'tbn'], file: '/airlines/HH.png' },
  { keywords: ['کیش', 'kish', 'y9', 'ksh'], file: '/airlines/Y9.png' },
  { keywords: ['کارون', 'نفت', 'karun', 'naft', 'nv', 'kvn'], file: '/airlines/NV.png' },
  { keywords: ['وارش', 'varesh', 'vr', 'vrh'], file: '/airlines/VR.png' },
  { keywords: ['سپهران', 'sepehran', 'is', 'sr', 'shi'], file: '/airlines/IS.png' },
  { keywords: ['فلای پرشیا', 'پرشیا', 'flypersia', 'fly persia', 'fp', 'fpi'], file: '/airlines/FP.png' },
  { keywords: ['پویا', 'pouya', 'py', 'pya'], file: '/airlines/PY.png' },
  { keywords: ['ساها', 'saha', 'sa', 'sh', 'irz'], file: '/airlines/SA.png' },
  { keywords: ['پارس', 'pars', 'pa', 'prs'], file: '/airlines/PA.png' },
  { keywords: ['چابهار', 'chabahar', 'ri', 'iru'], file: '/airlines/RI.png' },
  { keywords: ['مهر', 'mehr', 'mh', 'meh'], file: '/airlines/MH.png' },
  { keywords: ['آوا', 'ایر وان', 'ava', 'a1', 'axv'], file: '/airlines/A1.png' },
  // Popular international airlines flying to/from Iran
  { keywords: ['ترکیش', 'turkish', 'tk', 'thy'], file: '/airlines/TK.png' },
  { keywords: ['فلای دبی', 'flydubai', 'fz', 'fdb'], file: '/airlines/FZ.png' },
  { keywords: ['امارات', 'emirates', 'ek', 'uae'], file: '/airlines/EK.png' },
  { keywords: ['قطر', 'qatar', 'qr', 'qtr'], file: '/airlines/QR.png' },
  { keywords: ['ایرعربیا', 'ایر عربیا', 'air arabia', 'g9', 'aby'], file: '/airlines/G9.png' },
  { keywords: ['پگاسوس', 'pegasus', 'pc', 'pgt'], file: '/airlines/PC.png' },
  { keywords: ['جزیره', 'jazeera', 'j9', 'jzr'], file: '/airlines/J9.png' },
  { keywords: ['عمان', 'oman', 'wy', 'oma'], file: '/airlines/WY.png' },
  { keywords: ['گلف', 'gulf', 'gf', 'gfa'], file: '/airlines/GF.png' },
];

function resolveLocalAirlineLogo(airline: string, flightNumber?: string): string | null {
  const haystack = `${airline} ${flightNumber ?? ''}`.toLowerCase();
  for (const rule of AIRLINE_LOGO_RULES) {
    if (rule.keywords.some((kw) => haystack.includes(kw))) {
      return rule.file;
    }
  }
  return null;
}

interface AirlineLogoProps {
  airline: string;
  logoUrl?: string;
  flightNumber?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizes = {
  sm: 'w-9 h-9 text-[10px] rounded-lg p-1',
  md: 'w-11 h-11 text-xs rounded-xl p-1.5',
  lg: 'w-14 h-14 text-sm rounded-xl p-1.5',
};

export default function AirlineLogo({
  airline,
  logoUrl,
  flightNumber,
  size = 'md',
}: AirlineLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const localLogo = resolveLocalAirlineLogo(airline, flightNumber);
  const externalLogo =
    logoUrl && (logoUrl.startsWith('http://') || logoUrl.startsWith('https://') || logoUrl.startsWith('/'))
      ? logoUrl
      : null;

  const src = localLogo ?? externalLogo;

  if (src && !imgFailed) {
    return (
      <div
        className={`${sizes[size]} shrink-0 bg-white border border-neutral-gray2 flex items-center justify-center shadow-sm overflow-hidden`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={airline}
          className="w-full h-full object-contain"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizes[size]} shrink-0 bg-gradient-to-br from-primary-blue to-primary-shade1 flex items-center justify-center shadow-sm`}
    >
      <span className="font-bold text-white tracking-wide">{airline.slice(0, 2)}</span>
    </div>
  );
}
