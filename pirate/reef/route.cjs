// Odd-width chambers alternate entry corners. Every cell has a single visit.
const route=[];
let left=0, down=true;
for(const width of [5,9,3,7,5,11,3,7,3]){
  for(let i=0;i<7;i++){
    const row=down?i:6-i;
    for(let j=0;j<width;j++){
      const col=left+(i%2?width-1-j:j);
      route.push(row*53+col);
    }
  }
  left+=width;
  down=!down;
}
const xy=cell=>[11+22*(cell%53),41+22*Math.floor(cell/53)];
const path='M-33 41L-11 41L'+route.map(cell=>xy(cell).join(' ')).join('L');
module.exports={route,xy,path};
