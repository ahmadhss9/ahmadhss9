const {route,path}=require('./route.cjs');
const duration='68s';
// Dash start is the tail. Move it less on each pickup, growing by half a cell.
function body(points){
  let length=22;
  const sizes=['22 10000','22 10000'],offsets=[22,0];
  for(const [i,cell] of route.entries()){
    if(points.has(cell)) length+=11;
    sizes.push(length+' 10000');
    offsets.push(length-(i+2)*22);
  }
  // Nested strokes shorten towards the tail while keeping the same head position.
  const skin = (trim, width, color) => {
    const lengths=sizes.map(value=>Math.max(0,parseInt(value)-trim));
    const starts=lengths.map((len,i)=>len-(i-1)*22);
    return `<path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="0 10000">
      <animate attributeName="stroke-dasharray" values="${lengths.map(n=>n+' 10000').join(';')}" dur="${duration}" repeatCount="indefinite"/>
      <animate attributeName="stroke-dashoffset" values="${starts.join(';')}" dur="${duration}" repeatCount="indefinite"/>
    </path>`;
  };
  const svg=`<defs><linearGradient id="skin" x2="0" y2="1">
    <stop stop-color="#84fff5"/><stop offset=".25" stop-color="#087c8c"/>
    <stop offset=".6" stop-color="#052c48"/><stop offset=".82" stop-color="#278486"/><stop offset="1" stop-color="#fff9ba"/>
    </linearGradient></defs>
    ${skin(0,3,'#67e7ee')}${skin(10,6,'#22979e')}${skin(23,10,'#60dbd3')}
    ${skin(38,13,'#11858f')}${skin(42,9,'#063855')}${skin(46,2,'#43a9ae')}
    <g><animateMotion path="${path}" dur="${duration}" rotate="auto" repeatCount="indefinite"/>
      <path d="M-10 -5Q-23 -15 -25 -10L-14 -1M-10 4Q-20 13 -23 9L-14 1" fill="#38b9ba" stroke="#86fff7"/>
      <path d="M-18 -5Q-7 -10 10 -7Q20 -5 18 2Q17 8 5 8L-18 6Z" fill="url(#skin)" stroke="#66e8ee" stroke-width="1"/>
      <path d="M-7 -6Q-2 0 -7 5M-11 -4Q-7 0 -11 4" stroke="#31adbc" fill="none"/>
      <path d="M-17 1l6 -1 -2 3 7 -2" stroke="#f2ff82" stroke-width="1.3" fill="none"/>
      <path d="M-4 -7L-12 -16L-6 -14L-10 -22M-3 6L-9 13L-5 13L-9 18" fill="none" stroke="#caffff" stroke-width="2">
        <animate attributeName="opacity" values="1;.15;.8;.25;1" dur=".8s" repeatCount="indefinite"/>
      </path>
      <circle cx="8" cy="-3" r="3" fill="#ffe578"/><circle cx="8" cy="-3" r="2" fill="#03152b"/><circle cx="9" cy="-4" r=".8" fill="white"/>
      <path d="M6 2Q13 5 18 1" stroke="#044564" stroke-width="1.6"/>
    </g>`;
  return {svg,sizes,offsets};
}
module.exports={body,duration};
