const base = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "#0F1B33", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function Icon({ name }: { name: string }) {
  switch (name) {
    case "mobile":
      return (<svg {...base}><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></svg>);
    case "web":
      return (<svg {...base}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg>);
    case "network":
      return (<svg {...base}><path d="M5 12a10 10 0 0 1 14 0" /><path d="M8 15a6 6 0 0 1 8 0" /><circle cx="12" cy="18.5" r="1.2" /></svg>);
    case "dish":
      return (<svg {...base}><path d="M4 8a9 9 0 0 0 12 12" /><path d="M4 8l8 8" /><path d="M10.5 13.5L17 7" /><circle cx="18" cy="6" r="1.4" /></svg>);
    case "fibre":
      return (<svg {...base}><path d="M3 7h18M3 12h18M3 17h18" /><circle cx="8" cy="7" r="1.2" fill="#0F1B33" /><circle cx="15" cy="12" r="1.2" fill="#0F1B33" /><circle cx="10" cy="17" r="1.2" fill="#0F1B33" /></svg>);
    case "phone":
      return (<svg {...base}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>);
    default:
      return (<svg {...base}><path d="M8 8l-4 4 4 4" /><path d="M16 8l4 4-4 4" /><path d="M13.5 5l-3 14" /></svg>);
  }
}

export function Tick() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 22px" }}>
      <circle cx="12" cy="12" r="10" fill="#F5B400" stroke="#F5B400" />
      <path d="M7.5 12.5l3 3 6-6.5" stroke="#0F1B33" />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
    </svg>
  );
}
