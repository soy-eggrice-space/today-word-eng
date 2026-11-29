(function () {
const HEART=(on,c)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 C4 14.5 2.5 10.5 4.2 7.4 C6 4.2 10 4.4 12 7.4 C14 4.4 18 4.2 19.8 7.4 C21.5 10.5 20 14.5 12 20.5 Z" fill="${on?(c||'#FF6F7D'):'rgba(255,255,255,.55)'}" stroke="#4A4138" stroke-width="2" stroke-linejoin="round"/>${on?'<path d="M7.2 8.6 Q8.4 7.2 9.8 8" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>':''}</svg>`;
const STAR=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 L14.7 8.6 L21 9.3 L16.3 13.6 L17.6 19.9 L12 16.7 L6.4 19.9 L7.7 13.6 L3 9.3 L9.3 8.6 Z" fill="#FFD84D" stroke="#4A4138" stroke-width="2" stroke-linejoin="round"/></svg>`;
const BOX=c=>`<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#4A4138" stroke-width="2.6" stroke-linejoin="round"><path d="M7 19 H41 V40 Q41 43 38 43 H10 Q7 43 7 40 Z" fill="${c||'#9CD3F5'}"/><path d="M5 13 H43 V20 H5 Z" fill="${c||'#9CD3F5'}"/><path d="M21 13 H27 V43 H21 Z" fill="#FFE27A"/></g><path d="M24 13 C18 3 10 6 14 11 C16 13 21 13 24 13 C27 13 32 13 34 11 C38 6 30 3 24 13 Z" fill="#FFB7C8" stroke="#4A4138" stroke-width="2.6" stroke-linejoin="round"/></svg>`;
const cloudPath=(x,y,s,c,o)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><path d="M20 60 Q0 60 4 44 Q8 30 26 34 Q30 12 56 14 Q78 14 84 32 Q104 26 112 42 Q122 60 100 62 Z"/></g>`;
const dots=(arr,c)=>arr.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const svgURL=(w,h,b)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${b}</svg>`)}")`;
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
const STARS=[...Array(60)].map(()=>[rnd()*1600,rnd()*900,1+rnd()*2.6]);
const hill=(c,y,a)=>`<path d="M0 ${y} ${[...Array(9)].map((_,i)=>`Q${i*200+100} ${y-a*(i%2?.6:1.2)} ${i*200+200} ${y}`).join(' ')} V900 H0 Z" fill="${c}"/>`;
const ZONES=[
 {n:'맑은 하늘',sky:'linear-gradient(#6CBEFF,#B5E2FF 55%,#E8F8FF)',sun:'sun',far:svgURL(1600,900,cloudPath(80,520,2.4,'#fff',.55)+cloudPath(700,600,3,'#fff',.5)+cloudPath(1200,500,2,'#fff',.55)+hill('#BFE8C4',880,60)),mid:svgURL(1600,900,cloudPath(200,240,1.5,'#fff',.95)+cloudPath(900,140,1.1,'#fff',.9)+cloudPath(1300,330,1.3,'#fff',.95)),near:svgURL(1600,900,cloudPath(-40,780,3.2,'#fff',1)+cloudPath(800,820,2.6,'#fff',1)),lane:'rgba(255,255,255,.6)',spr:[['bird',2.2,4],['balloon',6,10],['streak',.6,1.4]]},
 {n:'노을 하늘',sky:'linear-gradient(#FF8C9A,#FFAF7A 45%,#FFE2A3)',sun:'set',far:svgURL(1600,900,cloudPath(60,560,2.6,'#FFD2C2',.7)+cloudPath(720,620,3,'#FFC7B4',.6)+cloudPath(1240,520,2,'#FFD9C9',.7)+hill('#E9A48C',890,70)),mid:svgURL(1600,900,cloudPath(240,230,1.5,'#FFF0E6',.95)+cloudPath(1000,150,1.1,'#FFE6D8',.9)),near:svgURL(1600,900,cloudPath(-40,790,3.2,'#FFE1D2',1)+cloudPath(820,830,2.6,'#FFE9DE',1)),lane:'rgba(255,255,255,.55)',spr:[['bird',1.6,3],['lantern',2.5,4.5],['streak',.6,1.4]]},
 {n:'밤하늘',sky:'linear-gradient(#1F2A55,#3B3D7A 60%,#6B5A9E)',sun:'moon',far:svgURL(1600,900,dots(STARS,'#FFF6C8')+hill('#2E2F63',890,60)),mid:svgURL(1600,900,cloudPath(260,250,1.4,'#5A5C99',.7)+cloudPath(1100,180,1.1,'#5A5C99',.6)),near:svgURL(1600,900,cloudPath(-40,800,3.2,'#4C4E8C',1)+cloudPath(820,840,2.6,'#565896',1)),lane:'rgba(255,255,255,.3)',tw:1,spr:[['shoot',1.6,3.2],['fly',.5,1.1],['streak',.7,1.5]]},
 {n:'우주',sky:'linear-gradient(#0B0E2C,#1E1A4D 60%,#33266A)',sun:'planet',far:svgURL(1600,900,dots(STARS,'#fff')),mid:svgURL(1600,900,`<circle cx="420" cy="300" r="34" fill="#9CD3F5" stroke="#4A4138" stroke-width="4"/><circle cx="1180" cy="200" r="22" fill="#FFB7C8" stroke="#4A4138" stroke-width="4"/>`),near:svgURL(1600,900,''),lane:'rgba(255,255,255,.25)',tw:1,spr:[['rock',1.2,2.4],['sat',5,8],['astro',7,11],['comet',3,5],['streak',.6,1.3]]},
 {n:'은하수',sky:'linear-gradient(#140A33,#3A1E66 50%,#7A3F9E)',sun:'galaxy',far:svgURL(1600,900,`<path d="M-100 640 C300 640 400 260 800 260 S1300 640 1700 640" fill="none" stroke="#FFD6F3" stroke-width="170" opacity=".22"/><path d="M-100 640 C300 640 400 260 800 260 S1300 640 1700 640" fill="none" stroke="#fff" stroke-width="44" opacity=".28"/>`+dots(STARS,'#fff')),mid:svgURL(1600,900,dots(STARS.slice(0,24).map(([x,y,r])=>[(x*1.7)%1600,(y*1.3)%900,r+1]),'#FFE9A8')),near:svgURL(1600,900,''),lane:'rgba(255,255,255,.25)',tw:1,spr:[['shoot',.9,1.8],['spark',.25,.6],['whale',9,13],['streak',.6,1.3]]}];
const face=(x,y,s,mood)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#4A4138" stroke-width="4" stroke-linecap="round">${mood==='sleep'?'<path d="M-22 -4 q7 6 14 0 M8 -4 q7 6 14 0"/>':'<path d="M-22 -2 q7 -8 14 0 M8 -2 q7 -8 14 0"/>'}<path d="M-8 12 q8 8 16 0"/><circle cx="-26" cy="10" r="6" fill="#FF9AA8" stroke="none" opacity=".6"/><circle cx="26" cy="10" r="6" fill="#FF9AA8" stroke="none" opacity=".6"/></g>`;
const SUN={sun:`<svg class="rays-el" width="240" height="240" viewBox="0 0 240 240"><g stroke="#FFD24A" stroke-width="11" stroke-linecap="round" opacity=".85">${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return `<path d="M${120+Math.cos(a)*84} ${120+Math.sin(a)*84} L${120+Math.cos(a)*(i%2?100:110)} ${120+Math.sin(a)*(i%2?100:110)}"/>`}).join('')}</g></svg><svg style="position:absolute;left:0;top:0" width="240" height="240" viewBox="0 0 240 240"><circle cx="120" cy="120" r="64" fill="#FFE27A" stroke="#4A4138" stroke-width="5"/>${face(120,124,1,'')}</svg>`,
 set:`<svg width="260" height="260" viewBox="0 0 260 260"><circle class="glow" cx="130" cy="130" r="96" fill="#FFD27A" opacity=".4"/><circle cx="130" cy="130" r="66" fill="#FF9A5A" stroke="#4A4138" stroke-width="5"/>${face(130,134,1,'sleep')}</svg>`,
 moon:`<svg width="240" height="240" viewBox="0 0 240 240"><circle class="glow" cx="120" cy="120" r="92" fill="#FFF3B0" opacity=".2"/><path d="M138 52 A64 64 0 1 0 164 168 A50 50 0 1 1 138 52 Z" fill="#FFF3B0" stroke="#4A4138" stroke-width="5"/><g transform="translate(96 124) rotate(-8)">${face(0,0,.8,'sleep')}</g><text x="168" y="70" font-family="G" font-size="26" fill="#FFF3B0">z</text><text x="186" y="48" font-family="G" font-size="20" fill="#FFF3B0" opacity=".7">z</text></svg>`,
 planet:`<svg width="320" height="240" viewBox="0 0 320 240"><g class="spin"><ellipse cx="160" cy="122" rx="128" ry="28" fill="none" stroke="#C9B8FF" stroke-width="11" transform="rotate(-12 160 122)"/></g><circle cx="160" cy="120" r="62" fill="#FFB36B" stroke="#4A4138" stroke-width="5"/><path d="M104 132 Q160 156 216 112" fill="none" stroke="#E68A3C" stroke-width="7" opacity=".6"/>${face(160,116,.85,'')}<path d="M34 146 A128 28 -12 0 0 290 96" fill="none" stroke="#C9B8FF" stroke-width="11"/></svg>`,
 galaxy:`<svg width="260" height="260" viewBox="0 0 260 260"><g class="spin"><g fill="none" stroke-width="12" stroke-linecap="round" opacity=".85"><path d="M130 130 m-70 0 a70 34 -20 1 0 140 0" stroke="#FFD6F3"/><path d="M130 130 m70 0 a70 34 -20 1 0 -140 0" stroke="#C9B8FF"/></g></g><circle cx="130" cy="130" r="22" fill="#fff"/></svg>`};
