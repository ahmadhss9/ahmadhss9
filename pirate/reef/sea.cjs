const {xy,route}=require('./route.cjs');
const {duration}=require('./snake.cjs');
const colors=['#4085ab','#75fbba','#ffe26a','#ff9976','#ff64cd'];
module.exports=(points,months)=>`<defs>
<linearGradient id="depths" x2="0" y2="1"><stop stop-color="#031c38"/><stop offset=".45" stop-color="#043b5a"/><stop offset="1" stop-color="#010f24"/></linearGradient>
<radialGradient id="pearl" cx=".3" cy=".2" r=".86"><stop stop-color="white"/><stop offset=".62" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#00326e" stop-opacity=".35"/></radialGradient>
</defs>
<rect width="1166" height="219" fill="url(#depths)"/>
<g fill="#52ddff" opacity=".055"><path d="M130 0L20 211H130L181 0M225 0L141 211H205L247 0M772 0L641 217H837L810 0M877 0L837 210H941L899 0"/></g>
${months}
${route.map((cell,i)=>{
 const [x,y]=xy(cell),level=points.get(cell);
 const block=`<rect x="${x-10}" y="${y-10}" width="20" height="20" rx="5" fill="#103658" stroke="#1b4964" stroke-width=".6"/>`;
 if(!level)return block;
 const r=3+level*.75;
 return block+`<g transform="translate(${x} ${y})"><rect x="-10" y="-10" width="20" height="20" rx="5" fill="${colors[level]}" opacity=".5"/><circle r="${r}" fill="${colors[level]}"/><circle r="${r}" fill="url(#pearl)"/>
 <animate attributeName="opacity" calcMode="discrete" dur="${duration}" values="1;0;0" keyTimes="0;${((i+2)/372).toFixed(5)};1" repeatCount="indefinite"/></g>`;
}).join('')}
<path transform="translate(0 15)" fill="#031120" d="M0 197Q104 214 219 195T480 203T741 194T929 198T1166 194V219H0Z"/>
${[38,112,438,500,1014,1109].map(x=>`<path d="M${x} 228q-24 -14 -15 -30q0 10 12 16q-9 -20 5 -25q-7 20 2 26q3 -13 15 -14q-13 10 -10 27" fill="#106266"/>`).join('')}
${Array.from({length:15},(_,i)=>`<circle cx="${i*79+26}" cy="220" r="${i%3+2}" stroke="#91f4ff" opacity=".3" fill="none"><animate attributeName="cy" values="220;-5" dur="${8+i%6}s" begin="-${i%9}s" repeatCount="indefinite"/></circle>`).join('')}`;
