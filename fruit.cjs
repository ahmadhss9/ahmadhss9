// Keep the graph's original eat and respawn timing for each active cell.
const fruits = {
  '#24ad90': ['apple', ['#c1f68a','#78c657','#428543'], [
    '......ggg.', '....s.gg..', '..bbbabb..', '.bwaaaaab.',
    '.bwaaaaab.', '.baaaaaab.', '.cbaaaabb.', '..cbaabb..', '..ccbbbc..', '...cc.cc..']],
  '#9d56ff': ['cherry', ['#ff355b','#cd154b','#850f47'], [
    '.....gggg.', '....ggg...', '...g..g...', '..g....g..', '.aaa...g..',
    'awaaa.aaa.', 'aaabbawaaa','cbbbcaaabb','.ccc.cbbbc','......ccc.']],
  '#ff42c8': ['mango', ['#ffd542','#ff9416','#df561c'], [
    '..ggggs...', '...gg.s...', '....aaaa..', '...awaaab.', '...awaaab.',
    '...aaaabb.', '..aaaabbb.', '.aaabbbc..', '.abbbcc...', '..ccc.....']],
  '#54faff': ['berry', ['#ff487d','#ed1754','#ad1049'], [
    '....g.....','..gggggg..','.bbggggbb.','baawaaaaab','bayaayaabb',
    '.aaayaaab.', '.byaaaybb.','..baaybb..','...babb...','....cc....']]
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
