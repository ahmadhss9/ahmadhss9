function mast(x,top,width,end) {
 const h=(end-top-12)/2;
 return `<path d="M${x} ${top-20}V${end+10}" stroke="#35202b" stroke-width="8"/>
 ${[0,1].map(i=>`<g transform="translate(${x} ${top+i*h}) scale(${width*(i?.005:.004)} ${h/100})">
 <path d="M-117 0H117" stroke="#4d2930" stroke-width="6"/>
 <path d="M-97 0H97Q144 54 99 98Q14 73 -99 98Q-67 50 -97 0Z" stroke="#50272a" fill="url(#canvas)" stroke-width="2">
 <animate attributeName="d" values="M-97 0H97Q144 54 99 98Q14 73 -99 98Q-67 50 -97 0Z;M-97 0H97Q127 54 99 98Q14 91 -99 98Q-84 50 -97 0Z;M-97 0H97Q144 54 99 98Q14 73 -99 98Q-67 50 -97 0Z" dur="2.6s" repeatCount="indefinite"/></path>
 <path d="M-72 0Q-48 50 -69 87M35 0Q58 40 45 85M75 0Q105 48 86 90" fill="none" stroke="#926044" stroke-width="2" opacity=".52"/>
 <path fill="none" stroke="#633c28" stroke-opacity=".28" stroke-width="2" d="M-47 1Q-24 40 -43 87M-20 1Q0 38 -16 87M54 1Q80 40 62 90"/>
 <path fill="#9e3024" d="M-10 8H14V31H37V52H14V77H-10V52H-31V31H-10Z"/>
 </g>`).join('')}`;
}
module.exports=`<defs><linearGradient id="canvas" x2="0.25" y2="1"><stop stop-color="#ac7240"/><stop offset=".3" stop-color="#ffe1a2"/><stop offset=".63" stop-color="#fff3c9"/><stop offset="1" stop-color="#c0864c"/></linearGradient></defs>
<g fill="none" stroke="#241724" stroke-width="2">
<path d="M-194 -106L-132 -252L-24 -305L118 -233L258 -118L170 -66L118 -233L24 -85L-24 -305L-123 -86L-132 -252L-67 -84"/>
<path d="M-24 -310Q-50 -214 -133 -247M-24 -310Q45 -192 118 -233"/>
</g>
<path d="M128 -216Q190 -136 235 -118L150 -107Z" fill="url(#canvas)"/>
${mast(-132,-230,90,-135)}${mast(111,-213,97,-79)}${mast(-20,-263,139,-81)}
<path fill="none" stroke="#291624" stroke-width="1.8" d="M-187 -123L-132 -227L-155 -125M-178 -143L-151 -143M-171 -158H-149M-162 -174H-146M-153 -190H-143M-110 -88L-20 -258L-79 -87M-99 -110H-70M-90 -128H-64M-79 -148H-57M-68 -168H-51M-58 -187H-44M110 -206L154 -63M110 -206L182 -76M146 -93H171M140 -111H161M135 -128H151M128 -148H142"/>
<path d="M-20 -265V-311" stroke="#3f2427" stroke-width="6"/>
<use href="#flag" transform="translate(-20 -310) scale(.72 .52)"/>
<path fill="#bc2e29" d="M-132 -251l-92 -13 30 20 -22 9 84 4ZM111 -232L38 -246L61 -227L40 -220H111Z"/>`;
