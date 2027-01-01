// Run node pirate/09-build.cjs to regenerate the standalone README illustration.
const fs=require('node:fs');
const waves=require('./07-storm.cjs');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="680" viewBox="0 0 1200 680">
<title>Ahmad Hassan | Software Engineer and AI Engineer</title>
${require('./01-sky.cjs')}
${require('./lightning.cjs')}
${require('./02-island.cjs')}
${require('./03-colours.cjs')}
${require('./04-helm.cjs')}
${waves.back}
<g transform="translate(345 0)">
<animateTransform attributeName="transform" type="translate" values="243 0;957 0;957 0;243 0;243 0" keyTimes="0;.45;.5;.95;1" calcMode="spline" keySplines=".32 0 .68 1;0 0 1 1;.32 0 .68 1;0 0 1 1" dur="44s" repeatCount="indefinite"/>
<g transform="translate(0 530)"><animateTransform attributeName="transform" type="translate" values="0 519;0 548;0 519" dur="3.7s" calcMode="spline" keyTimes="0;.5;1" keySplines=".42 0 .58 1;.42 0 .58 1" repeatCount="indefinite"/>
<g transform="scale(.86 .735)">
<g><animateTransform attributeName="transform" type="rotate" values="-9;8;-9" dur="4.6s" calcMode="spline" keyTimes="0;.5;1" keySplines=".42 0 .58 1;.42 0 .58 1" repeatCount="indefinite"/>
<g>
<animateTransform attributeName="transform" type="scale" values="1 1;1 1;0 1;-1 1;-1 1;0 1;1 1" keyTimes="0;.45;.475;.5;.95;.975;1" dur="44s" repeatCount="indefinite"/>
${require('./06-rig.cjs')}
${require('./05-hull.cjs')}
</g>
${require('./bow.cjs')}
</g></g></g></g>
${waves.front}
${require('./08-shoal.cjs')}
</svg>\n`;
fs.writeFileSync(require('node:path').join(__dirname,'../images/voyage.svg'),svg);
