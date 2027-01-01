let seed=175;
const random=n=>(seed=seed*16807%2147483647)%n;

function wave(id,y,top,base,foam,duration,scale) {
  let crests='', spray='', surface='M0 0';
  const spans=[183,274,137,243,208,155];
  let left=0;
  for (const width of spans) {
    const h=32+random(53), stretch=width/200;
    const point=(x,y)=>[left+x*stretch,y*h/60].map(n=>n.toFixed(2)).join(' ');
    surface+='C'+point(50,1)+' '+point(86,-72)+' '+point(143,-60)+'Q'+point(164,-57)+' '+point(171,-36)+'Q'+point(141,-51)+' '+point(139,-27)+'Q'+point(142,-2)+' '+point(200,0);
    crests+=`<g transform="translate(${left} 0) scale(${stretch} ${h/60})">
      <path fill="${foam}" opacity=".32" d="M19 16Q87 -16 111 -40Q85 -5 19 16M126 -27Q154 12 193 8Q132 13 126 -27"/>
      <path fill="${foam}" d="M0 0C54 0 83 -65 128 -60Q138 -68 145 -59Q160 -61 164 -47L174 -37Q163 -44 154 -39L149 -46L141 -38L139 -48L128 -45L133 -53L115 -44L116 -50Q88 -34 81 -25L86 -34Q43 7 0 0"/>
      <path fill="none" stroke="${foam}" opacity=".69" stroke-width="2" d="M63 -4Q96 -23 103 -34M116 -19Q108 -9 91 -3M139 -28Q149 -10 162 -11L170 -6L178 -8L198 0"/>
    </g>`;
    if (id==='surf'||id==='breaker') {
      const delay=random(32)/10;
      spray+=`<g transform="translate(${left+width*.73} ${-h})"><g>
      <animateTransform attributeName="transform" type="translate" values="-10 8;9 -18;40 18" dur="1.8s" begin="-${delay}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;.95;0" dur="1.8s" begin="-${delay}s" repeatCount="indefinite"/>
      ${Array.from({length:14},()=>`<ellipse cx="${random(65)-38}" cy="${random(30)-12}" rx="${1+random(3)}" ry="${1+random(4)}" fill="#dcffff"/>`).join('')}
      </g></g>`;
    }
    left+=width;
  }
  return `<defs><linearGradient id="${id}water" gradientUnits="userSpaceOnUse" x1="0" y1="-77" x2="0" y2="27">
  <stop stop-color="${top}"/><stop offset="1" stop-color="${base}"/></linearGradient>
  <g id="${id}"><path d="${surface}V300H0Z" fill="url(#${id}water)"/>${crests}${spray}</g></defs>
  <g transform="translate(0 ${y}) scale(1 ${scale})"><g>
    <animateTransform attributeName="transform" type="translate" from="-1200 0" to="0 0" dur="${duration}s" repeatCount="indefinite"/>
    <use href="#${id}"/><use href="#${id}" x="1200"/>
  </g></g>`;
}
module.exports={
 back:wave('ridge',475,'#50caf0','#0b4269','#91edff',19,.52)+wave('swell',514,'#26bde3','#072e56','#7ce8fa',15,.85),
 front:wave('breaker',564,'#3bd9ff','#054283','#f0ffff',11,1.14)+wave('surf',606,'#159fe5','#042d5c','#a6faff',8,.95)+wave('deep',643,'#08558c','#031c38','#4bbde2',13,.59)
};