const SUNPOS={sun:[950,-70],set:[930,-50],moon:[980,-50],planet:[880,-60],galaxy:[940,-70]};
const VEH=[
 {n:'꼬마 프로펠러기',ck:[150,80],att:[64,106],
  back:`<path d="M76 96 L38 52 Q32 42 44 42 L102 76 Z" fill="#FFB36B"/><path d="M52 58 l4 -8 l4 8 l8 3 l-8 3 l-4 8 l-4 -8 l-8 -3 z" fill="#fff" stroke-width="2.5"/>`,
  front:`<path d="M60 106 Q60 78 96 76 L282 80 Q330 84 330 110 Q330 138 282 142 L96 146 Q60 144 60 106 Z" fill="#FF8E7A"/><path d="M86 120 L302 124" fill="none" stroke="#FFF3D6" stroke-width="9"/><path d="M108 82 Q150 94 192 82" fill="none"/><path d="M196 80 L206 54 Q210 48 216 54 L230 81 Z" fill="#CFEFFF" fill-opacity=".9"/><path d="M150 126 Q210 110 268 130 Q266 168 208 170 Q152 166 150 126 Z" fill="#FFD27A"/><path d="M170 164 L160 178 M246 164 L256 178" fill="none"/><circle cx="160" cy="180" r="9" fill="#fff"/><circle cx="256" cy="180" r="9" fill="#fff"/><circle cx="330" cy="110" r="9" fill="#4A4138"/><circle cx="262" cy="104" r="9" fill="#CFEFFF"/>`,
  tip:`<ellipse class="prop" cx="337" cy="110" rx="7" ry="46" fill="#4A4138" opacity=".42" stroke="none"/>`},
 {n:'하늘 복엽기',ck:[122,82],att:[58,104],
  back:`<path d="M72 98 L40 50 Q36 42 46 44 L98 84 Z" fill="#6FB7F0"/><rect x="150" y="24" width="176" height="24" rx="12" fill="#6FB7F0"/><path d="M186 48 L190 128 M296 48 L292 128" fill="none" stroke-width="5"/><path d="M160 32 H316" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>`,
  front:`<path d="M54 106 Q56 80 90 80 L300 82 Q338 86 340 110 Q338 134 300 138 L92 140 Q56 136 54 106 Z" fill="#FFD95A"/><path d="M226 82 V138 M248 82 V138" fill="none" stroke="#6FB7F0" stroke-width="9"/><path d="M84 84 Q122 96 160 84" fill="none"/><path d="M166 82 L176 60 Q180 54 186 60 L196 83 Z" fill="#CFEFFF" fill-opacity=".9"/><rect x="146" y="120" width="186" height="24" rx="12" fill="#6FB7F0"/><path d="M276 104 l5 -11 l5 11 l11 4 l-11 4 l-5 11 l-5 -11 l-11 -4 z" fill="#FF8A9A" stroke-width="3"/><path d="M178 144 L168 176 M270 144 L280 176" fill="none"/><circle cx="168" cy="178" r="10" fill="#fff"/><circle cx="280" cy="178" r="10" fill="#fff"/><circle cx="340" cy="110" r="9" fill="#4A4138"/>`,
  tip:`<ellipse class="prop" cx="347" cy="110" rx="7" ry="50" fill="#4A4138" opacity=".42" stroke="none"/>`},
 {n:'반짝 제트기',ck:[150,86],att:[52,112],
  back:`<g class="flame"><path d="M58 100 Q10 104 -18 112 Q10 120 58 124 Z" fill="#FFB84D"/><path d="M58 106 Q26 108 8 112 Q26 116 58 118 Z" fill="#FFF1A8" stroke="none"/></g><path d="M66 102 L44 44 Q42 38 50 38 L66 38 L112 90 Z" fill="#5F7FD9"/><path d="M206 90 L176 54 L196 52 L256 90 Z" fill="#4E69C2"/>`,
  front:`<path d="M48 112 Q62 86 130 84 L270 86 Q336 92 356 112 Q336 130 270 136 L120 140 Q58 138 48 112 Z" fill="#8FB8FF"/><path d="M84 124 L320 120" fill="none" stroke="#fff" stroke-width="6" opacity=".8"/><path d="M186 122 L136 172 L168 174 L256 126 Z" fill="#5F7FD9"/><path d="M178 150 l4 -9 l4 9 l9 3 l-9 3 l-4 9 l-4 -9 l-9 -3 z" fill="#FFE27A" stroke-width="2.5"/><circle cx="350" cy="112" r="6" fill="#FFF6C8"/>`,
  glass:`<path d="M98 90 Q96 -10 150 -10 Q204 -10 206 90 Z" fill="#DFF6FF" fill-opacity=".26"/><path d="M118 48 Q126 28 148 24" fill="none" stroke="#fff" stroke-width="6" opacity=".9"/>`},
 {n:'슝슝 로켓',ck:[124,80],att:[72,108],
  back:`<g class="flame big"><path d="M72 90 Q0 94 -46 108 Q0 124 72 128 Z" fill="#FF8A4D"/><path d="M72 97 Q20 100 -12 108 Q20 118 72 120 Z" fill="#FFD84D" stroke="none"/><path d="M72 103 Q42 105 24 108 Q42 112 72 114 Z" fill="#fff" stroke="none"/></g><path d="M92 82 L70 38 Q68 32 76 32 L124 80 Z" fill="#FF7A6B"/>`,
  front:`<path d="M70 108 Q70 80 112 78 L280 78 Q336 82 364 108 Q336 134 280 138 L112 138 Q70 136 70 108 Z" fill="#FFFDF6"/><path d="M296 79 Q340 84 364 108 Q340 132 296 137 Q308 108 296 79 Z" fill="#FF7A6B"/><path d="M196 79 V137" fill="none" stroke="#FF7A6B" stroke-width="9"/><circle cx="246" cy="106" r="14" fill="#9FE0FF"/><circle cx="242" cy="102" r="4" fill="#fff" stroke="none"/><path d="M98 134 L74 172 Q72 178 80 178 L132 138 Z" fill="#FF7A6B"/>`,
  glass:`<path d="M74 82 Q72 -14 124 -14 Q176 -14 174 82 Z" fill="#DFF6FF" fill-opacity=".26"/><path d="M94 46 Q102 26 122 22" fill="none" stroke="#fff" stroke-width="6" opacity=".9"/>`},
 {n:'별빛 우주선',ck:[180,88],att:[50,118],
  back:`<g class="trail" fill="none" stroke-width="11" stroke-linecap="round" stroke="none" opacity=".9"><path d="M60 102 Q10 94 -40 104" stroke="#FF9AA8"/><path d="M60 113 Q10 105 -40 115" stroke="#FFE27A"/><path d="M60 124 Q10 116 -40 126" stroke="#A8E6A0"/><path d="M60 135 Q10 127 -40 137" stroke="#9FD8FF"/></g>`,
  front:`<path d="M44 118 Q84 90 190 88 Q306 88 358 116 Q306 144 190 146 Q84 146 44 118 Z" fill="#E6D9FF"/><path d="M62 126 Q190 152 342 126" fill="none" stroke="#C9B8FF" stroke-width="9"/>${['#FF9AA8','#FFE27A','#A8E6A0','#9FD8FF','#FFB7DE'].map((c,i)=>`<circle class="blink" style="animation-delay:${i*.16}s" cx="${110+i*42}" cy="${128+Math.sin(i/4*Math.PI)*4}" r="7" fill="${c}" stroke-width="3"/>`).join('')}<path d="M352 104 l6 -13 l6 13 l13 5 l-13 5 l-6 13 l-6 -13 l-13 -5 z" fill="#FFE27A" stroke-width="3"/><path d="M124 94 H236" fill="none" stroke="#FFD27A" stroke-width="9"/>`,
  glass:`<path d="M126 94 Q124 -4 180 -4 Q236 -4 234 94 Z" fill="#FFF0FF" fill-opacity=".26"/><path d="M146 52 Q154 30 178 26" fill="none" stroke="#fff" stroke-width="6" opacity=".9"/>`}];

const ANCH={d1:[94,13,26],d2:[66,15,46],d3:[93,60,28],d4:[60,20,52],d5:[64,11,24],d6:[62,20,34],d7:[97,52,28],d8:[61,17,46],d9:[98,70,24],d10:[61,12,32],
 c1:[60,22,56],c2:[60,26,40],c3:[60,22,48],c4:[60,18,26],c5:[62,16,60],c6:[60,22,32],c7:[50,30,30],c8:[60,26,50],c9:[60,14,52],c10:[60,20,38],
 a1:[62,14,40],a2:[62,22,48],a3:[60,40,44],a4:[62,22,50],a5:[58,22,50],a6:[60,24,54],a7:[60,30,42],a8:[62,22,46],a9:[74,15,30],a10:[58,22,42]};
const CAP=(cx,y,w)=>{const h=w*.42,b=y+h,g=y+w*.2;return `<g stroke="#4A4138" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
 <path d="M${cx-w*.5} ${b} Q${cx-w*.56} ${b+w*.2} ${cx-w*.42} ${b+w*.2} Q${cx-w*.34} ${b+w*.12} ${cx-w*.34} ${b}" fill="#9A6844"/>
 <path d="M${cx+w*.5} ${b} Q${cx+w*.56} ${b+w*.2} ${cx+w*.42} ${b+w*.2} Q${cx+w*.34} ${b+w*.12} ${cx+w*.34} ${b}" fill="#9A6844"/>
 <path d="M${cx-w*.55} ${b+w*.04} C${cx-w*.58} ${y-w*.06} ${cx+w*.58} ${y-w*.06} ${cx+w*.55} ${b+w*.04} Q${cx} ${b-w*.06} ${cx-w*.55} ${b+w*.04} Z" fill="#C48B5E"/>
 <path d="M${cx-w*.5} ${g+w*.02} Q${cx} ${g-w*.1} ${cx+w*.5} ${g+w*.02}" fill="none" stroke="#5E3F2E" stroke-width="${w*.08}"/>
 <circle cx="${cx-w*.17}" cy="${g-w*.02}" r="${w*.13}" fill="#A9E4FF"/><circle cx="${cx+w*.17}" cy="${g-w*.02}" r="${w*.13}" fill="#A9E4FF"/>
 <path d="M${cx-w*.22} ${g-w*.06} q${w*.04} -${w*.04} ${w*.08} -${w*.02} M${cx+w*.12} ${g-w*.06} q${w*.04} -${w*.04} ${w*.08} -${w*.02}" fill="none" stroke="#fff" stroke-width="2.5"/></g>`;};
const CLW={d3:.62,d7:.62,d9:.6,a9:.72,c7:.75,d5:.75,c1:1.05,c8:1.15,a4:1.15,a7:1.15,a8:1.25,a10:1.1,c5:1.0,a6:1.05,a5:1.05};
let UID=0;
function pilotParts(fr,v){ const V=VEH[v], [kx,ky]=V.ck, [cx,y,w]=ANCH[fr[0]]||[60,16,44];
 const s=Math.max(.95,Math.min(2.8,80/w)), cut=y+w*.98, tx=kx-cx*s, ty=ky+2-cut*s, id='pc'+(UID++);
 const col=(fr[2].match(/fill="(#[0-9A-Fa-f]{6})"/)||[])[1]||'#FFE27A';
 const stk=fr[2].replace(/class="[^"]*"\s*/,'').replace(/width="120" height="120"/,'x="0" y="0" width="120" height="120"');
 return {s,col,hw:w*s,head:(cut-y)*s,svg:`<clipPath id="${id}"><rect x="${cx-w*(CLW[fr[0]]||.82)}" y="-30" width="${w*2*(CLW[fr[0]]||.82)}" height="${cut+w*.42+30}"/></clipPath><g transform="translate(${tx} ${ty}) scale(${s})"><g clip-path="url(#${id})">${stk}</g>${CAP(cx,y,w)}</g>`}; }
function planeSVG(v,fr,opt={}){ const V=VEH[v],[kx,ky]=V.ck; const P=fr?pilotParts(fr,v):null;
 const arm=(c,side)=>`<g class="arm${side}" transform="translate(${kx+(side==='L'?-1:1)*(P.hw*.4)} ${ky+4})"><path d="M0 0 V-28" fill="none" stroke="#4A4138" stroke-width="15" stroke-linecap="round"/><path d="M0 0 V-28" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><circle cy="-30" r="8" fill="${c}" stroke="#4A4138" stroke-width="3.5"/></g>`;
 return `<svg viewBox="0 0 380 190" ${opt.size||''} aria-hidden="true" style="overflow:visible">
 <g stroke="#4A4138" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${V.back}</g>
 ${P?`<g class="pil">${P.svg}<g class="sweat" opacity="0"><path d="M${kx+P.hw*.42} ${ky-P.head*.75} q8 12 0 16 q-8 -4 0 -16 Z" fill="#9FE0FF" stroke="#4A4138" stroke-width="3"/></g></g>`:''}
 <g stroke="#4A4138" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${V.front}</g>
 ${P?'<path class="scarf" d="" fill="#FF6F7D" stroke="#4A4138" stroke-width="4" stroke-linejoin="round"/>'+arm(P.col,'L')+arm(P.col,'R'):''}
 ${V.glass?`<g stroke="#4A4138" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${V.glass}</g>`:''}
 ${V.tip||''}</svg>`; }
