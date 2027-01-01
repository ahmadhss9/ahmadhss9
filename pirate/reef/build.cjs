const fs=require('node:fs');
const points=require('./points.cjs')(fs.readFileSync('dist/pacman-contribution-graph-dark.svg','utf8'));
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1166" height="219" viewBox="0 0 1166 219">
<title>Electric eel swimming through ${points.size} active contribution days</title>
${require('./sea.cjs')(points)}
${require('./maze.cjs').markup}
${require('./eel.cjs').body(points).svg}
</svg>`;
fs.writeFileSync('dist/electric-eel.svg',svg);
