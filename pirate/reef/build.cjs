const fs=require('node:fs');
const calendar=fs.readFileSync('dist/pacman-contribution-graph-dark.svg','utf8');
const points=require('./points.cjs')(calendar);
const months=Array.from(calendar.matchAll(/<text x="(\d+)" y="10"[^>]*>([A-Za-z]{3})<\/text>/g),
  ([,x,name])=>`<text x="${x}" y="21" text-anchor="middle" font-family="monospace" font-size="12" fill="#b8edff">${name}</text>`).join('');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1166" height="219" viewBox="0 0 1166 219">
<title>Electric eel swimming through ${points.size} active contribution days</title>
${require('./sea.cjs')(points,months)}
${require('./maze.cjs').markup}
${require('./eel.cjs').body(points).svg}
</svg>`;
fs.writeFileSync('dist/electric-eel.svg',svg);
