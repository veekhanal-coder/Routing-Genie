// A small hand-picked icon set (stroke style, 1.8px) that mirrors the
// mockups: home, search, bell, gear, person, pin, save, warning triangle,
// car, pedestrian, yield octagon, route arrow, chevron, wifi/battery glyphs.

const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function HomeIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5.5 10v9a1 1 0 0 0 1 1H9a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h2.5a1 1 0 0 0 1-1v-9" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.3-4.3" />
    </svg>
  );
}

export function BellIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 10a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 14 6 10Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </svg>
  );
}

export function GearIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.5-2-3.4-2.4 1a7.7 7.7 0 0 0-1.7-1L15 3.6h-6l-.3 2.5a7.7 7.7 0 0 0-1.7 1l-2.4-1-2 3.4L4.6 11a7.6 7.6 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7.7 7.7 0 0 0 1.7 1l.3 2.5h6l.3-2.5a7.7 7.7 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5Z" />
    </svg>
  );
}

export function PersonIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.4" />
      <path d="M5 20c0-3.6 3.1-6.5 7-6.5s7 2.9 7 6.5" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.2" />
    </svg>
  );
}

export function SaveIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M5 4h11l3 3v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
      <path d="M8 4v5h8V4" />
      <path d="M7.5 21v-6.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1V21" />
    </svg>
  );
}

export function WarningIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 21.5 20h-19L12 3.5Z" />
      <path d="M12 10v4" />
      <circle cx="12" cy="17" r="0.4" fill="currentColor" />
    </svg>
  );
}

export function CarIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 16v-3.2L6.3 8a2 2 0 0 1 1.9-1.3h7.6A2 2 0 0 1 17.7 8l1.8 4.8V16" />
      <rect x="3.5" y="13.2" width="17" height="4.6" rx="1.4" />
      <circle cx="7.3" cy="17.8" r="1.3" />
      <circle cx="16.7" cy="17.8" r="1.3" />
    </svg>
  );
}

export function PedestrianIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="4.5" r="1.6" />
      <path d="M12 8v5l-2.6 7M12 13l2.6 7M9 11l-2.5 1.5M15 11l2.5 1.5" />
    </svg>
  );
}

export function YieldIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5Z" />
      <path d="M12 8v5" />
      <circle cx="12" cy="16" r="0.4" fill="currentColor" />
    </svg>
  );
}

export function RouteIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h10a4 4 0 0 1 4 4 4 4 0 0 1-4 4H8" />
      <path d="m10 12-2.5 3L10 18" />
    </svg>
  );
}

export function ChevronIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function DownArrowIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function SkipIcon(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4h-2" />
      <path d="m10 9-3-3 3-3M9 20l3-3-3-3" transform="translate(3 1)" />
    </svg>
  );
}

export function TargetIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </svg>
  );
}

export function CompassIcon(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15 9-2 6-4-2 2-6 4 2Z" />
    </svg>
  );
}

export function WifiIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
      <path d="M3 8.5a15 15 0 0 1 18 0" />
      <path d="M6.5 12a10 10 0 0 1 11 0" />
      <path d="M10 15.5a5 5 0 0 1 4 0" />
      <circle cx="12" cy="19" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function BatteryIcon(props) {
  return (
    <svg width="22" height="14" viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <rect x="1" y="1.5" width="19" height="11" rx="2.5" />
      <rect x="21.5" y="5" width="1.7" height="4" rx="0.8" fill="currentColor" stroke="none" />
      <rect x="3" y="3.5" width="15" height="7" rx="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
