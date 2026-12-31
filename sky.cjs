function cosmos() {
  const drift = (dx,dy,duration) => `<animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};0 0" keyTimes="0;.5;1" calcMode="spline" keySplines=".42 0 .58 1;.42 0 .58 1" dur="${duration}s" repeatCount="indefinite"/>`;
  let scene = '<defs>';
  for (const [id,color] of Object.entries({violet:'#8640ff',rose:'#f054cb',blue:'#2584ff',aqua:'#36eceb'})) {
    scene += `<radialGradient id="mist-${id}"><stop stop-color="${color}" stop-opacity=".14"/><stop offset=".46" stop-color="${color}" stop-opacity=".055"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;
  }
  scene += `<radialGradient id="nightfall" cx=".22" cy=".19" r=".82">
    <stop stop-color="#fff" stop-opacity=".32"/><stop offset=".32" stop-color="#254e92" stop-opacity="0"/>
    <stop offset=".82" stop-color="#130d48" stop-opacity=".84"/><stop offset=".96" stop-color="#100c32" stop-opacity=".96"/><stop offset="1" stop-color="#887aff" stop-opacity=".75"/>
  </radialGradient>
  <clipPath id="globe"><circle r="30"/></clipPath></defs>`;
  // Layer translucent gradients instead of animating turbulence filters.
  for (const [cx,cy,angle,colors,dx,dy,duration] of [
    [115,120,-31,['violet','blue','aqua'],55,-23,31],
    [710,73,28,['blue','violet','rose'],-60,32,39],
    [415,285,-16,['rose','violet','blue'],73,-24,47]
  ]) {
    scene += `<g>${drift(dx,dy,duration)}<g transform="translate(${cx} ${cy}) rotate(${angle})">`;
    for(let i=0;i<15;i++) {
      const t=i-7, y=Math.round(20*Math.sin(t*.79)+9*Math.sin(i*4));
      scene+=`<ellipse cx="${t*27}" cy="${y}" rx="${74+(i*37)%69}" ry="${28+(i*23)%56}" fill="url(#mist-${colors[Math.floor(i/5)]})"/>`;
    }
    scene+='</g></g>';
  }
  for(const [cx,cy,size,dx,dy,duration,ring,body,stripe] of [
    [96,60,1.06,47,26,29,true,'#aa81f8','#ffd2bf'],
    [739,69,.77,-48,-25,37,false,'#198bc8','#77fff0'],
    [603,144,.32,64,25,24,false,'#e37195','#ffc476'],
    [208,266,.87,-68,40,43,false,'#2fb6c3','#83dfff'],
    [723,300,.72,-77,-43,33,true,'#975cdc','#fac1ff']
  ]) {
    scene+=`<g>${drift(dx,dy,duration)}<g transform="translate(${cx} ${cy}) scale(${size}) rotate(-23)">
      <circle r="59" fill="url(#mist-violet)"/>
      ${ring?'<ellipse rx="50" ry="10" fill="none" stroke="#ad91f9" stroke-width="6"/>':''}
      <circle r="30" fill="${body}"/>
      <g clip-path="url(#globe)" stroke="${stripe}" fill="none" opacity=".58">
        <path d="M-33 -22Q0 -10 33 -22M-34 -4Q0 7 34 -4M-30 15Q0 25 30 15" stroke-width="4"/>
        <path d="M-34 -13Q0 -2 34 -13M-34 4Q0 15 34 4"/>
      </g>
      <circle r="30" fill="url(#nightfall)" stroke="${stripe}" stroke-width=".7"/>
      ${ring?'<path d="M-50 0a50 10 0 0 0 100 0" fill="none" stroke="#dfbeff" stroke-width="6"/><path d="M-56 0a56 14 0 0 0 112 0" fill="none" stroke="#aa8bfa" stroke-width="1.6"/>':''}
    </g></g>`;
  }
  return scene.replace(/ +\n/g, "\n");
}
const fs = require('node:fs');
// Each SVG shows a crop of the same 840-wide sky.
function sky(x, y, scale = 1) {
  let seed = 4981;
  const random = n => (seed = seed * 16807 % 2147483647) % n;
  let layer = `<rect width="100%" height="100%" fill="#000"/><g id="sky" pointer-events="none" transform="scale(${scale}) translate(${-x} ${-y})">
  <defs>
    <g id="meteor"><path d="M-1 0L9 -24L1 0Z" fill="#53baff" opacity=".68"/><path d="M0 -5L1 -1L4 0L1 1L0 5L-1 1L-4 0L-1 -1Z" fill="#91dfff"/></g>
    <g id="rock"><path d="M-8 -2L-4 -8L4 -7L9 -2L6 5L1 8L-7 5Z" fill="#584979" stroke="#bba6ef"/><path d="M-8 -2L-4 -8L4 -7L-4 1ZM0 5L6 0L6 5L1 8Z" fill="#958ac5"/><circle cx="2" cy="-2" r="2.6" fill="#332e56"/></g>
  </defs>
`;
  layer += cosmos();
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
      .replace(/<rect width="100%" height="100%"[^>]*\/>/, rect=>rect+sky(0,210,1166/840));
    if (!svg.includes('id="sky"')) throw Error('Missing graph background');
    const fruitGrid = require('./fruit.cjs');
    fs.writeFileSync(file, fruitGrid.addLegend(fruitGrid(svg), process.env.CONTRIBUTIONS));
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
