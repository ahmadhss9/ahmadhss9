module.exports=`<defs><linearGradient id="oak" x2="0" y2="1"><stop stop-color="#a35a32"/><stop offset=".52" stop-color="#452027"/><stop offset="1" stop-color="#140f20"/></linearGradient></defs><path d="M-175 -30Q-185 -61 -195 -124H-88L-73 -86H69L85 -63H163L222 -99Q187 -23 113 4Q-63 24 -115 4Z" fill="url(#oak)" stroke="#110f21" stroke-width="6"/>
${[0,1,2,3].map(i=>{
 const x=-186+i*6,y=-117+i*24,n=[4,4,14,13][i];
 return `<g transform="translate(${x} ${y})">
 <path d="M0 0h${23*n+10}v22H5Z" fill="${i%2?'#733822':'#984d2a'}"/>
 <path stroke="#f7bc5e" stroke-width="3" d="M0 0h${23*n+10}"/>
 ${Array.from({length:n},(_,j)=>`<rect x="${9+j*23}" y="6" width="14" height="11" fill="${i<2?'#ffd567':'#100f20'}" stroke="#2e1921" stroke-width="3"/>`).join('')}
 <path stroke="#381b20" stroke-opacity=".65" d="M5 4h${n*23}M7 20h${n*23}"/>
</g>`}).join('')}
<path d="M-190 -124H-89L-74 -86H76L89 -65H159L261 -120M-164 -26Q67 3 188 -57" stroke="#f5ae47" stroke-width="6" fill="none"/>
<path d="M136 -54l34 -3 -21 21 -16 1Z" fill="#ffb437"/>
<path d="M-192 -123v-20h101v20M-77 -85v-13H65v13" fill="none" stroke="#6a391e" stroke-width="5"/>
${[-184,-160,-136,-112].map(x=>`<path d="M${x} -142v20" stroke="#ffca62" stroke-width="4"/>`).join('')}
<path d="M-173 -18Q-21 25 133 -14" stroke="#b35d25" stroke-width="5" fill="none"/>`;