const CLOUD='M60 150 C20 150 8 124 22 104 C6 82 26 58 54 66 C54 36 86 24 110 38 C122 10 164 4 184 26 C204 6 248 12 254 42 C284 32 318 50 308 76 C336 84 338 124 314 136 C306 150 290 152 278 150 Z';
const GZ=[{f:'#FFFFFF',s:'#DCEEFF'},{f:'#FFF4EC',s:'#FFD3C0',u:'<path d="'+CLOUD+'" fill="none" stroke="#FFC79A" stroke-width="18" opacity=".55"/>'},
 {f:'#EEEBFF',s:'#CBC5F4',u:'<path d="'+CLOUD+'" fill="none" stroke="#B6AFFF" stroke-width="20" opacity=".45"/>',d:'<g fill="#FFE98A" stroke="#4A4138" stroke-width="2.5" stroke-linejoin="round"><path d="M120 34 l4 -9 l4 9 l9 3 l-9 3 l-4 9 l-4 -9 l-9 -3 z"/><path d="M262 50 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z"/><path d="M294 112 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z"/></g>'},
 {f:'#F3ECFF',s:'#D3C2FF',b:'<ellipse cx="172" cy="98" rx="190" ry="32" transform="rotate(-7 172 98)" fill="none" stroke="#4A4138" stroke-width="13"/><ellipse cx="172" cy="98" rx="190" ry="32" transform="rotate(-7 172 98)" fill="none" stroke="#FFD27A" stroke-width="6"/>',d:'<g transform="rotate(-7 172 98)"><path d="M-18 98 A190 32 0 0 0 362 98" fill="none" stroke="#4A4138" stroke-width="13"/><path d="M-18 98 A190 32 0 0 0 362 98" fill="none" stroke="#FFD27A" stroke-width="6"/></g>'},
 {f:'#FFF2FB',s:'#F6C9E8',u:'<g fill="none" opacity=".6"><path d="'+CLOUD+'" stroke="#FF9AA8" stroke-width="30"/><path d="'+CLOUD+'" stroke="#FFE27A" stroke-width="22"/><path d="'+CLOUD+'" stroke="#9FE0FF" stroke-width="14"/></g>',d:'<g fill="#fff" opacity=".9"><circle cx="96" cy="50" r="3"/><circle cx="230" cy="36" r="3.5"/><circle cx="286" cy="96" r="3"/></g>'}];
function GATE(z,st,i){ const g=st==='ok'?{f:'#DDF8C8',s:'#B4E89D'}:st==='no'?{f:'#A49EB2',s:'#857F96'}:GZ[z]; const Z=GZ[z], id='gc'+i+(UID++);
 const eyes=st==='ok'?'<path d="M48 116 q6 -8 12 0 M70 116 q6 -8 12 0" fill="none"/><path d="M58 124 q7 9 14 0 Z" fill="#FF8A9A"/>':st==='no'?'<path d="M48 110 l10 6 l-10 6 M82 110 l-10 6 l10 6" fill="none"/><path d="M56 130 q4 -5 8 0 q4 5 8 0" fill="none"/>':'<circle cx="55" cy="115" r="3.6" fill="#4A4138" stroke="none"/><circle cx="77" cy="115" r="3.6" fill="#4A4138" stroke="none"/><path d="M61 123 q5 4 10 0" fill="none"/>';
 return `<svg viewBox="0 0 340 168" aria-hidden="true">${st?'':(Z.b||'')}${st?'':(Z.u||'')}
 <defs><clipPath id="${id}"><rect x="0" y="112" width="340" height="80"/></clipPath></defs>
 ${st?'':'<path class="gl" d="'+CLOUD+'" fill="none" stroke="#FFF3A8" stroke-width="26" stroke-linejoin="round"/><path class="gl" d="'+CLOUD+'" fill="none" stroke="#fff" stroke-width="12" stroke-linejoin="round"/>'}<path d="${CLOUD}" fill="${g.f}"/><path d="${CLOUD}" fill="${g.s}" clip-path="url(#${id})"/>
 <path d="M72 64 Q86 46 112 50 M196 30 Q210 22 226 28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="${st==='no'?.25:.95}"/>
 <path d="${CLOUD}" fill="none" stroke="#4A4138" stroke-width="5" stroke-linejoin="round"/>
 <g stroke="#4A4138" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${eyes}</g>
 <ellipse cx="44" cy="126" rx="7" ry="4.5" fill="#FF9AA8" opacity="${st==='no'?0:.6}"/><ellipse cx="88" cy="126" rx="7" ry="4.5" fill="#FF9AA8" opacity="${st==='no'?0:.6}"/>
 ${st?'':(Z.d||'')}
 ${st==='no'?'<g stroke="#7CC9F5" stroke-width="5" stroke-linecap="round">'+[70,120,170,220,270].map((x,k)=>`<path class="drop" style="animation-delay:${k*.12}s" d="M${x} 160 l-6 18"/>`).join('')+'</g><path d="M250 132 L236 166 H252 L242 196 L272 156 H256 L266 132 Z" fill="#FFE27A" stroke="#4A4138" stroke-width="3.5" stroke-linejoin="round"/>':''}
 ${st==='ok'?'<g fill="#FFE27A" stroke="#4A4138" stroke-width="2.5" stroke-linejoin="round"><path class="twk" d="M300 20 l5 -12 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 z"/><path class="twk" style="animation-delay:.3s" d="M28 40 l4 -9 l4 9 l9 3 l-9 3 l-4 9 l-4 -9 l-9 -3 z"/></g>':''}
 </svg>`; }

const SPK='M0-9C1-3 3-1 9 0C3 1 1 3 0 9C-1 3-3 1-9 0C-3-1-1-3 0-9Z';
const spk=(x,y,s,c)=>`<path class="tw" style="animation-delay:${((x*7+y)%10)/10}s" d="${SPK}" transform="translate(${x} ${y}) scale(${s})" fill="${c||'#FFE27A'}" stroke="#4A4138" stroke-width="${(1.6/s).toFixed(2)}" stroke-linejoin="round"/>`;
const WINGS='<path d="M33 30C22 20 9 22 5 34C11 33 15 37 14 43C20 40 25 44 25 50C30 48 34 50 36 54Z" fill="#FFFDF6" stroke="#4A4138" stroke-width="3" stroke-linejoin="round"/><path d="M87 30C98 20 111 22 115 34C109 33 105 37 106 43C100 40 95 44 95 50C90 48 86 50 84 54Z" fill="#FFFDF6" stroke="#4A4138" stroke-width="3" stroke-linejoin="round"/>';
const CROWN='<g transform="translate(60 24) scale(.4) translate(-60 -62)"><path d="M22 86L16 42C16 38 20 37 23 40L40 58L55 28C57 24 63 24 65 28L80 58L97 40C100 37 104 38 104 42L98 86C98 90 94 92 90 92H30C26 92 22 90 22 86Z" fill="#F9E08A" stroke="#4A4138" stroke-width="3" stroke-linejoin="round"/><path d="M26 78h68" fill="none" stroke="#4A4138" stroke-width="2.5" stroke-linecap="round"/></g>';
const cupBody=f=>`<path d="M36 32C18 32 20 58 42 60M84 32C102 32 100 58 78 60" fill="none" stroke="#4A4138" stroke-width="3.5" stroke-linecap="round"/><path d="M32 20H88C88 50 80 68 60 70C40 68 32 50 32 20Z" fill="${f}" stroke="#4A4138" stroke-width="3" stroke-linejoin="round"/><path d="M54 70H66V86H54Z" fill="${f}" stroke="#4A4138" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 86H80V98C80 102 77 104 74 104H46C43 104 40 102 40 98Z" fill="${f}" stroke="#4A4138" stroke-width="3" stroke-linejoin="round"/><path d="M40 26V36" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`;
const EMBL=[
 '<path d="M42 46 L80 28 L64 58 L57 47 Z" fill="#FFFDF6" stroke="#4A4138" stroke-width="2.4" stroke-linejoin="round"/><path d="M57 47 L80 28 M57 47 L56 56 L62 51" fill="none" stroke="#4A4138" stroke-width="2" stroke-linejoin="round"/>',
 '<path d="M46 52 Q39 52 40 45 Q41 38 49 40 Q51 31 60 32 Q69 32 71 40 Q79 39 80 46 Q80 52 73 52 Z" fill="#fff" stroke="#4A4138" stroke-width="2.4" stroke-linejoin="round"/>',
 '<g fill="none" stroke-linecap="round"><path d="M43 52 A17 17 0 0 1 77 52" stroke="#FF8A9A" stroke-width="5"/><path d="M48 52 A12 12 0 0 1 72 52" stroke="#FFE27A" stroke-width="5"/><path d="M53 52 A7 7 0 0 1 67 52" stroke="#8CCFFB" stroke-width="5"/></g><path d="M38 53 q0 -6 6 -5 q4 -3 7 1 q3 5 -3 6 h-8 q-2 0 -2 -2 Z M70 53 q0 -6 6 -5 q4 -3 7 1 q3 5 -3 6 h-8 q-2 0 -2 -2 Z" fill="#fff" stroke="#4A4138" stroke-width="2"/>',
 '<path d="M66 28 A15 15 0 1 0 74 54 A11 11 0 1 1 66 28 Z" fill="#FFF6C8" stroke="#4A4138" stroke-width="2.4" stroke-linejoin="round"/><path d="M52 44 q2 2 4 0" fill="none" stroke="#4A4138" stroke-width="2" stroke-linecap="round"/>',
 '<path d="M60 26 L65 37 L77 38 L68 46 L71 58 L60 52 L49 58 L52 46 L43 38 L55 37 Z" fill="#FFFDF6" stroke="#4A4138" stroke-width="2.4" stroke-linejoin="round"/>',
 '<path d="M60 26 Q70 34 68 50 H52 Q50 34 60 26 Z" fill="#FFFDF6" stroke="#4A4138" stroke-width="2.4" stroke-linejoin="round"/><circle cx="60" cy="39" r="3.6" fill="#8CCFFB" stroke="#4A4138" stroke-width="1.8"/><path d="M52 44 L46 54 L53 51 M68 44 L74 54 L67 51" fill="#FF8A9A" stroke="#4A4138" stroke-width="2" stroke-linejoin="round"/><path d="M56 51 Q60 60 64 51" fill="#FFD24A" stroke="#4A4138" stroke-width="2"/>',
 '<path d="M44 42 Q60 28 76 42 Q60 54 44 42 Z" fill="#FFFDF6" stroke="#4A4138" stroke-width="2.4" stroke-linejoin="round"/><circle cx="60" cy="42" r="4.5" fill="#FFE27A" stroke="#4A4138" stroke-width="2"/>'];
