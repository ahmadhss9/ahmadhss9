// Run node pirate/09-build.cjs to regenerate the standalone README illustration.
const fs=require('node:fs');
const waves=require('./07-storm.cjs');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="378" viewBox="0 0 1200 378">
<title>Ahmad Hassan | Software Engineer and AI Engineer</title>
<g transform="scale(1 .556)">
${require('./01-sky.cjs')}
${require('./lightning.cjs')}
</g>
<g transform="translate(330 -75) scale(.725)">${require('./02-island.cjs')}</g>
${require('./03-colours.cjs')}
${require('./04-helm.cjs')}
<g transform="scale(1 .556)">${waves.back}</g>
<g transform="translate(345 0)">
<animateTransform attributeName="transform" type="translate" from="-155 0" to="1355 0" dur="26s" repeatCount="indefinite"/>
<g transform="translate(0 295)"><animateTransform attributeName="transform" type="translate" values="0 288;0 304;0 288" dur="3.7s" calcMode="spline" keyTimes="0;.5;1" keySplines=".42 0 .58 1;.42 0 .58 1" repeatCount="indefinite"/>
<g transform="scale(.5 .48)">
<g><animateTransform attributeName="transform" type="rotate" values="-9;8;-9" dur="4.6s" calcMode="spline" keyTimes="0;.5;1" keySplines=".42 0 .58 1;.42 0 .58 1" repeatCount="indefinite"/>
${require('./06-rig.cjs')}
${require('./05-hull.cjs')}
</g></g></g></g>
<g transform="scale(1 .556)">${waves.front}</g>
<g transform="translate(0 -294)">${require('./08-shoal.cjs')}</g>
</svg>\n`;
fs.writeFileSync(require('node:path').join(__dirname,'../images/voyage.svg'),svg);
