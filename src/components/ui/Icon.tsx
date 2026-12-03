const paths: Record<string, string> = {
  tooth: "M12 5C10 3 5 3 5 8c0 3 1.500 4 2 7 .400 2.500 .800 6 2.200 6s1.100-5 2.800-5 1.400 5 2.800 5 1.800-3.500 2.200-6c.500-3 2-4 2-7 0-5-5-5-7-3Z",
  scan: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 10c3-2 7-2 10 0M7 14c3 2 7 2 10 0M12 8.5v7",
  implant: "M8 3h8l1 4H7l1-4ZM10 7v2M14 7v2M9 9h6M9.500 12h5M10 15h4M10.500 18h3M10 9l1.500 12h1L14 9",
  denture: "M3 8c2 8 5 11 9 11s7-3 9-11M3 8c3 3 6 4 9 4s6-1 9-4M8 11.500v4M12 12v5M16 11.500v4",
  child: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM8.500 10h.01M15.500 10h.01M8 14c2 3 6 3 8 0",
  smile: "M3 9c4 2 14 2 18 0-1 6-5 9-9 9s-8-3-9-9ZM6 13h12M9 10.500V13M15 10.500V13M12 11v2",
  braces: "M3 12h18M5 9h3v6H5zM10.500 9h3v6h-3zM16 9h3v6h-3z",
  gum: "M3 15c2-3 4-3 6 0 2-3 4-3 6 0 2-3 4-3 6 0v5H3zM7 12V7c0-3 4-3 5-1 1-2 5-2 5 1v5",
  shield: "M12 3 4 6v6c0 5 3.500 7.500 8 9 4.500-1.500 8-4 8-9V6l-8-3ZM8.500 12l2.500 2.500 4.500-5",
  phone: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  pin: "M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Zm0-13a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
};

export default function Icon({ name, className = "size-6" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name] ?? paths.tooth} />
    </svg>
  );
}
