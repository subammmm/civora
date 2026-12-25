// The picture above the grid, as on a printed wall calendar: Machhapuchhre at first light, and a plane leaving.
export default function MountainScene() {
  return (
    <svg className="scene" viewBox="0 0 640 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5BA3DC" /><stop offset=".55" stopColor="#BFE0F0" /><stop offset=".85" stopColor="#FFE3B0" />
        </linearGradient>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9DCEE" /><stop offset="1" stopColor="#F2DCC2" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5C83BD" /><stop offset="1" stopColor="#A9C0DB" />
        </linearGradient>
        <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5E9C5B" /><stop offset="1" stopColor="#2F6E4A" />
        </linearGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0h640v300H0z" />
      <circle cx="520" cy="142" r="30" fill="#FFF6D8" />
      <path fill="url(#far)" d="M0 178 38 150l26 14 40-42 34 30 30-22 44 48 70-10 90 16 60-34 34 16 42-44 36 40 30-18 66 50v60H0z" />
      {/* Machhapuchhre: the lit side, then the shadow side */}
      <path fill="#fff" d="M118 226 176 172l22-10 34-52 20-16 18-40 12-10 9 13 12-7 14 28 18 20 22 40 30 22 26 34 44 32z" />
      <path fill="url(#shade)" d="m282 44 9 13 12-7 14 28 18 20 22 40 30 22 26 34 44 32H330l-22-36 10-24-20-30 6-24-16-26z" />
      <path fill="#fff" d="m335 98 22 40 30 22 26 34-34-18-22-24-20-14 6-16z" opacity=".55" />
      <path fill="url(#shade)" d="m232 110 20-16-8 34 10 22-26 30 4 46h-52l20-34 2-24z" opacity=".45" />
      <path fill="#7FA6B8" d="M0 214q60-34 120-16t110 14 120-10 130 4 160-24v118H0z" />
      <path fill="#4E8A86" d="M0 236q90-32 190-8t190-4 260-18v94H0z" />
      <path fill="url(#hill)" d="M0 262q120-44 250-14t390-26v78H0z" />
      <g fill="none" stroke="#A9CF7C" strokeWidth="3" strokeLinecap="round">
        <path d="M0 276q120-38 246-12t394-22" /><path d="M0 289q130-32 258-9t382-19" /><path d="M20 300q130-24 250-6t370-16" />
      </g>
      <g>
        <path fill="#F4E7CF" d="M452 236h42v26h-42z" /><path fill="#C8622F" d="M452 250h42v12h-42z" />
        <path fill="#7A2A1C" d="m444 238 29-18 29 18z" /><path fill="#33241F" d="M468 246h9v16h-9z" />
        <path fill="#F4E7CF" d="M512 240h28v20h-28z" /><path fill="#C8622F" d="M512 250h28v10h-28z" /><path fill="#7A2A1C" d="m506 241 20-13 20 13z" />
      </g>
      <g className="plane">
        <path d="M20 122Q80 96 148 62" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
        <path fill="#C4122F" d="m150 66 36-20q8-4 11 0t-4 8l-14 9 5 26-6 3-11-22-13 7 1 9-4 2-5-10-9-7 4-2 9 3z" />
      </g>
    </svg>
  );
}
