// Ramos em pares desenhados para a moldura do retrato.
export function Branch() {
  return <svg className="branch" viewBox="0 0 290 500" fill="none" aria-hidden="true">
    <defs>
      <g id="leaf">
        <path d="M0 0Q-47-50-5-124Q0-134 2-148C24-125 55-36 0 0Z" fill="#d2e6de" fillOpacity=".42"/>
        <path d="M0 0Q11-75 1-143M3-22Q-12-36-19-59M5-44Q-11-59-17-84M6-66Q-7-81-11-101M6-88L-5-116M4-24Q22-43 27-73M6-48Q21-66 24-90M6-72Q17-86 19-107M5-95L12-115" strokeWidth=".85"/>
      </g>
    </defs>
    <path d="M3 496C42 361 164 238 137 101M95 311Q149 264 185 260M46 391Q72 361 108 354M116 266Q126 231 95 195M136 208Q145 163 171 146"/>
    <use href="#leaf" transform="translate(140 137) rotate(-24) scale(.95)"/>
    <use href="#leaf" transform="translate(140 137) rotate(18) scale(.89)"/>
    <use href="#leaf" transform="translate(161 157) rotate(52) scale(.9)"/>
    <use href="#leaf" transform="translate(168 150) rotate(83) scale(.7)"/>
    <use href="#leaf" transform="translate(181 261) rotate(40) scale(.73)"/>
    <use href="#leaf" transform="translate(181 261) rotate(86) scale(.64)"/>
    <use href="#leaf" transform="translate(104 354) rotate(57) scale(1.16)"/>
    <use href="#leaf" transform="translate(104 354) rotate(97) scale(.86)"/>
    <use href="#leaf" transform="translate(98 198) rotate(-30) scale(.85)"/>
    <use href="#leaf" transform="translate(98 198) rotate(5) scale(.63)"/>
  </svg>
}