const GRAD='<defs><linearGradient id="rbw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF9CC0"/><stop offset=".3" stop-color="#FFE27A"/><stop offset=".55" stop-color="#8FE0C4"/><stop offset=".8" stop-color="#8CCFFB"/><stop offset="1" stop-color="#C3A8F7"/></linearGradient><linearGradient id="glx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6F5BD6"/><stop offset=".55" stop-color="#B49BF5"/><stop offset="1" stop-color="#FF9CC0"/></linearGradient></defs>';
const FCOL=['#EADFC6','#BFE6FF','#FFC4D2','#FFD95A','#A9E1F6','url(#rbw)','url(#glx)'];
function FTRO_ART(i){ const body=cupBody(FCOL[i])+EMBL[i];
 if(i<4) return GRAD+body+(i>=2?spk(20,20,.8)+(i>=3?spk(102,18,.65,'#FFFDF6'):''):'');
 if(i===4) return GRAD+`<g transform="translate(60 104) scale(.9) translate(-60 -104)">${WINGS}${body}</g>`+spk(18,22,.8)+spk(104,18,.7)+spk(22,86,.55,'#FFFDF6');
 if(i===5) return GRAD+`<g transform="translate(60 104) scale(.88) translate(-60 -104)">${WINGS}${body}</g>`+spk(14,24,.9)+spk(106,20,.8)+spk(20,88,.6,'#FFFDF6')+spk(100,86,.6,'#FFFDF6');
 return GRAD+`<g transform="translate(60 100) scale(.78) translate(-60 -104)">${WINGS}${body}</g><path d="M30 100H90V108C90 112 87 114 83 114H37C33 114 30 112 30 108Z" fill="#FFE27A" stroke="#4A4138" stroke-width="3" stroke-linejoin="round"/>${CROWN}`+spk(14,30,1)+spk(106,26,.85)+spk(22,84,.6,'#FFFDF6')+spk(100,82,.7,'#FFFDF6')+spk(60,6,.5); }
