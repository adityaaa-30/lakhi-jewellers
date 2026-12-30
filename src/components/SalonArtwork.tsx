// Original, lightweight architectural illustration. It stays crisp on small screens.
export function SalonArtwork() {
  return <svg className="salon-art" viewBox="0 0 560 360" preserveAspectRatio="xMidYMid meet" fill="none" aria-hidden="true">
    <defs>
      <pattern id="wall-lines" width="8" height="8" patternUnits="userSpaceOnUse">
        <path d="M1 0v8" stroke="var(--artLine)" strokeOpacity=".2" strokeWidth=".7"/>
      </pattern>
    </defs>
    <g stroke="var(--artLine)" strokeWidth="1.15" strokeLinejoin="round" strokeLinecap="round">
      {/* Architectural wall and floor */}
      <path d="M0 284H560V0H0Z" fill="var(--artBase)" stroke="none"/>
      <path d="M22 0v284M43 0v284M50 0v284M397 0v284M405 0v284M535 0v284" opacity=".56"/>
      <path d="M51 260H397M51 266H397M0 284h560M0 290h560" opacity=".7"/>
      <path d="M0 360 110 290M88 360l65-70M188 360l20-70M290 360l-20-70M394 360l-64-70M507 360l-123-70M560 324l-84-34" opacity=".55"/>
      <path d="M0 317h560M0 341h560" opacity=".35"/>
      {/* Arched mirror and its inset frame */}
      <path d="M102 252V112c0-55 39-94 91-94s91 39 91 94v140Z" fill="var(--artMid)"/>
      <path d="M110 247V112c0-50 36-86 83-86s83 36 83 86v135Z" fill="var(--artLight)"/>
      <path d="M117 239V113c0-46 33-79 76-79s76 33 76 79v126Z" fill="var(--artSoft)"/>
      <path d="m124 152 84-109m-80 126 95-122m-68 184 108-140" stroke="var(--artLight)" strokeWidth="3" opacity=".8"/>
      <path d="M106 254h184M95 259h203l-8 7H103Z" fill="var(--artGold)"/>
      {/* Wall sconces */}
      <g fill="var(--artGoldLight)">
        <path d="M76 117v34m-8-35h16l-3-19H71Z M310 117v34m-8-35h16l-3-19h-10Z"/>
        <path d="M70 151h12m222 0h12"/>
      </g>
      {/* Floating counter and fluted cabinetry */}
      <path d="M69 270h259l-10 8H78Z" fill="var(--artDeep)"/>
      <path d="M81 279h233v23H81Z" fill="var(--artMid)"/>
      <path d="M85 281h225v19H85Z" fill="url(#wall-lines)" stroke="none"/>
      <path d="M89 302v5m217-5v5"/>
      {/* Shelving niche */}
      <path d="M418 235V77c0-32 22-55 51-55s51 23 51 55v158Z" fill="var(--artSoft)"/>
      <path d="M425 230V78c0-29 19-49 44-49s44 20 44 49v152Z" fill="var(--artLight)"/>
      <path d="M425 104h88v5h-88Zm0 57h88v5h-88Zm0 58h88v5h-88Z" fill="var(--artGold)"/>
      {/* Bottles on shelves */}
      <g fill="var(--artMid)">
        <path d="M435 103V85q0-4 4-6v-6h8v6q4 2 4 6v18Z M457 103V88h13v15Zm3-15v-6h7v6Z"/>
        <path d="M480 103V82q0-4 4-6v-6h7v6q4 2 4 6v21Z"/>
        <path d="M435 160v-23h13v23Zm3-23v-6h7v6Z M457 160v-17h18v17Zm25 0v-28h13v28Zm3-28v-5h7v5Z"/>
        <path d="M434 218v-26h16v26Zm23 0v-18h16v18Zm23 0v-24h18v24Z"/>
      </g>
      <path d="M415 238h109v7H415Zm7 8h95v39h-95Z" fill="var(--artSoft)"/>
      <path d="M429 250h81v31h-81Z" fill="url(#wall-lines)"/>
      {/* Salon chair: pedestal, footrest, upholstered seat and arms */}
      <g stroke="var(--artDeep)" strokeWidth="1.5">
        <ellipse cx="237" cy="319" rx="37" ry="8" fill="var(--artDeep)"/>
        <path d="M230 288v28q7 5 14 0v-28Z" fill="var(--artMid)"/>
        <path d="m248 289 28 13 15-3 2 4-18 5-32-13" fill="var(--artDeep)"/>
        <path d="M203 260q-3-9 5-12l38-7q8-1 13 8l10 21-52 10Z" fill="var(--artDeep)"/>
        <path d="M207 250 197 223q-4-12 7-15l29-6q10-2 15 9l12 35-45 12Z" fill="var(--artMid)"/>
        <path d="m209 218 25-6q5-1 8 7l8 22-34 8-10-25q-2-5 3-6Z" fill="var(--artSoft)"/>
        <path d="M216 271 267 261q9-1 13 7l2 9-61 13q-10 1-15-7l-3-7Z" fill="var(--artMid)"/>
        <path d="m208 261 8 17m43-27 10 18" strokeWidth="3"/>
        <path d="m197 252 24-5q5-1 7 4l1 4-29 6q-5 1-6-3t3-6Z M251 244l21-4q5-1 7 4l1 4-25 5Z" fill="var(--artDeep)"/>
      </g>
      {/* Small leafy plant */}
      <g stroke="var(--artDeep)">
        <path d="M358 276c-1-31-5-47-14-67m14 67c4-38 12-59 23-78m-23 78c-2-27-16-42-30-51m30 51c4-24 18-39 30-47"/>
        <g fill="var(--artGold)">
          <path d="M345 215q-19-3-20-23 16 4 20 23Zm7 18q-20-1-24-18 17 1 24 18Zm8 13q-2-22 12-35 3 21-12 35Zm12-26q-3-20 11-33 3 19-11 33Zm-4 24q8-18 25-20-5 15-25 20Zm-18 5q-17-1-24-14 17 0 24 14Z"/>
          <path d="M344 271h29l-4 22q-10 5-21 0Z" fill="var(--artGold)"/>
        </g>
      </g>
      {/* Ceiling pendant */}
      <path d="M350 0v52m-19 22q3-20 19-22 16 2 20 22Z" fill="var(--artGold)"/>
      <ellipse cx="350" cy="74" rx="20" ry="4" fill="var(--artGoldLight)"/>
    </g>
  </svg>;
}

