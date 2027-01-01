const palm = (x,y,s,angle) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">
<path fill="#422536" stroke="#102539" stroke-width="4" d="M-10 0Q-35 -85 0 -166L6 -166Q-15 -73 13 0Z"/>
<path d="M-14 -22l16 -4m-21 -16l17 -4m-19 -17l17 -3m-17 -16l14 -2m-12 -16l13 -1m-9 -17l11 -1" stroke="#ae6647" stroke-width="4"/>
<g transform="translate(3 -162)">
<animateTransform attributeName="transform" type="skewX" additive="sum" values="-5;6;-5" dur="3.7s" repeatCount="indefinite"/>
${[-55,-22,18,55,99,143,178,205].map((a,i)=>`<path transform="rotate(${a}) scale(${i%2?.89:1})" fill="${['#06504e','#12866c','#1da682'][i%3]}" stroke="#073643" stroke-width="2" d="M0 0Q50 -50 99 28L75 12L67 1L68 11L51 5L41 -8L44 5L29 2L22 -7L23 2Z"/>`).join('')}
<g fill="#a2592e" stroke="#45273a" stroke-width="3"><circle cx="-8" cy="7" r="9"/><circle cx="10" cy="6" r="9"/><circle cy="16" r="8"/></g>
</g></g>`;
module.exports=`<path fill="#143b4f" d="M812 442L948 367L1011 387L1072 329L1144 345L1200 302V454Z"/>
${palm(995,412,.86,-22)}${palm(1040,405,1.18,13)}${palm(1132,407,.72,7)}
<path fill="#07534e" d="M890 427Q897 381 941 404Q972 373 995 398Q1017 352 1078 399Q1110 364 1161 384L1200 356V445Z"/>
<path fill="#d79251" d="M815 446Q941 405 985 413T1200 398V458Z"/>
<path fill="#ffdb88" d="M835 443Q940 411 998 416T1200 402V412Q1117 435 1026 427T835 443"/>`;
