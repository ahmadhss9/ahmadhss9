// Place reef walls along unused edges, leaving all turns and doorways open.
const {route,xy}=require('./route.cjs');
const order=new Map(route.map((cell,i)=>[cell,i]));
const walls=[];
for(const cell of route) {
  for(const step of [1,53]) {
    const next=cell+step;
    if(next>=371 || (step===1 && next%53===0)) continue;
    if(Math.abs(order.get(cell)-order.get(next))===1) continue;
    if(step===53 && (cell*31%13)<6) continue;
    const [x,y]=xy(cell);
    walls.push({cell,next,d:step===1?`M${x+11} ${y-11}v22`:`M${x-11} ${y+11}h22`});
  }
}
const markup=`<g fill="none" stroke-linecap="round"><path id="reef" d="${walls.map(w=>w.d).join('')}" stroke="#054269" stroke-width="5"/><path d="${walls.map(w=>w.d).join('')}" stroke="#53b6c9" stroke-width="1.4"/></g>`;
module.exports={walls,markup};
