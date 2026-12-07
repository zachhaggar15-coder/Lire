import Image from "next/image";

/** Existing Sorlio mark; the adjacent wordmark supplies its accessible name. */
export function PaperBrand() {
  return (
    <div className="flex items-center gap-2.5 text-brand">
      <Image src="/brand-mark.png" width={34} height={34} alt="" unoptimized />
      <span className="font-french text-[27px] leading-none">Sorlio</span>
    </div>
  );
}

/** Decorative street-café illustration from the approved light-theme concept. */
export function PaperCafe() {
  return (
    <div className="overflow-hidden rounded-2xl bg-brand-light" aria-hidden="true">
      <svg viewBox="0 0 322 140" className="block h-[clamp(5.25rem,31vw,8.75rem)] w-full" preserveAspectRatio="xMidYMid slice" focusable="false">
        <path d="M0 0h322v140H0z" fill="#EDF0F4"/>
        <circle cx="255" cy="38" r="19" fill="#F8DBD3"/>
        <path d="M0 81h32V65h28v55H0Zm263-4h23V60h19v18h17v42h-59Z" fill="#D9E1E9"/>
        <path d="M0 116Q53 110 84 118T160 116T241 116T322 112v28H0Z" fill="#E4D9C9"/>
        <path d="M76 127h165m-153 7h142" stroke="#C9B9A5" fill="none"/>
        <rect x="91" y="36" width="140" height="86" rx="3" fill="#FFF8EC" stroke="#9AAABB"/>
        <rect x="108" y="18" width="106" height="23" rx="4" fill="#193654"/>
        <text x="161" y="34" textAnchor="middle" fontFamily="system-ui" fontSize="11" fontWeight="700" letterSpacing="3" fill="#FFF">CAFÉ</text>
        <path d="M90 50h143l11 22H80Z" fill="#E89486"/>
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${92 + i * 25} 51h12l${(i - 2) * 1.6} 20h-15z`} fill="#FFF5E9"/>)}
        <path d="M90 50h143l11 22H80Z" fill="none" stroke="#193654" strokeWidth="1.2"/>
        <rect x="108" y="83" width="49" height="28" rx="4" fill="#D9E4EC" stroke="#193654"/>
        <path d="M114 102q19-17 34-13M131 83v28" stroke="#7D95A8" fill="none"/>
        <path d="M174 122V97a18 18 0 0 1 36 0v25z" fill="#64809A" stroke="#193654"/>
        <path d="M181 111V98a11 11 0 0 1 22 0v13Z" fill="#CEDDEA" stroke="#193654"/>
        <circle cx="202" cy="115" r="1.4" fill="#193654"/>
        <path d="M59 127v-20m0 6c-7-1-12-10-11-15 7 1 10 6 11 15m0-5c4-9 7-12 12-12 0 7-4 12-12 12m192 17V95m0 13c-9-2-15-9-15-15 7 0 13 6 15 15m0-5c3-8 8-13 14-14 0 8-5 12-14 14" stroke="#516E61" strokeWidth="1.5" fill="none"/>
        <path d="M51 122h15l-3 10h-9zm193-4h14l-3 13h-8z" fill="#C36758"/>
        <path d="M28 29h23m8 0h10m-34 6h24m221 7h15m-7 6h17" stroke="#C3CFD9" fill="none"/>
      </svg>
    </div>
  );
}
