const fs = require('node:fs');
// Each SVG shows a crop of the same 840-wide sky.
function sky(x, y, scale = 1) {
  let seed = 4981;
  const random = n => (seed = seed * 16807 % 2147483647) % n;
  let layer = `<g id="sky" pointer-events="none" transform="scale(${scale}) translate(${-x} ${-y})">
  <defs>
    <g id="meteor"><path d="M-1 0L9 -24L1 0Z" fill="#53baff" opacity=".68"/><path d="M0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1Z" fill="#91dfff"/></g>
    <g id="rock"><path d="M-8 -2L-4 -8L4 -7L9 -2L6 5L1 8L-7 5Z" fill="#584979" stroke="#bba6ef"/><path d="M-8 -2L-4 -8L4 -7L-4 1ZM0 5L6 0L6 5L1 8Z" fill="#958ac5"/><circle cx="2" cy="-2" r="2.6" fill="#332e56"/></g>
  </defs>
`;
  for (let i=0; i<70; i++) {
    layer += `<circle cx="${random(840)}" cy="${random(344)}" r="${.45+random(7)/10}" fill="#83abf9" opacity=".48"/>`;
  }
  for (let i=0; i<16; i++) {
    const rock=i>=11, start=20+random(820), end=start+(rock?random(161)-80:-140);
    const duration=(rock?8:4)+random(42)/10, delay=random(100)/100*duration;
    const art=rock?`<g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="${3+random(4)}s" repeatCount="indefinite"/><use href="#rock"/></g>`:'<use href="#meteor"/>';
    layer+=`<g opacity=".88"><animateTransform attributeName="transform" type="translate" from="${start} -25" to="${end} 389" dur="${duration}s" begin="-${delay.toFixed(2)}s" repeatCount="indefinite"/><g transform="scale(${.62+random(50)/100})">${art}</g></g>\n`;
  }
  return layer+'</g>';
}

if (process.argv[2] === 'graph') {
  for (const theme of ['', '-dark']) {
    const file='dist/pacman-contribution-graph'+theme+'.svg';
    const svg=fs.readFileSync(file,'utf8')
      .replace(/<rect width="100%" height="100%"[^>]*\/>/, rect=>rect+sky(0,210,1166/840))
      .replace(/fill="(#191f3c|#e3e5fa)"/gi,'fill="$1" fill-opacity=".68"');
    if (!svg.includes('id="sky"')) throw Error('Missing graph background');
    fs.writeFileSync(file,svg);
  }
} else {
  const read = name => fs.readFileSync('images/'+name+'.svg','utf8');
  const section=(name,x,y,w,h,art='')=>fs.writeFileSync('images/'+name+'.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">\n${sky(x,y)}\n${art}</svg>\n`);
  section('banner',0,0,840,112,read('profile')
    .replace(/<svg[^>]+>/,'<g transform="translate(228 6) scale(.5)">')
    .replace(/<g pointer-events="none">[\s\S]*?(?=<g transform="matrix)/,'')
    .replace('</svg>','</g>'));
  section('left',0,112,336,56);
  section('right',504,112,336,56);
  for(const [name,x,w,size] of [['avatar',336,50.4,32],['controller',386.4,67.2,36],['star',453.6,50.4,32]]) {
    section(name+'-sky',x,112,w,56,read(name).replace('<svg ',`<svg x="${(w-size)/2}" y="${(56-size)/2}" width="${size}" height="${size}" `));
  }
  section('horizon',0,168,840,42,read('divider').replace(/<svg[^>]+>|<\/svg>/g,''));
}
