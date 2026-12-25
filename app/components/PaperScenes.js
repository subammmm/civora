// Pictures beside the page titles, drawn to the same size and light as MountainScene.

// Guides: the application on a desk, with the statement, a sealed transcript and a passport.
export function DeskScene() {
  return (
    <svg className="scene" viewBox="0 0 640 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path fill="#FFC22E" d="M0 0h640v270H0z" /><path fill="#F0A91B" d="M0 214h640v56H0z" />
      <g transform="rotate(-7 200 150)">
        <path fill="#D98F0E" d="M98 44h196v250H98z" /><path fill="#fff" d="M88 34h196v250H88z" />
        <path fill="#14357A" d="M110 58h104v12H110z" />
        <path stroke="#C6CFE3" strokeWidth="6" d="M110 92h152M110 110h152M110 128h120M110 156h152M110 174h152M110 192h140M110 210h152" />
        <path fill="none" stroke="#C4122F" strokeWidth="4" strokeLinecap="round" d="M160 101q18 8 40 0M112 137h58" />
      </g>
      <g transform="rotate(5 400 140)">
        <path fill="#D98F0E" d="M322 66h166v112H322z" /><path fill="#F4E7CF" d="M314 58h166v112H314z" />
        <path fill="none" stroke="#CDB68E" strokeWidth="4" d="m314 58 83 62 83-62" />
        <circle cx="397" cy="118" r="17" fill="#C4122F" /><circle cx="397" cy="118" r="10" fill="none" stroke="#E8798A" strokeWidth="3" />
      </g>
      <g transform="rotate(9 540 160)">
        <path fill="#D98F0E" d="M496 92h102v144H496z" /><rect x="488" y="84" width="102" height="144" rx="7" fill="#1E5B3F" />
        <circle cx="539" cy="142" r="23" fill="none" stroke="#FFC22E" strokeWidth="4" /><path fill="#FFC22E" d="m523 152 11-18 6 8 6-11 11 21zM512 184h54v6h-54zM520 198h38v6h-38z" />
      </g>
      <g transform="rotate(-32 380 215)">
        <path fill="#151D33" d="M300 206h120v15H300z" /><path fill="#C4122F" d="M420 206h22v15h-22z" /><path fill="#C6CFE3" d="m300 206-24 7.500 24 7.500z" />
      </g>
    </svg>
  );
}

// Contact: an airmail letter with a stamp of the mountain.
export function LetterScene() {
  const stripes = Array.from({ length: 23 }, (_, i) => i);
  return (
    <svg className="scene" viewBox="0 0 640 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path fill="#fff" d="M0 0h640v270H0z" />
      {[0, 256].map((y) => stripes.map((i) => (
        <path key={`${y}-${i}`} fill={i % 2 ? '#14357A' : '#C4122F'} d={`M${i * 29} ${y + 14}l8-14h16l-8 14z`} />
      )))}
      <path fill="#14357A" d="M40 44h128v28H40z" /><text x="104" y="64" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="600">AIR MAIL</text>
      <path stroke="#C6CFE3" strokeWidth="5" d="M250 150h190M250 180h220M250 210h140" />
      <g transform="rotate(3 540 90)">
        <path fill="#F4E7CF" stroke="#CDB68E" strokeWidth="6" strokeDasharray="1 9" strokeLinecap="round" d="M474 38h128v112H474z" />
        <path fill="#5BA3DC" d="M484 48h108v92H484z" /><circle cx="570" cy="68" r="9" fill="#FFF6D8" />
        <path fill="#fff" d="m488 128 34-40 14-30 12 20 38 50z" /><path fill="#5C83BD" d="m536 58 12 20 38 50h-34l-10-34z" /><path fill="#2F6E4A" d="M484 122q50-14 108 4v14H484z" />
      </g>
      <g fill="none" stroke="#151D33" strokeWidth="4" opacity=".75">
        <circle cx="430" cy="78" r="36" /><circle cx="430" cy="78" r="25" /><path d="M468 62q14-8 28 0t28 0M468 78q14-8 28 0t28 0M468 94q14-8 28 0t28 0" />
      </g>
      <path fill="#C4122F" d="m64 176 104-36-62 74-8-26z" /><path fill="#8E0B20" d="m98 188 70-48-62 74z" /><path fill="none" stroke="#525D79" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" d="M88 200q-34 34-60 22" />
    </svg>
  );
}
