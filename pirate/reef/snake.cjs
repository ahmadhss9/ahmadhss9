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
  const svg=`<path d="${path}" fill="none" stroke="#8be549" stroke-linejoin="round" stroke-linecap="round" stroke-width="13" stroke-dasharray="0 10000">
    <animate attributeName="stroke-dasharray" values="${sizes.join(';')}" dur="${duration}" repeatCount="indefinite"/>
    <animate attributeName="stroke-dashoffset" values="${offsets.join(';')}" dur="${duration}" repeatCount="indefinite"/>
  </path>
  <g><animateMotion path="${path}" dur="${duration}" rotate="auto" repeatCount="indefinite"/>
    <path d="M8 0H14L18 -3M14 0L18 3" fill="none" stroke="#ff5676" stroke-width="2"/>
    <rect x="-9" y="-9" width="20" height="18" rx="6" fill="#aff95c"/>
    <g fill="#102d26"><circle cx="5" cy="-4" r="2.3"/><circle cx="5" cy="4" r="2.3"/></g>
  </g>`;
  return {svg,sizes,offsets};
}
module.exports={body,duration};