const TRO=[[5,'종이비행기'],[10,'구름'],[20,'무지개'],[35,'달님'],[50,'별'],[75,'로켓'],[100,'은하수']];
function TFX(inner,lv,sz,dim){ const a=lv>=2&&!dim?inner.replace(/<path d="M0-9C1-3/g,'<path class="tw" d="M0-9C1-3'):inner.replace(/class="tw" /g,'');
 return `<span class="tfx l${lv}${dim?' dim':''}" style="width:${sz}px;height:${sz}px">${!dim&&lv>=4?'<i class="glow"></i>':''}${!dim&&lv>=6?'<i class="rays"></i>':''}<svg viewBox="0 0 120 120" width="${sz}" height="${sz}" aria-hidden="true">${a}</svg></span>`; }
const ftro=(i,sz,dim)=>TFX(FTRO_ART(i),i,sz,dim);

ZONES.forEach((z, i) => z.edge = ['#B5E2FF', '#FFAF7A', '#3B3D7A', '#1E1A4D', '#3A1E66'][i]);
const SKY_CSS = '@font-face{font-family:G;src:url(fonts/GumiRomance.otf) format(\'opentype\')}@font-face{font-family:B;src:url(fonts/NoonnuBasicGothic.ttf) format(\'truetype\')}\n*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}html,body{margin:0;width:100%;height:100%;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background:#B5E2FF;color:var(--ink);word-break:keep-all}\nbutton{font:inherit;color:inherit;cursor:pointer}h2{font-family:G;font-weight:400;margin:0;line-height:1.25}p{margin:0}b{font-weight:400}.d{font-family:G}.sub{color:var(--sub)}\n#stage{transform-origin:0 0}.xbtn{position:absolute;right:22px;top:22px;width:70px;height:70px;border-radius:50%;border:4px solid var(--ink);background:#fff;font-size:30px;font-family:G}.ov .box{position:relative}\n.hud .q{width:64px;height:64px;border-radius:50%;border:3.5px solid var(--ink);background:rgba(255,255,255,.94);font-size:26px;font-family:G;padding:0 0 4px}\n@keyframes bob{50%{transform:translateY(-6px) rotate(-2deg)}}\n\n\n\n#stage{position:absolute;left:0;top:0;width:1600px;height:900px;transform-origin:0 0;overflow:hidden;font-family:G}\n.layer{position:absolute;left:0;top:0;width:1600px;height:900px;background-repeat:repeat-x}.layer.mv{width:3200px;will-change:transform;transform:translate3d(0,0,0)}\n#sky{transition:background 1.4s}\n#sun{position:absolute;transition:all 1.6s}\n.gate{position:absolute;left:0;top:0;width:340px;height:168px;will-change:transform}\n.gate svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.gate .t{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:46px;line-height:1.05;padding:10px 34px 18px;color:var(--ink)}\n.gate.ok .t{color:#2E6B2A}\n.gate.no .t{color:#fff}\n.lane-hint{position:absolute;left:0;width:1600px;height:2px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 16px,transparent 16px 34px)}\n#plane{position:absolute;left:420px;top:0;width:380px;height:190px;will-change:transform}\n#plane svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n\n#banner{position:absolute;left:0;top:0;height:92px;min-width:220px;display:flex;align-items:center;justify-content:center;background:#fff;border:4px solid var(--ink);border-radius:14px;font-size:56px;padding:0 26px 8px;white-space:nowrap;box-shadow:0 5px 0 rgba(74,65,56,.2);will-change:transform;transform-origin:100% 50%}\n#banner:after{content:"";position:absolute;right:-9px;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:var(--ink)}\n@keyframes spin{to{transform:scaleY(-1)}}\n.hud{position:absolute;left:28px;right:28px;top:22px;display:flex;align-items:center;gap:14px}\n.hud .hearts{display:flex;gap:6px}.hud .hearts svg{width:50px;height:50px}\n.pill{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.94);border:3.5px solid var(--ink);border-radius:99px;padding:2px 22px 6px;font-size:32px;white-space:nowrap}\n.combo{display:flex;align-items:center;gap:5px;background:rgba(255,255,255,.94);border:3.5px solid var(--ink);border-radius:99px;padding:8px 14px}\n.combo i{display:block;width:16px;height:16px;border-radius:50%;background:#E6DCC8;border:2px solid rgba(74,65,56,.35);transition:background .2s,transform .2s}\n.combo i.on{background:#FF8A9A;border-color:var(--ink);transform:scale(1.15)}\n.hud .sp{flex:1}\n\n\n\n.zonebig{position:absolute;left:50%;top:auto;bottom:40px;transform:translateX(-50%) scale(.6);opacity:0;display:flex;align-items:center;gap:18px;background:rgba(255,253,246,.97);border:4px solid var(--ink);border-radius:30px;padding:14px 34px 20px;font-size:48px;white-space:nowrap;pointer-events:none;box-shadow:0 8px 0 rgba(74,65,56,.2);transition:transform .45s cubic-bezier(.3,1.6,.5,1),opacity .3s}\n.zonebig.on{opacity:1;transform:translateX(-50%) scale(1)}\n.zonebig small{font-size:30px;color:var(--sub)}\n.fx{position:absolute;left:0;top:0;pointer-events:none;will-change:transform,opacity}\n.toast{position:absolute;font-size:38px;white-space:nowrap;background:#fff;border:3.5px solid var(--ink);border-radius:18px;padding:4px 18px 9px;box-shadow:0 5px 0 rgba(74,65,56,.2)}\n.ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(74,65,56,.38)}\n.ov .box{background:var(--paper);border:4px solid var(--ink);border-radius:40px;padding:30px 44px 34px;display:flex;flex-direction:column;align-items:center;gap:16px;box-shadow:0 10px 0 rgba(74,65,56,.2);max-width:1240px}\n.ov h2{font-size:64px}\n.ov p{font-family:B;font-size:30px;line-height:1.45;text-align:center}\n.gbtn{font-family:G;font-size:42px;background:var(--main);border:4px solid var(--ink);border-radius:28px;padding:10px 54px 16px;box-shadow:inset 0 -7px 0 rgba(74,65,56,.12),0 7px 0 rgba(74,65,56,.2)}\n.gbtn:active{transform:translateY(5px);box-shadow:inset 0 -4px 0 rgba(74,65,56,.12),0 2px 0 rgba(74,65,56,.2)}\n.gbtn.sec{background:#fff}\n.pick{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;max-width:1120px}\n.pick button{position:relative;width:132px;height:150px;border:4px solid var(--ink);border-radius:28px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:10px 0 0;font-family:G;font-size:28px;box-shadow:0 5px 0 rgba(74,65,56,.16)}\n.pick button svg{width:92px;height:92px}\n.pick button[aria-pressed=true]{background:var(--y);transform:translateY(-6px);box-shadow:0 11px 0 rgba(74,65,56,.2)}\n.tix{display:flex;gap:10px;align-items:center;font-family:B;font-size:28px;color:var(--sub)}\n.tix i{display:inline-block;width:46px;height:30px;border:3px solid var(--ink);border-radius:8px;background:var(--y);position:relative}\n.tix i.used{background:#E6DCC8;opacity:.55}\n.tix i:after{content:"";position:absolute;left:12px;top:5px;bottom:5px;border-left:3px dashed rgba(74,65,56,.55)}\n.count{position:absolute;left:50%;top:50%;font-size:260px;color:#fff;-webkit-text-stroke:10px var(--ink);paint-order:stroke;transform:translate(-50%,-55%);pointer-events:none}\n.res{display:grid;grid-template-columns:auto 1fr;gap:28px;align-items:center}\n.res .cup{width:200px;height:200px}\n.res .rows{display:flex;flex-direction:column;gap:12px;font-size:34px}\n.res .rows div{display:flex;align-items:center;gap:12px}\n.res .rows svg{width:46px;height:46px;flex:none}\n.miss{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:1100px}\n.miss span{font-size:28px;background:#FFE4DE;border:3px solid var(--ink);border-radius:16px;padding:2px 14px 6px}\n.miss span em{font-style:normal;font-family:B;font-size:24px;color:var(--sub);margin-left:8px}\n#spr,#tw{pointer-events:none}#tw{transition:opacity 1.2s}\n.twk{position:absolute;animation:twk 1.6s ease-in-out infinite}\n@keyframes twk{50%{opacity:.25;transform:scale(.6)}}\n.spr{position:absolute;left:0;top:0;will-change:transform}\n.flap{transform-box:fill-box;transform-origin:center;animation:flap .45s ease-in-out infinite alternate}@keyframes flap{to{transform:scaleY(-.6)}}\n.rot{animation:rot 6s linear infinite}.rot.slow{animation-duration:14s}@keyframes rot{to{transform:rotate(360deg)}}\n.float{animation:flt 3s ease-in-out infinite}@keyframes flt{50%{transform:rotate(-8deg) translateY(-8px)}}\n#sun .rays-el{position:absolute;left:0;top:0;animation:rot 24s linear infinite;will-change:transform}\n@keyframes sp2{50%{transform:rotate(8deg) scale(1.04)}}\n@keyframes glw{50%{transform:scale(1.12);opacity:.25}}\n#sun{animation:bobs 5s ease-in-out infinite;will-change:transform}@keyframes bobs{50%{transform:translateY(10px)}}\n@keyframes flick{to{transform:scaleX(1.22) scaleY(.9)}}\n@keyframes trl{to{transform:translateY(5px);opacity:.7}}\n@keyframes blk{50%{fill:#fff}}\n.gi{position:absolute;inset:0}\n@keyframes popin{from{transform:scale(.4);opacity:0}}\n.gb{position:absolute;inset:0}\n@keyframes breathe{50%{transform:scale(1.035,.97)}}\n.gb svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}\n.gate .gl{opacity:0;transition:opacity .15s}.gate.sel .gl{opacity:1}\n.gate .t{padding:10px 26px 24px 78px!important}\n.drop{animation:drp .5s linear infinite}@keyframes drp{from{transform:translateY(-14px);opacity:0}50%{opacity:1}to{transform:translateY(22px);opacity:0}}\n#say{position:absolute;left:0;top:0;transform:translate(-50%,-100%) scale(.3);opacity:0;pointer-events:none;background:#fff;border:4px solid var(--ink);border-radius:24px;padding:4px 22px 10px;font-size:34px;white-space:nowrap;box-shadow:0 5px 0 rgba(74,65,56,.2);transition:transform .25s cubic-bezier(.3,1.6,.5,1),opacity .2s;z-index:3}\n#say.on{opacity:1;transform:translate(-50%,-100%) scale(1)}\n#say:after{content:"";position:absolute;left:50%;bottom:-14px;margin-left:-10px;border:10px solid transparent;border-top:12px solid var(--ink);border-bottom:0}\n.lad{display:flex;align-items:center;gap:4px}\n.lad>i{font-style:normal;font-size:30px;color:var(--sub)}\n.lad div{display:flex;flex-direction:column;align-items:center;font-size:20px;line-height:1.15;opacity:.4;filter:grayscale(.8)}\n.lad div.on{opacity:1;filter:none}.lad div b{font-weight:400}.lad small{font-family:B;font-size:16px;color:var(--sub)}\n.lad span{width:110px;height:62px;display:flex;align-items:center;justify-content:center}\n.tfx{position:relative;display:inline-block;flex:none}.tfx svg{position:relative;display:block;overflow:visible}\n.tfx.dim{opacity:.4;filter:grayscale(.5)}\n.tfx .glow{position:absolute;inset:-14%;border-radius:50%;background:radial-gradient(circle,rgba(255,240,170,.95) 0,rgba(255,240,170,.5) 35%,rgba(255,240,170,0) 68%);animation:glw2 2.2s ease-in-out infinite}\n.tfx.l4 .glow{background:radial-gradient(circle,rgba(190,240,255,.95) 0,rgba(190,240,255,.45) 35%,rgba(190,240,255,0) 68%)}\n.tfx.l5 .glow{background:conic-gradient(from 0deg,#FFB3CC,#FFE98A,#A8F0D2,#A9DEFF,#D6C3FF,#FFB3CC);-webkit-mask:radial-gradient(circle,#000 0,rgba(0,0,0,.55) 40%,transparent 68%);mask:radial-gradient(circle,#000 0,rgba(0,0,0,.55) 40%,transparent 68%);animation:glw2 2.2s ease-in-out infinite,rot 6s linear infinite}\n.tfx .rays{position:absolute;inset:-34%;border-radius:50%;background:repeating-conic-gradient(rgba(255,226,122,.75) 0 10deg,rgba(255,226,122,0) 10deg 30deg);-webkit-mask:radial-gradient(circle,#000 18%,transparent 66%);mask:radial-gradient(circle,#000 18%,transparent 66%);animation:rot 9s linear infinite}\n@keyframes glw2{50%{transform:scale(1.15);opacity:.65}}\n.tfx .tw{animation:twk2 1.5s ease-in-out infinite}@keyframes twk2{50%{opacity:.15}}\n.gs{position:absolute;inset:0}.gs.s1,.gs.s2{opacity:0}.gate.ok .s0,.gate.no .s0{opacity:0}.gate.ok .s1,.gate.no .s2{opacity:1}#rope{position:absolute;left:0;top:0;width:100px;height:4px;border-radius:2px;background:#4A4138;transform-origin:0 50%;will-change:transform;pointer-events:none}.layer.mv img{position:absolute;top:0;width:1600px;height:100%;display:block}.layer.mv img+img{left:1600px}#mid{height:520px}#near{top:700px;height:200px}';
const SKY_HTML = '<div id="stage"><div class="layer" id="sky"></div><div id="sun"></div><div class="layer" id="far"><img alt="" style="position:absolute;left:0;top:0;width:1600px;height:900px"></div><div class="layer" id="tw"></div><div class="layer mv" id="mid"><img alt=""><img alt=""></div><div class="layer" id="spr"></div>\n<div class="lane-hint" style="top:212px"></div><div class="lane-hint" style="top:422px"></div><div class="lane-hint" style="top:632px"></div><div class="lane-hint" style="top:842px"></div>\n<div class="gate" id="g0"></div><div class="gate" id="g1"></div><div class="gate" id="g2"></div>\n<div id="rope"></div>\n<div id="banner">Ready?</div><div id="plane"></div><div class="layer mv" id="near" style="pointer-events:none"><img alt=""><img alt=""></div><div id="fxl"></div><div id="say"></div>\n<div class="hud"><span class="hearts" id="hearts"></span><span class="combo" id="combo"></span><span class="sp"></span><span class="pill" id="zname"></span><span class="pill" id="score">0개</span><button class="q" id="quit" aria-label="그만하기">✕</button></div>\n<div class="zonebig" id="zonebig"></div><div class="ov" id="ov"></div></div>';
function RUN(win, doc, API) {
  const $ = id => doc.getElementById(id);
  const FR = API.friends, COL = API.col; let pilotIdx = 0;
const TWK=[...Array(10)].map(()=>[rnd()*1560,rnd()*860,10+rnd()*14,rnd()*2.4]);
$('tw').innerHTML=TWK.map(([x,y,s,d])=>`<svg class="twk" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;animation-delay:${d}s" viewBox="0 0 24 24"><path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#FFF6C8"/></svg>`).join('');
const SPR={
 bird:()=>{const n=1+Math.floor(Math.random()*3),c=W.zone===1?'#6B4A5A':'#4A4138';return{w:200,h:120,html:`<svg width="200" height="120" viewBox="0 0 200 120">${[...Array(n)].map((_,i)=>`<g transform="translate(${30+i*52} ${30+(i%2)*28})"><path class="flap" style="animation-delay:${i*.13}s" d="M0 12 Q10 0 20 12 Q30 0 40 12" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/></g>`).join('')}</svg>`,vx:-150,par:.6}},
 balloon:()=>{const c=['#FF8A9A','#FFD84D','#9FE0FF','#B9E59A'][Math.floor(Math.random()*4)];return{w:110,h:170,html:`<svg width="110" height="170" viewBox="0 0 110 170"><g stroke="#4A4138" stroke-width="4" stroke-linejoin="round"><path d="M55 8 C20 8 8 36 12 60 C16 84 38 98 44 116 H66 C72 98 94 84 98 60 C102 36 90 8 55 8 Z" fill="${c}"/><path d="M55 8 C40 30 40 90 47 116 M55 8 C70 30 70 90 63 116" fill="none" stroke-width="3"/><path d="M44 116 L42 136 M66 116 L68 136" fill="none" stroke-width="3"/><rect x="38" y="134" width="34" height="22" rx="4" fill="#C89A6B"/></g><path d="M28 40 Q32 26 44 20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg>`,vx:-60,par:.35,bob:1}},
 lantern:()=>({w:60,h:80,html:`<svg width="60" height="80" viewBox="0 0 60 80"><circle cx="30" cy="40" r="28" fill="#FFE27A" opacity=".35"/><path d="M18 22 H42 Q48 42 40 60 H20 Q12 42 18 22 Z" fill="#FFB36B" stroke="#4A4138" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 58 Q30 66 36 58" fill="#FFE27A"/></svg>`,vx:-40,vy:-26,par:.4,bob:1}),
 shoot:()=>({w:260,h:120,html:`<svg width="260" height="120" viewBox="0 0 260 120"><defs><linearGradient id="sg${Math.random()*1e6|0}"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#FFF6C8"/></linearGradient></defs><path d="M10 10 L224 98" stroke="#FFF6C8" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M228 100 l5 -12 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5 z" fill="#FFF6C8"/></svg>`,vx:-700,vy:290,par:1,life:1.1,y0:[-60,300]}),
 fly:()=>({w:24,h:24,html:`<svg class="twk" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#FFF3A0" opacity=".3"/><circle cx="12" cy="12" r="4" fill="#FFF3A0"/></svg>`,vx:-90,vy:-15,par:.5,bob:1,life:5}),
 rock:()=>{const s=40+Math.random()*50;return{w:s,h:s,html:`<svg class="rot" width="${s}" height="${s}" viewBox="0 0 50 50"><path d="M10 14 L26 5 L42 12 L46 30 L34 45 L14 42 L5 28 Z" fill="#8E7FB8" stroke="#4A4138" stroke-width="3.5" stroke-linejoin="round"/><circle cx="22" cy="20" r="4" fill="#6E5AA8"/><circle cx="33" cy="31" r="3" fill="#6E5AA8"/></svg>`,vx:-260,par:.8}},
 sat:()=>({w:150,h:90,html:`<svg class="rot slow" width="150" height="90" viewBox="0 0 150 90"><g stroke="#4A4138" stroke-width="3.5" stroke-linejoin="round"><rect x="4" y="30" width="44" height="30" fill="#7CC9F5"/><rect x="102" y="30" width="44" height="30" fill="#7CC9F5"/><path d="M48 45 H102" /><rect x="58" y="24" width="34" height="42" rx="6" fill="#E6DCC8"/><path d="M75 24 V8"/><circle cx="75" cy="8" r="5" fill="#FF8A9A"/></g><path d="M26 30 V60 M124 30 V60" stroke="#4A4138" stroke-width="2"/></svg>`,vx:-80,par:.4,bob:1}),
 astro:()=>({w:120,h:130,html:`<svg class="float" width="120" height="130" viewBox="0 0 120 130"><g stroke="#4A4138" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M34 60 Q22 66 16 52" fill="none"/><path d="M86 60 Q100 54 104 40" fill="none"/><circle cx="16" cy="50" r="7" fill="#fff"/><circle cx="104" cy="38" r="7" fill="#fff"/><path d="M40 92 L36 118 H52 L56 96 M80 92 L84 118 H68 L64 96" fill="#fff"/><rect x="34" y="56" width="52" height="44" rx="18" fill="#fff"/><circle cx="60" cy="38" r="30" fill="#fff"/><rect x="40" y="26" width="40" height="26" rx="13" fill="#9FE0FF"/><rect x="50" y="68" width="20" height="14" rx="3" fill="#FFB7C8"/></g><path d="M48 32 Q54 28 60 30" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></svg>`,vx:-70,par:.4,bob:1}),
 comet:()=>({w:300,h:100,html:`<svg width="300" height="100" viewBox="0 0 300 100"><path d="M250 50 Q150 20 10 30 Q150 60 250 66 Z" fill="#9FE0FF" opacity=".45"/><circle cx="256" cy="58" r="18" fill="#E6F7FF" stroke="#4A4138" stroke-width="4"/></svg>`,vx:-520,vy:40,par:1}),
 spark:()=>{const c=['#FFD6F3','#FFE9A8','#C9F0FF','#D8C9FF'][Math.floor(Math.random()*4)],s=16+Math.random()*20;return{w:s,h:s,html:`<svg class="twk" width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="${c}"/></svg>`,vx:-200,par:.7}},
 whale:()=>({w:320,h:160,html:`<svg class="float" width="320" height="160" viewBox="0 0 320 160"><g stroke="#4A4138" stroke-width="4.5" stroke-linejoin="round"><path d="M40 90 Q40 40 130 40 Q230 40 250 84 L292 56 Q300 52 298 62 L284 96 L300 128 Q302 138 292 132 L248 108 Q220 130 140 130 Q40 130 40 90 Z" fill="#B9A8FF"/><path d="M60 104 Q140 128 230 104" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/></g><circle cx="88" cy="78" r="5" fill="#4A4138"/><path d="M100 20 q6 -12 0 -18 M110 24 q10 -8 12 -20" fill="none" stroke="#FFD6F3" stroke-width="4" stroke-linecap="round"/><g fill="#FFE9A8">${dots([[150,70,4],[180,62,3],[200,80,4],[130,92,3]],'#FFE9A8')}</g></svg>`,vx:-90,par:.4,bob:1}),
 streak:()=>{const l=80+Math.random()*120;return{w:l,h:6,html:`<div style="width:${l}px;height:5px;border-radius:9px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.85))"></div>`,vx:-1500,par:1,streak:1}}
};
const SP=[]; let nextSpr={};
function spawn(k){ const d=SPR[k](); const el=doc.createElement('div'); el.className='spr'; el.innerHTML=d.html; $('spr').appendChild(el);
 const y=d.y0?d.y0[0]+Math.random()*(d.y0[1]-d.y0[0]):(d.streak?120+Math.random()*700:40+Math.random()*620);
 el.style.willChange='transform'; SP.push({el,x:1640,y,vx:d.vx,vy:d.vy||0,par:d.par,bob:d.bob,age:0,life:d.life||40,ph:Math.random()*6,streak:d.streak}); }
function sprTick(dt,sp){ const Z=ZONES[W.zone];
 for(const [k,a,b] of Z.spr){ if(k==='streak'&&!(W.g&&!W.g.over)) continue; nextSpr[k]=(nextSpr[k]??(a+Math.random()*(b-a))*.5)-dt*(k==='streak'?sp:1); if(nextSpr[k]<=0){ spawn(k); nextSpr[k]=a+Math.random()*(b-a); } }
 for(let i=SP.length-1;i>=0;i--){ const s=SP[i]; s.age+=dt; s.x+=s.vx*dt*(s.par<1?(.5+sp*.5):sp); s.y+=s.vy*dt;
  const by=s.bob?Math.sin(s.age*1.6+s.ph)*10:0; const fade=s.life<40?Math.max(0,Math.min(1,(s.life-s.age)/.4)):1;
  s.el.style.transform=`translate(${s.x}px,${s.y+by}px)`; if(fade<1) s.el.style.opacity=fade;
  if(s.x<-420||s.age>s.life||s.y>1000){ s.el.remove(); SP.splice(i,1); } } }
function clearSpr(){ SP.forEach(s=>s.el.remove()); SP.length=0; nextSpr={}; }
const PL={el:null,mode:'idle',t:0,v:0};
function mountPlane(){ const fr=FR[pilotIdx]; $('plane').innerHTML=planeSVG(PL.v,fr); const q=s=>$('plane').querySelector(s);
 PL.pil=q('.pil'); PL.aL=q('.armL'); PL.aR=q('.armR'); PL.sw=q('.sweat'); PL.scarf=q('.scarf'); PL.P=pilotParts(fr,PL.v); }
function pilotAct(m){ PL.mode=m; PL.t=0; }
function say(t,ms=1300){ const e=$('say'); e.textContent=t; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); clearTimeout(say.h); say.h=setTimeout(()=>e.classList.remove('on'),ms); }
const pick=a=>a[Math.floor(Math.random()*a.length)];
const CHEER=['좋아!','맞았어!','최고야!','잘한다!','슝~!','멋져!'], OOPS=['앗, 아깝다!','괜찮아, 다음엔 맞힐 거야!','으앗!','힘내자!'];
  const LANE_Y = [317, 527, 737], PX = 420, LY = { far: $('far'), mid: $('mid'), near: $('near') };
  let BW = 220; const setBanner = (txt, fs) => { const b = $('banner'); b.textContent = txt; if (fs) b.style.fontSize = fs + 'px'; BW = b.offsetWidth; };
  const PUFF = []; let puffI = 0;
  const W = { g: null, t: 0, last: 0, bg: 0, planeY: LANE_Y[1], zone: 0, puff: 0, dead: false };
  let GEO = { s: 1, rot: false, ox: 0, oy: 0, w: 0, h: 0 };
  function fit() {
    const w = win.innerWidth, h = win.innerHeight, st = $('stage'); if (!w || !h) return;
    if (w >= h) { const s = Math.min(w / 1600, h / 900); GEO = { s, rot: false, ox: (w - 1600 * s) / 2, oy: (h - 900 * s) / 2, w, h }; st.style.transform = `translate(${GEO.ox}px,${GEO.oy}px) scale(${s})`; }
    else { const s = Math.min(h / 1600, w / 900); GEO = { s, rot: true, w, h }; st.style.transform = `translate(${w / 2}px,${h / 2}px) rotate(90deg) scale(${s}) translate(-800px,-450px)`; }
  }
  const stageY = e => GEO.rot ? (GEO.w / 2 - e.clientX) / GEO.s + 450 : (e.clientY - GEO.oy) / GEO.s;
  win.addEventListener('resize', fit); fit();
  const fx = k => API.fx(k);
  function ladder(cur) { return `<div class="lad">${VEH.map((v, i) => `<div class="${i <= cur ? 'on' : ''}"><span>${planeSVG(i, null, { size: 'width="110" height="55"' })}</span><b>${v.n}</b><small>${ZONES[i].n}</small></div>`).join('<i>›</i>')}</div>`; }
  function ready() {
    W.g = null; const st = API.status(); API.vol(.4);
    $('ov').style.display = 'flex';
    $('ov').innerHTML = `<div class="box" style="gap:12px"><button class="xbtn" id="bye" aria-label="나가기">✕</button><h2 style="padding:0 60px">누구를 조종사로 태울까요?</h2>
<div class="pick">${FR.map((f, i) => `<button data-i="${i}" aria-pressed="${i === pilotIdx}">${f[2]}<span>${f[1]}</span></button>`).join('')}</div>
<p style="font-size:24px;color:var(--sub);margin-top:2px">멀리 갈수록 비행기가 변신해요</p>${ladder(0)}
<div class="tix">${st.inf ? '' : [0, 1, 2].map(i => `<i class="${i < 3 - st.free ? 'used' : ''}"></i>`).join('')}<span>${st.inf ? '무한모드 · 계속 날 수 있어요' : st.free > 0 ? `오늘 ${st.free}번 더 날 수 있어요` : st.tix > 0 ? `오늘 세 번을 다 했어요 · 탑승권 ${st.tix}장` : '오늘 세 번을 다 했어요'}</span></div>
<button class="gbtn" id="go">${st.left > 0 ? (st.free > 0 || st.inf ? '출발하기' : '탑승권으로 출발하기') : '상점에서 탑승권 사기'}</button></div>`;
    $('ov').querySelectorAll('.pick button').forEach(b => b.onclick = () => { pilotIdx = +b.dataset.i; $('ov').querySelectorAll('.pick button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); mountPlane(); fx('tap'); });
    $('go').onclick = () => { fx('tap'); if (API.status().left > 0) countdown(); else API.shop(); };
    $('bye').onclick = () => { fx('tap'); API.exit(); };
    if (PL.v !== 0) { PL.v = 0; mountPlane(); } setZone(0, false); W.planeY = LANE_Y[1]; placeGates(-1); setBanner('Ready?', 56); hearts(3); combo(0); $('score').textContent = '0개';
  }
  function countdown() {
    if (!API.use()) return ready();
    $('ov').style.display = 'none'; if (PL.v !== 0) { PL.v = 0; mountPlane(); } setZone(0, false); API.music(true); API.vol(1);
    let n = 3; const el = doc.createElement('div'); el.className = 'count'; $('stage').appendChild(el);
    const step = () => { if (W.dead) return; if (n === 0) { el.remove(); start(); return; } el.textContent = n; el.animate([{ transform: 'translate(-50%,-55%) scale(1.6)', opacity: 0 }, { transform: 'translate(-50%,-55%) scale(1)', opacity: 1, offset: .3 }, { transform: 'translate(-50%,-55%) scale(.9)', opacity: 0 }], { duration: 700 }); fx('tap'); n--; setTimeout(step, 700); }; step();
  }
  function hearts(h) { $('hearts').innerHTML = [0, 1, 2].map(i => HEART(i < h)).join(''); }
  function combo(s) { const k = s % 10; $('combo').innerHTML = [...Array(10)].map((_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('') + `<svg width="34" height="34" viewBox="0 0 24 24" style="margin-left:4px">${HEART(true).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`; }
  function setZone(z, show, box) {
    const Z = ZONES[z]; W.zone = z; $('sky').style.background = Z.sky; doc.body.style.background = Z.edge; paintLayers(z);
    $('sun').innerHTML = SUN[Z.sun]; const [x, y] = SUNPOS[Z.sun]; $('sun').style.left = x + 'px'; $('sun').style.top = y + 'px'; $('tw').style.opacity = Z.tw ? 1 : 0; $('tw').style.display = Z.tw ? '' : 'none';
    doc.querySelectorAll('.lane-hint').forEach(l => l.style.background = `repeating-linear-gradient(90deg,${Z.lane} 0 16px,transparent 16px 34px)`);
    $('zname').textContent = Z.n; clearSpr(); API.rate(1 + z * .03);
    if (show) { const e = $('zonebig'); e.innerHTML = `<span>${Z.n}에 들어왔어요!</span>${box ? `<span style="width:70px;height:70px;display:inline-block">${BOX(COL.acc[z % 4])}</span><small>물건 상자 +1</small>` : ''}`; e.classList.add('on'); setTimeout(() => e.classList.remove('on'), 1900); fx('star'); }
  }
  const zoneOf = n => Math.min(ZONES.length - 1, Math.floor(n / 10));
  function morph(v) {
    const cx = PX + 190, cy = W.planeY;
    for (let i = 0; i < 14; i++) {
      const s = doc.createElement('div'); s.className = 'fx'; const r = 40 + Math.random() * 50; s.innerHTML = `<svg width="${r}" height="${r}" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4.6" fill="#fff" stroke="#4A4138" stroke-width=".7"/></svg>`; $('fxl').appendChild(s);
      const a = i / 14 * Math.PI * 2, d = 110 + Math.random() * 60; s.animate([{ transform: `translate(${cx - r / 2}px,${cy - r / 2}px) scale(.3)`, opacity: 1 }, { transform: `translate(${cx - r / 2 + Math.cos(a) * d}px,${cy - r / 2 + Math.sin(a) * d * .6}px) scale(1.2)`, opacity: 1, offset: .5 }, { transform: `translate(${cx - r / 2 + Math.cos(a) * d * 1.2}px,${cy - r / 2 + Math.sin(a) * d * .7}px) scale(.2)`, opacity: 0 }], { duration: 900, easing: 'ease-out' }).onfinish = () => s.remove();
    }
    setTimeout(() => { if (W.dead) return; PL.v = v; mountPlane(); burst(cx, cy, ['#FFE27A', '#fff', '#FFB7C8', '#9CD3F5'], 20); }, 260);
    setTimeout(() => { if (W.dead) return; floatText(`변신! <span style="color:#6B5AC8">${VEH[v].n}</span>`, PX - 20, W.planeY + 150, 1700); say(['우와, 변신이다!', '더 빨라졌어!', '이것 봐!'][v % 3], 1500); }, 500); fx('merge');
  }
  function start() { const pool = API.words(); W.g = { n: 0, hp: 3, streak: 0, lane: 1, miss: [], over: false, state: 'fly', x: 0, wait: 0, boxes: 0, q: 0, pool, slow: API.slow }; hearts(3); combo(0); say('출발~! 같이 가자!'); pilotAct('cheer'); nextQ(); }
  function nextQ() {
    const G = W.g, P = G.pool, w = P[G.q % P.length]; G.q++;
    const oth = []; for (const x of shuffleA(P)) { if (x !== w && x[1] !== w[1] && !oth.some(y => y[1] === x[1])) oth.push(x); if (oth.length === 2) break; }
    G.ans = Math.floor(Math.random() * 3); G.word = w; G.opts = [0, 1, 2].map(i => i === G.ans ? w : oth[i > G.ans ? i - 1 : i] || w);
    setBanner(w[0], w[0].length > 12 ? 36 : w[0].length > 8 ? 46 : 56); const b = $('banner');
    b.animate([{ transform: 'scale(.6)', opacity: .2 }, { transform: 'scale(1.08)', opacity: 1, offset: .6 }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
    if ($('g0').dataset.z !== String(W.zone)) buildGates();
    [0, 1, 2].forEach(i => { const g = $('g' + i), t = G.opts[i][1], s = g.querySelector('.t'); g.className = 'gate'; g.style.opacity = ''; s.textContent = t; s.style.fontSize = (t.length > 9 ? 26 : t.length > 6 ? 32 : t.length > 4 ? 38 : 46) + 'px';
      g.querySelector('.gi').animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, delay: i * 70, easing: 'ease-out', fill: 'backwards' }); });
    if (G.q > 1 && G.q % 4 === 1) setTimeout(() => W.g === G && !G.over && say(pick(['어느 구름일까?', '천천히 골라 봐!', '할 수 있어!'])), 300);
    G.x = 0; G.state = 'fly'; G.dur = Math.max(G.slow ? 2.2 : 1.7, 3 - G.n * (G.slow ? .04 : .07));
  }
  const shuffleA = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function buildGates() { [0, 1, 2].forEach(i => { const g = $('g' + i); g.dataset.z = W.zone; g.innerHTML = `<div class="gi"><div class="gb" style="animation-delay:${i * .4}s"><div class="gs s0">${GATE(W.zone, '', i)}</div><div class="gs s1">${GATE(W.zone, 'ok', i)}</div><div class="gs s2">${GATE(W.zone, 'no', i)}</div><span class="t"></span></div></div>`; }); }

  const BG = {};
  function bgMake(z) {
    if (BG[z] || z >= ZONES.length) return BG[z];
    const k = Math.min(1, Math.max(.4, GEO.s * Math.min(2, win.devicePixelRatio || 1))), tw = Math.round(1600 * k), th = Math.round(900 * k);
    const CUT = { far: [0, 900], mid: [0, 520], near: [700, 200] };
    return BG[z] = Promise.all(['far', 'mid', 'near'].map(id => new Promise(res => {
      const im = new win.Image(); im.onerror = () => res('');
      im.onload = () => { try { const c = doc.createElement('canvas'); const [sy, sh] = CUT[id]; c.width = tw; c.height = Math.round(sh * k); c.getContext('2d').drawImage(im, 0, sy, 1600, sh, 0, 0, tw, c.height); c.toBlob(bl => res(bl ? win.URL.createObjectURL(bl) : ''), 'image/png'); } catch (e) { res(''); } };
      im.src = ZONES[z][id].slice(5, -2);
    })));
  }
  function paintLayers(z) {
    bgMake(z).then(us => { if (W.zone !== z || W.dead) return; ['far', 'mid', 'near'].forEach((id, i) => LY[id].querySelectorAll('img').forEach(im => { im.src = us[i] || ZONES[z][id].slice(5, -2); })); setTimeout(() => bgMake(z + 1), 1500); });
  }
  const GX0 = 1640, GX1 = 730;
  function placeGates(x) { [0, 1, 2].forEach(i => { const g = $('g' + i); if (x < 0) { g.style.transform = `translate(${GX0 + 200}px,${LANE_Y[i] - 84}px)`; return; } g.style.transform = `translate(${x}px,${LANE_Y[i] - 84 + Math.sin(W.t * 2.2 + i * 1.7) * 6}px)`; }); }
  function setLane(l) { const G = W.g; if (!G || G.over) return; G.lane = Math.max(0, Math.min(2, l)); }
  function burst(x, y, col, n = 14) {
    for (let i = 0; i < n; i++) {
      const s = doc.createElement('div'); s.className = 'fx'; const sz = 14 + Math.random() * 16; s.innerHTML = `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24"><path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" fill="${col[i % col.length]}" stroke="#4A4138" stroke-width="1.5" stroke-linejoin="round"/></svg>`; $('fxl').appendChild(s);
      const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 120; s.animate([{ transform: `translate(${x}px,${y}px) scale(.4)`, opacity: 1 }, { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d}px) scale(1) rotate(${Math.random() * 180}deg)`, opacity: 0 }], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => s.remove();
    }
  }
  function floatText(html, x, y, dur = 1100) { const s = doc.createElement('div'); s.className = 'fx toast'; s.innerHTML = html; $('fxl').appendChild(s); s.animate([{ transform: `translate(${x}px,${y}px) scale(.7)`, opacity: 0 }, { transform: `translate(${x}px,${y - 30}px) scale(1.05)`, opacity: 1, offset: .2 }, { transform: `translate(${x}px,${y - 50}px) scale(1)`, opacity: 1, offset: .75 }, { transform: `translate(${x}px,${y - 80}px) scale(.95)`, opacity: 0 }], { duration: dur, easing: 'ease-out' }).onfinish = () => s.remove(); }
  function judge() {
    const G = W.g, ok = G.lane === G.ans; G.state = 'wait';
    [0, 1, 2].forEach(i => {
      const g = $('g' + i), gb = g.querySelector('.gb'); g.classList.remove('sel');
      if (i === G.ans) { g.classList.add('ok'); gb.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1.05)' }], { duration: 300, fill: 'forwards' }); }
      else if (i === G.lane) { g.classList.add('no'); gb.animate([{ transform: 'translateX(-10px)' }, { transform: 'translateX(10px)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(0)' }], { duration: 360 }); }
      else g.style.opacity = .35;
    });
    const py = W.planeY;
    if (ok) {
      G.n++; G.streak++; $('score').textContent = G.n + '개'; fx(G.streak % 5 === 0 ? 'combo' : 'pop'); const w0 = G.word[0]; setTimeout(() => { if (!W.dead) API.read(w0); }, 150);
      burst(760, py, ['#FFE27A', '#fff', '#FFB7C8', '#9CD3F5'], 16); floatText(`<span style="color:#3E8A3A">+1</span>`, 820, py - 60, 800); pilotAct('cheer');
      if (G.streak % 10 === 0) { if (G.hp < 3) { G.hp++; hearts(G.hp); floatText(`${HEART(true).replace('<svg', '<svg width="40" height="40" style="vertical-align:-8px"')} 하트를 돌려받았어요`, 300, 180, 1600); } say('10번 연속이야! 대단해!', 1500); }
      else if (G.streak % 5 === 0) say(`${G.streak}번 연속! 신난다!`); else if (Math.random() < .55) say(pick(CHEER), 900);
      combo(G.streak);
      const z = zoneOf(G.n); if (z !== W.zone) { const box = API.zone(z); if (box) G.boxes++; setZone(z, true, box); setTimeout(() => { if (!W.dead) morph(z); }, 700); }
      G.wait = .42;
    } else {
      G.hp--; G.streak = 0; combo(0); hearts(G.hp); fx('ouch'); G.shake = .5; G.miss.push(G.word); API.wrong(G.word); pilotAct('sad'); say(G.hp > 0 ? pick(OOPS) : '우리 다음에 또 날자!', 1500);
      floatText(`<span style="font-size:30px;color:#8A7F72">${esc(G.word[0])}</span> 정답은 <span style="color:#3E8A3A">${esc(G.word[1])}</span>`, 880, LANE_Y[G.ans] - 140, 1500);
      const hs = $('hearts').children[G.hp]; if (hs) hs.animate([{ transform: 'scale(1.4) rotate(-12deg)' }, { transform: 'scale(1)' }], { duration: 400 });
      G.wait = 1.15; if (G.hp <= 0) { G.over = true; setTimeout(end, 1200); }
    }
  }
  function end() {
    if (W.dead) return; const G = W.g; G.over = true; const r = API.end(G.n), t = r.ti >= 0 ? TRO[r.ti] : null, nx = TRO.find(x => G.n < x[0]), st = API.status();
    $('ov').style.display = 'flex'; API.vol(.4);
    $('ov').innerHTML = `<div class="box"><h2>여행 끝!</h2>
<div class="res"><div class="cup">${ftro(Math.max(0, r.ti), 200, r.ti < 0)}</div><div class="rows">
<div><span class="d" style="font-size:68px;line-height:1">${G.n}</span><span>개 맞히고 <b>${ZONES[W.zone].n}</b>까지 날았어요</span></div>
<div>${t ? `<span><b>${t[1]} 트로피</b>${r.newTro ? '를 새로 받았어요!' : '만큼 날았어요'}</span>` : '<span>5개를 맞히면 종이비행기 트로피!</span>'}${nx && t ? `<span class="sub" style="font-size:26px">· ${nx[1]}까지 ${nx[0] - G.n}개</span>` : ''}</div>
<div>${STAR}<span>별 ${r.stars}개</span>${G.boxes ? `<span style="width:46px;height:46px;display:inline-block;margin-left:14px">${BOX(COL.acc[1])}</span><span>물건 상자 ${G.boxes}개</span>` : ''}</div></div></div>
${ladder(W.zone)}
${G.miss.length ? `<p style="font-size:24px;color:var(--sub)">틀린 낱말은 오답노트에 담았어요</p><div class="miss">${G.miss.slice(0, 6).map(w => `<span>${esc(w[0])}<em>${esc(w[1])}</em></span>`).join('')}</div>` : ''}
<div style="display:flex;gap:18px"><button class="gbtn" id="again">${st.left > 0 ? (st.inf ? '한 번 더' : st.free > 0 ? `한 번 더 (오늘 ${st.free}번 남음)` : `한 번 더 (탑승권 ${st.tix}장)`) : '탑승권 사러 가기'}</button><button class="gbtn sec" id="home">나가기</button></div></div>`;
    $('again').onclick = () => { fx('tap'); if (API.status().left > 0) countdown(); else API.shop(); }; $('home').onclick = () => { fx('tap'); API.exit(); };
  }
  function tick(now) {
    if (W.dead) return; win.requestAnimationFrame(tick); if (W.last && now - W.last < 13) return; const dt = Math.min(.05, (now - (W.last || now)) / 1000); W.last = now; W.t += dt; W.fr = (W.fr || 0) + 1;
    const G = W.g, sp = G && !G.over ? (1 + G.n * .02 + W.zone * .08) : .6;
    W.bg += dt * sp; LY.mid.style.transform = `translate3d(${-(W.bg * 110 % 1600)}px,0,0)`; LY.near.style.transform = `translate3d(${-(W.bg * 260 % 1600)}px,0,0)`;
    sprTick(dt, sp);
    const target = LANE_Y[G ? G.lane : 1]; const prev = W.planeY; W.planeY += (target - W.planeY) * Math.min(1, dt * 11); const vy = (W.planeY - prev) / Math.max(dt, 1e-3);
    let shx = 0; if (G && G.shake > 0) { G.shake -= dt; shx = Math.sin(W.t * 60) * 14 * G.shake; }
    const tilt = Math.max(-14, Math.min(14, vy * .02)) + Math.sin(W.t * 3) * 1.5, bob = Math.sin(W.t * 3.2) * 7;
    const py = W.planeY + bob; $('plane').style.transform = `translate(${shx}px,${py - 95}px) rotate(${tilt}deg)`;
    PL.t += dt; if (PL.pil && W.fr % 3 === 0) {
      const k = PL.t; let dy = 0, rot = 0, aL = -105, aR = 0, sR = 0, sL = 1, sw = 0;
      if (PL.mode === 'cheer') { dy = -20 * Math.sin(Math.PI * Math.min(1, k * 1.5)); const wv = Math.sin(k * 20) * 20; aL = -26 + wv; aR = 26 - wv; sR = 1; rot = Math.sin(k * 10) * 4; if (k >= .9) PL.mode = 'idle'; }
      else if (PL.mode === 'sad') { dy = 7; rot = Math.sin(k * 38) * 7 * Math.max(0, 1 - k); aL = -150; sL = 0; sw = 1; if (k > 1.3) PL.mode = 'idle'; }
      else { dy = Math.sin(W.t * 2.4) * 2; rot = Math.sin(W.t * .8) * 5; aL = -100 + Math.sin(W.t * 2) * 6; if (G && !G.over && G.state === 'fly' && G.x > .15 && G.x < .75) { aR = 60; sR = 1; } }
      const [kx, ky] = VEH[PL.v].ck;
      PL.pil.setAttribute('transform', `translate(0 ${dy}) rotate(${rot} ${kx} ${ky})`);
      PL.aL.setAttribute('transform', `translate(${kx - PL.P.hw * .4} ${ky + 4 + dy * .5}) rotate(${aL}) scale(${sL})`);
      PL.aR.setAttribute('transform', `translate(${kx + PL.P.hw * .4} ${ky + 4 + dy * .5}) rotate(${aR}) scale(${sR})`);
      PL.sw.setAttribute('opacity', sw);
      const nx = kx - PL.P.hw * .22, ny = ky - 3 + dy, L = 70 + Math.sin(W.t * 9) * 6, w1 = Math.sin(W.t * 12) * 7, w2 = Math.sin(W.t * 12 + 1.5) * 9;
      PL.scarf.setAttribute('d', `M${nx} ${ny - 7} Q${nx - L * .4} ${ny - 12 + w1} ${nx - L * .7} ${ny - 6 + w2} L${nx - L} ${ny - 4 + w2 * 1.3} L${nx - L * .82} ${ny + 4 + w2} Q${nx - L * .4} ${ny + 8 + w1} ${nx} ${ny + 5} Z`);
    }
    const [ax, ay] = VEH[PL.v].att;
    W.puff -= dt; if (W.puff <= 0) {
      W.puff = .11; if (!PUFF.length) for (let i = 0; i < 12; i++) { const s = doc.createElement('div'); s.className = 'fx'; s.style.opacity = 0; $('fxl').appendChild(s); PUFF.push(s); }
      const s = PUFF[puffI++ % PUFF.length], r = 10 + Math.random() * 12;
      s.innerHTML = PL.v < 2 ? `<svg width="${r}" height="${r}" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4.5" fill="#fff" opacity=".85"/></svg>` : `<svg width="${r}" height="${r}" viewBox="0 0 24 24"><path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="${['#FFE9A8', '#FFD6F3', '#C9F0FF'][Math.floor(Math.random() * 3)]}"/></svg>`;
      const x0 = PX + ax - 6 + shx, y0 = py - 95 + ay - r / 2 + (Math.random() - .5) * 10;
      s.animate([{ transform: `translate3d(${x0}px,${y0}px,0) scale(.5)`, opacity: .9 }, { transform: `translate3d(${x0 - 220 * sp}px,${y0 + (Math.random() - .5) * 30}px,0) scale(1.5)`, opacity: 0 }], { duration: 700, fill: 'forwards' });
    }
    W.ropeY = (W.ropeY == null ? py : W.ropeY) + (py - (W.ropeY == null ? py : W.ropeY)) * Math.min(1, dt * 6);
    const bw = BW, bx = Math.max(24, PX + ax - 90 - bw), by = W.ropeY - 46 + Math.sin(W.t * 4.4) * 5, wav = Math.sin(W.t * 5) * 2.2;
    $('banner').style.transform = `translate(${bx + shx}px,${by}px) rotate(${wav}deg)`;
    const rx = bx + bw + 8 + shx, ry = by + 46, px = PX + ax + shx, pyy = py - 95 + ay;
    $('rope').style.transform = `translate3d(${rx}px,${ry - 2}px,0) rotate(${Math.atan2(pyy - ry, px - rx)}rad) scaleX(${Math.hypot(px - rx, pyy - ry) / 100})`;
    const ss = $('say'); if (ss.classList.contains('on')) ss.style.left = (PX + VEH[PL.v].ck[0] + shx) + 'px'; if (ss.classList.contains('on')) ss.style.top = (py - 95 + VEH[PL.v].ck[1] - (PL.P ? PL.P.head : 60) - 34) + 'px';
    if (!G || G.over) { placeGates(-1); return; }
    if (G.state === 'fly') { G.x += dt / G.dur; const x = GX0 + (GX1 - GX0) * Math.min(1, G.x); placeGates(x); [0, 1, 2].forEach(i => $('g' + i).classList.toggle('sel', i === G.lane && G.x > .2)); if (G.x >= 1) judge(); }
    else { G.wait -= dt; if (G.wait < .35) { const k = (.35 - G.wait) / .35; placeGates(GX1 - k * 900); } if (G.wait <= 0 && !G.over) nextQ(); }
  }
  let sy = null;
  $('stage').addEventListener('pointerdown', e => { if (e.target.closest('button,.ov')) return; sy = stageY(e); });
  $('stage').addEventListener('pointerup', e => { if (sy == null) return; const y = stageY(e), dy = y - sy; sy = null; if (!W.g || W.g.over) return; if (Math.abs(dy) > 70) return setLane(W.g.lane + (dy > 0 ? 1 : -1)); setLane(y < 422 ? 0 : y < 632 ? 1 : 2); });
  win.addEventListener('keydown', e => { if (!W.g) return; if (e.key === 'ArrowUp') { e.preventDefault(); setLane(W.g.lane - 1); } if (e.key === 'ArrowDown') { e.preventDefault(); setLane(W.g.lane + 1); } });
  $('quit').onclick = e => { e.stopPropagation(); fx('tap'); const G = W.g; if (G && !G.over) { G.over = true; end(); } else if (!G) API.exit(); };
  mountPlane(); ready(); win.requestAnimationFrame(tick);
  return { stop() { W.dead = true; Object.values(BG).forEach(p => p.then(us => us.forEach(u => { if (u) win.URL.revokeObjectURL(u); }))); }, W };
}

const SKY_TIX = [[3, 10], [5, 15], [10, 25]];
const SKY_STARMAX = 10;
const skyV = () => { const v = O().vil; if (!v.sky) v.sky = { k: '', n: 0 }; if (v.skyTro == null) v.skyTro = -1; return v; };
const skyFree = () => { const o = O(), c = skyV().sky; return o.inf ? 3 : Math.max(0, 3 - (c.k === today() ? c.n : 0)); };
const skyTix = () => skyV().skyT || 0;
const skyLeft = () => skyFree() + (O().inf ? 0 : skyTix());
const skyTroIdx = n => TRO.reduce((r, x, i) => n >= x[0] ? i : r, -1);
function skyFriends() {
  const seen = {}, out = [], svg = k => `<svg class="stk " viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">${DT.artH[k] || DT.art[k] || ''}</svg>`;
  friends().slice().sort((a, b) => (b.m ? 9 : b.lv || 1) - (a.m ? 9 : a.lv || 1)).forEach(f => { if (seen[f.k] || out.length >= 7) return; seen[f.k] = 1; out.push([f.k, frName(f), svg(f.k)]); });
  if (!out.length) { const k = DT.themes[O().theme].fr[0]; out.push([k, nameOf(k), svg(k)]); }
  return out;
}
function skyWords() {
  const b = curBook(), m = wmap(); let seen = b.words.filter(w => m[w[0]]);
  if (seen.length < 20) seen = seen.concat(b.words.filter(w => !m[w[0]]).slice(0, 20 - seen.length));
  return shuffle(seen);
}
let LIVE = null;
function skyApi() {
  const cs = getComputedStyle(document.documentElement), cv = k => cs.getPropertyValue(k).trim();
  return {
    friends: skyFriends(), col: { acc: [0, 1, 2, 3].map(i => cv('--a' + i)) }, slow: O().book === 'starter', words: skyWords,
    status: () => ({ free: skyFree(), tix: skyTix(), left: skyLeft(), inf: !!O().inf }),
    use() {
      const o = O(), v = skyV(); if (skyLeft() <= 0) return false;
      if (!o.inf) { if (skyFree() > 0) { if (v.sky.k !== today()) v.sky = { k: today(), n: 0 }; v.sky.n++; } else v.skyT = Math.max(0, (v.skyT || 0) - 1); }
      save(); return true;
    },
    read(w) { speak(w, RATE[O().speed]); SND.duck(1.1); },
    fx: k => SND.fx(k), wrong: w => chalWrong({ w }),
    zone(z) { const v = skyV(); if (z <= (v.skyZ || 0)) return false; v.skyZ = z; O().itemBox++; save(); return true; },
    end(n) {
      const v = skyV(), ti = skyTroIdx(n), newTro = ti > v.skyTro; if (newTro) v.skyTro = ti;
      v.skyBest = Math.max(v.skyBest || 0, n); const stars = Math.min(SKY_STARMAX, Math.floor(n / 2)); if (stars) addStars(stars);
      save(true); return { stars, ti, newTro };
    },
    music: on => SND.sky(on), rate: r => SND.rate(r), vol: k => SND.vol(k),
    exit() { if (R.name === 'sky') back(); }, shop() { if (R.name === 'sky') { back(); ACT.skyShop(); } }
  };
}
SCR.sky = {
  view() { return `<div class="scr" style="padding:0"><iframe id="skyf" title="하늘여행" style="position:fixed;left:0;top:0;width:100%;height:100%;border:0;z-index:70;background:#B5E2FF"></iframe></div>`; },
  after() {
    const f = $('#skyf'); if (!f || f.dataset.on) return; f.dataset.on = 1;
    try { if (window.Android && Android.landscape) Android.landscape(true); } catch (e) {}
    const cs = getComputedStyle(document.documentElement), vars = ['--ink', '--sub', '--paper', '--main', '--y'].map(k => `${k}:${cs.getPropertyValue(k).trim()}`).join(';');
    f.onload = () => { if (LIVE) LIVE.stop(); LIVE = RUN(f.contentWindow, f.contentDocument, skyApi()); };
    f.srcdoc = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no"><style>:root{${vars}}${SKY_CSS}</style></head><body>${SKY_HTML}</body></html>`;
  },
  leave() { if (LIVE) LIVE.stop(); LIVE = null; SND.sky(false); SND.rate(1); try { if (window.Android && Android.landscape) Android.landscape(false); } catch (e) {} }
};
ACT.skyGo = () => { if (!chalOpen()) return toast(`단어 ${CHAL_NEED}개를 만나면 열려요`); go('sky'); };
ACT.skyShop = () => { V.shopTab = 'card'; go('shop'); };
ACT.skyBuy = d => { const it = SKY_TIX.find(x => x[0] === +d.n); if (!it || !pay(it[1])) return; const v = skyV(); v.skyT = (v.skyT || 0) + it[0]; save(); SND.fx('pop'); render(); toast(`탑승권 ${it[0]}장을 샀어요 · 모두 ${v.skyT}장`); };
window.SKY = { TIX: SKY_TIX, TRO, ZONES, VEH, HEART, GATE, planeSVG, ftro, tfx: TFX, free: skyFree, tix: skyTix, left: skyLeft, v: skyV, friends: skyFriends };

})();
