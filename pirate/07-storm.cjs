function wave(y, color, lip, duration, size) {
  return `<g transform="translate(0 ${y}) scale(1 ${size})">
  <g><animateTransform attributeName="transform" type="translate" from="-300 0" to="0 0" dur="${duration}s" repeatCount="indefinite"/>
  ${Array.from({length:6},(_,i)=>`<g transform="translate(${i*300} 0)">
  <path fill="${color}" d="M-1 1Q41 24 93 -13Q174 -84 215 -47Q176 -54 190 -21Q208 5 237 -14Q273 -6 301 1V250H-1Z"/>
  <path fill="${lip}" d="M0 0Q41 16 93 -15Q169 -83 215 -47Q198 -41 186 -27L175 -39L155 -20L167 -41Q131 -38 94 -8Q38 26 0 0"/>
  <path fill="none" stroke="${lip}" stroke-width="3" d="M98 11Q138 -18 151 -14M191 -18Q203 9 235 -9M112 28L143 12M257 4L282 11"/>
  <g fill="${lip}"><circle cx="218" cy="-58" r="4"/><circle cx="233" cy="-44" r="3"/><circle cx="194" cy="-70" r="2"/></g>
  </g>`).join('')}</g></g>`;
}
module.exports = {
 back: wave(468,'#166490','#84e6fe',6,.65)+wave(505,'#0b406c','#39adce',4,.88),
 front: wave(567,'#087ab2','#cbffff',3.7,1.15)+wave(612,'#064574','#61deff',4.6,.92)+wave(640,'#042647','#218bc4',6,.67)
};
