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
  const stroke=`<path id="trail" d="${path}" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="0 10000">
    <animate attributeName="stroke-dasharray" values="${sizes.join(';')}" dur="${duration}" repeatCount="indefinite"/>
    <animate attributeName="stroke-dashoffset" values="${offsets.join(';')}" dur="${duration}" repeatCount="indefinite"/>
  </path>`;
  const svg=`<defs>${stroke}</defs>
    <use href="#trail" stroke="#012536" stroke-width="14"/>
    <use href="#trail" stroke="#17dcef" stroke-width="11"/>
    <use href="#trail" stroke="#155ea2" stroke-width="7"/>
    <use href="#trail" stroke="#b6ffff" stroke-width="2"/>
    <g><animateMotion path="${path}" dur="${duration}" rotate="auto" repeatCount="indefinite"/>
      <path d="M-12 -3Q-1 -15 10 -6Q17 1 10 7Q0 12 -12 3Z" fill="#47f7ff" stroke="#052748" stroke-width="2"/>
      <path d="M-13 -3L-6 0L-11 2L-3 4" stroke="#fff" stroke-width="2" fill="none"/>
      <path d="M-4 -7L-12 -16L-6 -14L-10 -22M-3 6L-9 13L-5 13L-9 18" fill="none" stroke="#caffff" stroke-width="2">
        <animate attributeName="opacity" values="1;.15;.8;.25;1" dur=".8s" repeatCount="indefinite"/>
      </path>
      <circle cx="5" cy="-3" r="3" fill="#052342"/><circle cx="6" cy="-4" r="1" fill="white"/>
      <path d="M6 3H13" stroke="#044564" stroke-width="1.6"/>
    </g>`;
  return {svg,sizes,offsets};
}
module.exports={body,duration};
