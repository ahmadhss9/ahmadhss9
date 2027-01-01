module.exports=`<g stroke="#092137" stroke-width="9" paint-order="stroke" text-anchor="middle">
<text x="652" y="72" fill="url(#brass)" font-family="Georgia,serif" font-size="60" font-weight="bold" letter-spacing="3">Ahmad Hassan</text>
${['Software Engineer','AI Engineer'].map((role,i)=>`<text x="600" y="110" fill="#baf5ff" font-family="monospace" font-size="26" letter-spacing="4" opacity="${1-i}">${role}<animate attributeName="opacity" values="${i?'0;0;1;1;0':'1;1;0;0;1'}" keyTimes="0;.44;.5;.94;1" dur="7s" repeatCount="indefinite"/></text>`).join('')}
</g>
<g transform="translate(339 52) scale(.48)">
<g><animateTransform attributeName="transform" type="rotate" values="-23;32;-23" dur="7s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".42 0 .58 1;.42 0 .58 1"/>
${Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45})"><path fill="#a55529" stroke="#31182a" stroke-width="3" d="M-4 0L-6 -46L-4 -58Q-11 -78 0 -78Q11 -78 4 -58L6 -46L4 0Z"/><path stroke="#f5b448" stroke-width="3" d="M-6 -59H6M0 -42V-12"/></g>`).join('')}
<circle r="48" stroke="#311625" stroke-width="18" fill="none"/>
<circle r="48" stroke="#bc6b2f" stroke-width="11" fill="none"/>
<circle r="52" stroke="#ffd888" stroke-width="3" fill="none"/>
<circle r="17" fill="#582125" stroke="url(#brass)" stroke-width="6"/><circle r="8" fill="url(#brass)"/>
</g></g>`;
