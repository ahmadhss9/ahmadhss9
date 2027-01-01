const assert=require('node:assert/strict');
const {route,xy}=require('./route.cjs');
const {walls}=require('./maze.cjs');
const {body}=require('./snake.cjs');
assert.equal(route.length,371);
assert.equal(new Set(route).size,371);
for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i], [x,y]=xy(a),[u,v]=xy(b);
  assert.equal(Math.abs(x-u)+Math.abs(y-v),22);
  assert(!walls.some(w=>w.cell===Math.min(a,b)&&w.next===Math.max(a,b)));
}
for(const sample of [[],route,route.filter(c=>c%3===0),[route[0],route.at(-1)]]){
  const points=new Set(sample);
  const {sizes,offsets}=body(points);
  for(let i=0;i<route.length;i++){
    assert.equal(parseInt(sizes[i+2])-offsets[i+2],(i+2)*22);
  }
  assert.equal(parseInt(sizes.at(-1)),22+11*points.size);
}
console.log('All 371 days reachable, '+walls.length+' walls cleared, growth checked.');
