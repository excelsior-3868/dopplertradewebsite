// Small flat illustrations for the "Software we have delivered" cards. One per system, picked by index.
const BG = "#0A1326", ROW = "#14264A", LINE = "#3A5388", DIM = "#2A4170", Y = "#F5B400", G = "#3DDC97";

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg className="sol-art" viewBox="0 0 240 150" role="img" aria-label={label}>
      <rect x="1" y="1" width="238" height="148" rx="14" fill={BG} stroke={DIM} strokeWidth="2" />
      {children}
    </svg>
  );
}

export default function SolArt({ n, label }: { n: number; label: string }) {
  switch (n % 6) {
    case 0: // network monitoring: status rows + trend
      return (
        <Frame label={label}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(16 ${16 + i * 26})`}>
              <rect width="208" height="20" rx="6" fill={ROW} />
              <circle cx="12" cy="10" r="4" fill={i === 2 ? Y : G} />
              <rect x="26" y="7" width={60 + i * 18} height="6" rx="3" fill={LINE} />
              <rect x="170" y="7" width="24" height="6" rx="3" fill={DIM} />
            </g>
          ))}
          <path d="M16 134 L56 124 L92 130 L132 112 L170 120 L224 104" fill="none" stroke={Y} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </Frame>
      );
    case 1: // ISP billing: invoice + phone
      return (
        <Frame label={label}>
          <rect x="16" y="16" width="120" height="118" rx="8" fill={ROW} />
          <rect x="28" y="28" width="50" height="7" rx="3" fill={Y} />
          {[0, 1, 2, 3].map((i) => (<g key={i}><rect x="28" y={48 + i * 18} width="60" height="6" rx="3" fill={LINE} /><rect x="102" y={48 + i * 18} width="22" height="6" rx="3" fill={DIM} /></g>))}
          <rect x="28" y="118" width="96" height="8" rx="4" fill={G} opacity=".8" />
          <rect x="156" y="22" width="64" height="106" rx="12" fill={ROW} stroke={DIM} strokeWidth="2" />
          <rect x="168" y="40" width="40" height="30" rx="6" fill={DIM} />
          <circle cx="188" cy="55" r="8" fill={Y} />
          <rect x="168" y="82" width="40" height="7" rx="3" fill={LINE} /><rect x="168" y="96" width="28" height="7" rx="3" fill={LINE} />
          <rect x="168" y="110" width="40" height="10" rx="5" fill={Y} />
        </Frame>
      );
    case 2: // school: student cards + book
      return (
        <Frame label={label}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${16 + i * 72} 18)`}>
              <rect width="64" height="62" rx="8" fill={ROW} />
              <circle cx="32" cy="22" r="10" fill={i === 1 ? Y : LINE} />
              <rect x="12" y="40" width="40" height="6" rx="3" fill={LINE} /><rect x="20" y="51" width="24" height="5" rx="2.5" fill={DIM} />
            </g>
          ))}
          <rect x="16" y="94" width="208" height="40" rx="8" fill={ROW} />
          {[0, 1, 2, 3, 4].map((i) => (<rect key={i} x={30 + i * 38} y={134 - 8 - (10 + ((i * 11) % 22))} width="22" height={10 + ((i * 11) % 22)} rx="3" fill={i === 3 ? Y : LINE} />))}
        </Frame>
      );
    case 3: // POS: table tiles + receipt
      return (
        <Frame label={label}>
          {[0, 1, 2, 3, 4, 5].map((i) => (<rect key={i} x={16 + (i % 3) * 46} y={16 + Math.floor(i / 3) * 46} width="40" height="40" rx="8" fill={i === 1 ? Y : ROW} stroke={DIM} strokeWidth="1.5" />))}
          <rect x="16" y="112" width="132" height="22" rx="8" fill={G} opacity=".85" />
          <rect x="164" y="16" width="60" height="118" rx="4" fill={ROW} />
          {[0, 1, 2, 3, 4].map((i) => (<g key={i}><rect x="172" y={28 + i * 16} width="26" height="5" rx="2.5" fill={LINE} /><rect x="204" y={28 + i * 16} width="12" height="5" rx="2.5" fill={DIM} /></g>))}
          <rect x="172" y="114" width="44" height="8" rx="4" fill={Y} />
        </Frame>
      );
    case 4: // gym: phone with ring + attendance dots
      return (
        <Frame label={label}>
          <circle cx="76" cy="66" r="38" fill="none" stroke={DIM} strokeWidth="10" />
          <path d="M76 28 A38 38 0 1 1 40 78" fill="none" stroke={Y} strokeWidth="10" strokeLinecap="round" />
          <rect x="58" y="60" width="36" height="8" rx="4" fill={LINE} />
          <rect x="16" y="116" width="120" height="18" rx="6" fill={ROW} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (<circle key={i} cx={28 + i * 17} cy="125" r="4.5" fill={i === 3 || i === 5 ? DIM : G} />))}
          <rect x="156" y="16" width="68" height="118" rx="12" fill={ROW} stroke={DIM} strokeWidth="2" />
          <rect x="168" y="32" width="44" height="22" rx="6" fill={DIM} /><rect x="168" y="62" width="44" height="7" rx="3" fill={LINE} />
          <rect x="168" y="76" width="30" height="7" rx="3" fill={LINE} /><rect x="168" y="104" width="44" height="14" rx="7" fill={Y} />
        </Frame>
      );
    default: // inventory: shelf boxes + stock bars
      return (
        <Frame label={label}>
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x="16" y={42 + r * 36} width="130" height="4" rx="2" fill={DIM} />
              {[0, 1, 2].map((c) => (<rect key={c} x={22 + c * 40} y={20 + r * 36} width="32" height="22" rx="4" fill={(r + c) % 4 === 1 ? Y : LINE} />))}
            </g>
          ))}
          {[0, 1, 2, 3].map((i) => (<g key={i}><rect x="164" y={22 + i * 28} width="60" height="8" rx="4" fill={ROW} /><rect x="164" y={22 + i * 28} width={[48, 30, 54, 20][i]} height="8" rx="4" fill={i === 3 ? Y : G} /></g>))}
        </Frame>
      );
  }
}
