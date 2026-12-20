import type { IconName } from "../content";

// Inner SVG markup for each icon. Static, written here, never user input.
const PATHS: Record<IconName, string> = {
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.4 3 7.6 7 9.5 4-1.9 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2.2 2.2L15 10.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pound: '<path d="M16.5 7.5A4 4 0 0 0 9 9v3m-2 0h8M7 12v3c0 1.5-.8 2.5-2 3h13"/>',
  pin: '<path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.1 5.1L3.5 17.5a1.8 1.8 0 0 0 2.5 2.5l6.1-6.1a4 4 0 0 0 5.1-5.1l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
  drop: '<path d="M12 3s6 6.3 6 10.5a6 6 0 0 1-12 0C6 9.3 12 3 12 3Z"/>',
  bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"/>',
  roller: '<rect x="4" y="3.5" width="14" height="5" rx="1.5"/><path d="M18 6h2v5h-8v3"/><rect x="10.5" y="14" width="3" height="7" rx="1"/>',
  saw: '<path d="M3 17 17 3l4 4L7 21H3v-4Z"/><path d="m13 7 2 2m-5 1 2 2m-5 1 2 2"/>',
  roof: '<path d="M3 12 12 4l9 8"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M10 20v-5h4v5"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m18.5 16 .7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/>',
  hose: '<path d="M3 7h6v5a3 3 0 0 0 3 3h3"/><path d="M15 12v6m3-6v6m3-6v6"/>',
  van: '<path d="M2 16V7h11v9"/><path d="M13 10h4l4 3v3h-8"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3m-6 0 2 2"/>',
  building: '<path d="M5 21V4h9v17M14 9h5v12M3 21h18"/><path d="M8 8h3M8 12h3M8 16h3"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};

export function Icon({ name, size }: { name: IconName; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      width={size}
      height={size}
      dangerouslySetInnerHTML={{ __html: PATHS[name] }}
    />
  );
}

export function LogoMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect x="3" y="2" width="27" height="33" rx="4.5" fill="currentColor" />
      <rect className="gf" x="8" y="8" width="17" height="3.2" rx="1.6" />
      <rect className="gf" x="8" y="14.5" width="12" height="3.2" rx="1.6" />
      <rect className="gf" x="8" y="21" width="8" height="3.2" rx="1.6" />
      <circle className="gs" cx="29" cy="29" r="9.5" fill="#FF6A1A" strokeWidth="3.2" />
      <path d="M24.3 29.4l3.3 3.3 6.1-6.7" fill="none" stroke="#fff" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
