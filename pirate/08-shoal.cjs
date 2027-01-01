module.exports=`<defs>
<g id="fish">
 <path d="M-13 0L-27 -10V10Z" fill="currentColor"><animate attributeName="d" values="M-13 0L-27 -10V10Z;M-13 0L-21 -6V6Z;M-13 0L-27 -10V10Z" dur=".45s" repeatCount="indefinite"/></path>
 <path d="M-17 0Q0 -19 19 0Q0 18 -17 0Z" fill="currentColor"/>
 <path d="M-5 -6L-12 -15L5 -8M0 3L-8 13L8 7" fill="#2398b4"/>
 <circle cx="10" cy="-2" r="2.5" fill="#08233b"/>
</g></defs>
${[0,1,2].map(i=>`<g transform="translate(${i===1?1200:0} ${[631,655,606][i]}) scale(${i===1?-1:1} 1)">
<g transform="translate(${[240,440,510][i]} 0)" color="${['#57d9e5','#ffbe5c','#a7e9ff'][i]}"><animateTransform attributeName="transform" type="translate" from="-60 0" to="1410 0" dur="${12+3*i}s" begin="-${[3,6,14][i]}s" repeatCount="indefinite"/>
<g><animateTransform attributeName="transform" type="translate" values="0 -12;0 9;0 -12" dur="${2.2+i*.35}s" repeatCount="indefinite"/>
<use href="#fish"/><use href="#fish" transform="translate(-49 -16) scale(.7)"/><use href="#fish" transform="translate(-77 7) scale(.57)"/>
</g></g></g>`).join('')}`;
