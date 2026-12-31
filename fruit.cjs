// Keep the graph's original eat and respawn timing for each active cell.
const fruits = {
  '#24ad90': ['berry', ['#ff487d','#ed1754','#ad1049'], [
    '....g.....','..gggggg..','.bbggggbb.','baawaaaaab','bayaayaabb',
    '.aaayaaab.', '.byaaaybb.','..baaybb..','...babb...','....cc....']],
  '#9d56ff': ['cherry', ['#ff355b','#cd154b','#850f47'], [
    '.....gggg.', '....ggg...', '...g..g...', '..g....g..', '.aaa...g..',
    'awaaa.aaa.', 'aaabbawaaa','cbbbcaaabb','.ccc.cbbbc','......ccc.']],
  '#ff42c8': ['mango', ['#ffd542','#ff9416','#df561c'], [
    '..ggggs...', '...gg.s...', '....aaaa..', '...awaaab.', '...awaaab.',
    '...aaaabb.', '..aaaabbb.', '.aaabbbc..', '.abbbcc...', '..ccc.....']],
  '#54faff': ['pineapple', ['#ffe945','#ffae16','#ce6c0c'], [
    '..g.gg.g..','..gggggg..','...gggg...','...baab...','..abyaba..',
    '..yabyab..','..abyaba..','..baybac..','..cbabac..','...cbbc...']]
};
function fruitGrid(svg) {
  let defs = '<defs>';
  for (const [id,[a,b,c],rows] of Object.values(fruits)) {
    const colors = {a,b,c,g:'#52cb48',s:'#ae6f34',w:'#fffce5',y:'#fff185'};
    defs += `<g id="fruit-${id}" shape-rendering="crispEdges">`;
    for (const [key,fill] of Object.entries(colors)) {
      let d='';
      rows.forEach((row,y)=>[...row].forEach((v,x)=>{
        if (v===key) d+='M'+2*x+' '+2*y+'h2v2h-2Z';
      }));
      if (d) defs+=`<path fill="${fill}" d="${d}"/>`;
    }
    defs+='</g>';
  }
  return svg.replace(/<svg[^>]*>/, root=>root+defs+'</defs>')
    .replace(/(<rect id="c-[^"]+" x="(\d+)" y="(\d+)"[^>]*>)(<animate [^>]*\/>)<\/rect>/g,
      (original,rect,x,y,animation)=>{
        const values=animation.match(/values="([^"]+)"/)?.[1].split(';') || [];
        const color=values.find(v=>fruits[v]);
        if (!color) return original;
        const timing=animation.replace('attributeName="fill"','attributeName="opacity"')
          .replace(/values="[^"]+"/,'values="'+values.map(v=>v===color?1:0).join(';')+'"');
        return rect+'</rect><use href="#fruit-'+fruits[color][0]+'" x="'+x+'" y="'+y+'">'+timing+'</use>';
      });
}
module.exports = fruitGrid;

function addLegend(svg, total) {
  if (!/^\d+$/.test(total)) throw Error('Missing GitHub contribution total');
  const count = Number(total).toLocaleString('en-US');
  const icons = Object.values(fruits).map(([id], i) =>
    `<use href="#fruit-${id}" x="${952 + i * 33}" y="13"/>`).join('');
  // Keep the original graph viewport so its percentage-based animation is unchanged.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1166" height="234" viewBox="0 0 1166 234">
  ${svg}
  <g transform="translate(0 184)" font-family="monospace" font-size="19" fill="#c4c5ee">
    <rect width="1166" height="50" fill="#000"/>
    <text x="12" y="30"><tspan fill="#54faff" font-weight="bold">${count}</tspan> contributions in the last year</text>
    <text x="872" y="30">Less</text>
    <rect x="919" y="13" width="20" height="20" rx="5" fill="#191f3c"/>
    ${icons}
    <text x="1088" y="30">More</text>
  </g>
</svg>`;
}
module.exports.addLegend = addLegend;
