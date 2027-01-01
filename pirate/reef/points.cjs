// Follow the same 53 weeks and four intensity levels as the upper calendar.
module.exports = function points(svg) {
  const levels = ['berry','cherry','mango','pineapple'];
  const cells = new Map();
  for (const [,fruit,x,y] of svg.matchAll(/<use href="#fruit-(\w+)" x="(\d+)" y="(\d+)">/g)) {
    const col = x/22, row = (y-15)/22;
    if (!Number.isInteger(col) || !Number.isInteger(row) || col>=53 || row<0 || row>=7 || !levels.includes(fruit))
      throw Error('Unexpected contribution grid');
    cells.set(row*53+col, levels.indexOf(fruit)+1);
  }
  if (!svg.includes('id="c-52-6"')) throw Error('Calendar width changed');
  return cells;
};
