module.exports = `<defs>
<linearGradient id="dusk" x2="0" y2="1">
 <stop stop-color="#05172f"/><stop offset=".48" stop-color="#145885"/><stop offset=".72" stop-color="#80def6"/><stop offset="1" stop-color="#0a4b72"/>
</linearGradient>
<radialGradient id="halo"><stop stop-color="#cdffff" stop-opacity=".72"/><stop offset="1" stop-color="#a7faff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="680" fill="url(#dusk)"/>
${Array.from({length:100},(_,i)=>`<circle cx="${(i*523)%1200}" cy="${(i*i*31+14)%325}" r="${.5+i%4*.36}" fill="#ccfaff" opacity=".66"/>`).join('')}
<g transform="translate(53 -5) scale(.67 1.2)"><circle cx="155" cy="176" r="164" fill="url(#halo)"/>
<circle cx="155" cy="176" r="76" fill="#ddfcff"/>
<path fill="#81c8e2" opacity=".25" d="M98 132q23 14 9 32t18 35q8 34 50 48a75 75 0 0 1-77-115"/>
</g><g fill="#498cb2" opacity=".7">
<animateTransform attributeName="transform" type="translate" values="-45 0;50 -7;-45 0" dur="34s" repeatCount="indefinite"/>
<path d="M-100 203Q0 143 70 193Q113 185 136 211L307 223H-100ZM817 201Q899 180 923 163Q953 133 988 151Q1098 33 1300 111V208Z"/>
<path d="M-150 154L271 164L-150 169M827 228L1260 215V239" opacity=".7"/>
</g>
<path fill="#144d70" d="M0 415L106 361L150 377L224 350L349 409L480 381L625 415L838 343L934 416H1200V465H0Z"/>
<path d="M0 431H1200V680H0Z" fill="#09527d"/>
<path d="M275 234q14 -3 22 8q5 -12 22 -15M344 256q8 -4 14 5q4 -10 14 -10M229 266q9 -3 15 6q6 -9 13 -9" fill="none" stroke="#092e49" stroke-width="4"/>`;
