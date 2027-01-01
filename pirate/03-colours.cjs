module.exports=`<defs>
<linearGradient id="brass" x2="0" y2="1"><stop stop-color="#fff6c4"/><stop offset=".47" stop-color="#ffcd66"/><stop offset=".55" stop-color="#d58334"/><stop offset="1" stop-color="#ffd278"/></linearGradient>
<g id="bones" fill="#fff3d3">
 <path d="M-38 23L35 56M-35 56L38 23" stroke="#fff3d3" stroke-width="7"/>
 ${[-38,38].map(x=>[24,55].map(y=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')).join('')}
 <path d="M-15 33L-27 26Q-39 -13 0 -15Q39 -13 27 26L15 33V41H-15Z" stroke="#110e1c" stroke-width="3"/>
 <path d="M-30 4Q-23 -18 1 -16Q25 -16 30 4Z" fill="#e34339"/>
 <g fill="#111421"><circle cx="-12" cy="14" r="9"/><circle cx="13" cy="15" r="7"/><path d="M0 22L-5 29H5Z"/></g>
 <path stroke="#111421" stroke-width="4" d="M-28 4L-13 18L25 0M-7 35v7M0 35v7M7 35v7"/>
</g>
<g id="flag">
 <path fill="#090d1b" stroke="#3f5362" stroke-width="2" d="M0 0Q-54 -24 -102 -5T-209 -9L-194 16L-211 33L-191 39L-211 73Q-162 104 -103 82T0 93Z">
 <animate attributeName="d" dur="2s" repeatCount="indefinite" values="M0 0Q-54 -24 -102 -5T-209 -9L-194 16L-211 33L-191 39L-211 73Q-162 104 -103 82T0 93Z;M0 0Q-54 21 -102 3T-209 5L-194 30L-211 48L-191 55L-211 87Q-162 58 -103 90T0 93Z;M0 0Q-54 -24 -102 -5T-209 -9L-194 16L-211 33L-191 39L-211 73Q-162 104 -103 82T0 93Z"/>
 </path>
 <path fill="#242839" d="M-54 4L-35 78L-23 10Z M-173 12L-146 74L-161 9Z"/>
 <use href="#bones" transform="translate(-101 22)"/>
</g></defs>`;
