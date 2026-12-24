const f=n=>+n.toFixed(2), P=a=>'M'+a.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z';
const area=a=>a.reduce((s,p,i)=>{const q=a[(i+1)%a.length];return s+p[0]*q[1]-q[0]*p[1]},0);
// retrait parallèle de chaque arête : joints d'épaisseur constante
function inset(a,d){ if(area(a)<0)a=[...a].reverse(); const n=a.length,L=a.map((p,i)=>{const q=a[(i+1)%n],x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y);return{p:[p[0]-y/l*d,p[1]+x/l*d],v:[x/l,y/l]}});
 return L.map((b,i)=>{const A=L[(i+n-1)%n],c=A.v[0]*b.v[1]-A.v[1]*b.v[0]; if(Math.abs(c)<.02)return b.p; const t=((b.p[0]-A.p[0])*b.v[1]-(b.p[1]-A.p[1])*b.v[0])/c;return[A.p[0]+A.v[0]*t,A.p[1]+A.v[1]*t]})}
// angles de pierre légèrement émoussés
function R(a,r){const n=a.length;return a.map((p,i)=>{const o=a[(i+n-1)%n],q=a[(i+1)%n],u=(k)=>{const l=Math.hypot(k[0]-p[0],k[1]-p[1]),t=Math.min(r,l*.42)/l;return f(p[0]+(k[0]-p[0])*t)+' '+f(p[1]+(k[1]-p[1])*t)};return(i?'L':'M')+u(o)+'Q'+f(p[0])+' '+f(p[1])+' '+u(q)}).join('')+'Z'}
const stone=(a,g,r)=>R(inset(a,g/2),r);
let uid=0;

// A — trois fermes étagées, une fenêtre rallumée
const S=.44;
function farm(h,g){const{x,y,l,r,b,t,o}=h,e=(X,d)=>y+Math.abs(X-x)*S+d;
 return{roof:P([[l,e(l,0)],[x,y],[r,e(r,0)],[r,e(r,t)],[x,y+t],[l,e(l,t)]]),
  body:P([[l+o,e(l+o,t+g)],[x,y+t+g],[r-o,e(r-o,t+g)],[r-o,b],[l+o,b]]),
  sil:P([[l,e(l,0)],[x,y],[r,e(r,0)],[r,e(r,t+g)],[r-o,e(r-o,t+g)],[r-o,b+9],[l+o,b+9],[l+o,e(l+o,t+g)],[l,e(l,t+g)]])}}
const sq=(x,y,w,h=w)=>`M${x} ${y}h${w}v${h}h${-w}Z`;
function hamlet(c,w,small){const g=small?4.5:3.2,t=small?9:7,B=112;
 const H=small?[{x:78,y:14,l:36,r:124,b:B},{x:42,y:52,l:4,r:92,b:B}]:[{x:76,y:12,l:42,r:112,b:B},{x:38,y:43,l:5,r:72,b:B},{x:88,y:62,l:58,r:124,b:B}];
 H.forEach(h=>{h.t=t;h.o=small?7:6});const F=H.map(h=>farm(h,g));let id='h'+uid++,o='';
 F.forEach((h,i)=>{const holes=small?['',sq(35,86,15)][i]:[sq(70,38,8,9)+sq(83,38,8,9),sq(33.5,65,9,10)+sq(32.5,90,11,22),sq(76,90,8,9)+sq(98,90,8,9)][i];
  const front=F.slice(i+1).map(k=>`<path d="${k.sil}" fill="#000" stroke="#000" stroke-width="${2*g}"/>`).join('');
  o+=`<mask id="${id}${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><path fill="#fff" d="M0 0h128v128H0z"/>${front}</mask><g mask="url(#${id}${i})" fill="${c}"><path d="${h.roof}"/><path fill-rule="evenodd" d="${h.body}${holes}"/></g>`});
 return o+`<path fill="${w}" d="${small?sq(35,86,15):sq(33.5,65,9,10)}"/>`}

// A bis — même dessin, fenêtre rouge Savoie (la couleur est passée par la page)
function hameau(c,w,small){return hamlet(c,w,small)}

// A ter — fenêtre rouge à croix de Savoie. Le cadre et la croix restent clairs :
// sur fond clair c'est le fond qui passe, sur fond sombre c'est le mur de la ferme.
function croix(c,w,small){const g=small?4.5:3.2,t=small?9:7,B=112;
 const clair=c==='#F8F3E6',n=small?30:17,k=small?8:3.4,m=(n-k)/2,X=(small?42:38.5)-n/2,Y=small?76:62,j=2.4,
  quatre=[0,1].map(u=>[0,1].map(v=>sq(f(X+u*(m+k)),f(Y+v*(m+k)),f(m))).join('')).join(''),trou=clair?quatre:sq(f(X-j),f(Y-j),f(n+2*j));
 const H=small?[{x:78,y:14,l:36,r:124,b:B},{x:42,y:52,l:4,r:92,b:B}]:[{x:76,y:12,l:42,r:112,b:B},{x:38,y:43,l:5,r:72,b:B},{x:88,y:62,l:58,r:124,b:B}];
 H.forEach(h=>{h.t=t;h.o=small?7:6});const F=H.map(h=>farm(h,g));let id='h'+uid++,o='';
 F.forEach((h,i)=>{const holes=small?['',trou][i]:[sq(70,38,8,9)+sq(83,38,8,9),trou+sq(33,91,11,21),sq(76,90,8,9)+sq(98,90,8,9)][i];
  const front=F.slice(i+1).map(k=>`<path d="${k.sil}" fill="#000" stroke="#000" stroke-width="${2*g}"/>`).join('');
  o+=`<mask id="${id}${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><path fill="#fff" d="M0 0h128v128H0z"/>${front}</mask><g mask="url(#${id}${i})" fill="${c}"><path d="${h.roof}"/><path fill-rule="evenodd" d="${h.body}${holes}"/></g>`});
 return o+(w===c&&clair?'':`<path fill="${w}" d="${quatre}"/>`)}

// B — le C en pierre sèche
function cstone(c,w,small){const q=(r,a)=>[64+r*Math.cos(a*Math.PI/180),64+r*Math.sin(a*Math.PI/180)],g=small?5.5:3.6,rr=small?3:2.6;
 const O=60,I=small?25:27, J=small?[-50,-100,-153,-207,-260,-310]:[-50,-84,-121,-155,-193,-231,-272,-310];
 let o='';const n=J.length-1,gold=small?1:2;
 for(let i=0;i<n;i++){const a=J[i],b=J[i+1],d=b-a,sk=(k)=>k==0||k==n?0:(k%2?2.5:-2.5);
  const A=[q(O,a+sk(i)),q(I,a-sk(i))],B=[q(O,b+sk(i+1)),q(I,b-sk(i+1))];
  if(i==0){A[0]=[103,18];A[1]=[91,45]} if(i==n-1){B[0]=[103,110];B[1]=[91,83]}
  const m1=q(O+1.2,a+d*.33),m2=q(O+.6,a+d*.68),k=q(I,i==0?a+d*.62:i==n-1?a+d*.38:a+d*.5);
  const M=43.5,split=!small&&(i==3||i==5);
  if(split){const u=q(M+1,a),v=q(M-1.5,b),x=q(M+1,(a+b)/2);[[A[0],m1,m2,B[0],v,x,u],[u,x,v,B[1],k,A[1]]].forEach(z=>o+=`<path fill="${c}" d="${stone(z,g,rr)}"/>`)}
  else o+=`<path fill="${i==gold?w:c}" d="${stone([A[0],m1,m2,B[0],B[1],k,A[1]],g,rr)}"/>`}
 return `<g transform="translate(9 0)">${o}</g>`}

// C — façade mi-crépi mi-pierre sous toit de lauze
function facade(c,w,small){const x=52,y=22,e=(X,d)=>y+Math.abs(X-x)*S+d,t=small?11:8,g=small?5:3.4,B=112;
 const roof=P([[4,e(4,0)],[x,y],[124,e(124,0)],[124,e(124,t)],[x,y+t],[4,e(4,t)]]);
 const T=X=>e(X,t+g);
 const wall=P([[13,T(13)],[x,T(x)],[59,T(59)],[55,58],[62,74],[56,92],[60,B],[43,B],[43,82],[26,82],[26,B],[13,B]]);
 const m=small?[[[59,T(59)],[86,T(86)],[88,82],[60,80],[57,62]],[[86,T(86)],[115,T(115)],[115,88],[88,82]],[[60,80],[88,82],[84,B],[58,B]],[[88,82],[115,88],[115,B],[84,B]]]
 :[[[59,T(59)],[78,T(78)],[76,62],[58,65],[55,58]],[[78,T(78)],[97,T(97)],[95,70],[76,62]],[[97,T(97)],[115,T(115)],[115,77],[95,70]],
 [[58,65],[76,62],[82,80],[60,83],[62,74]],[[76,62],[95,70],[98,85],[82,80]],[[95,70],[115,77],[115,92],[98,85]],
 [[60,83],[82,80],[79,97],[57,98],[56,92]],[[82,80],[98,85],[101,99],[79,97]],[[98,85],[115,92],[115,B],[103,B],[101,99]],[[57,98],[79,97],[83,B],[60,B]],[[79,97],[101,99],[103,B],[83,B]]];
 return `<path fill="${c}" d="${roof}"/><path fill="${w}" d="${wall}"/>`+m.map(s=>`<path fill="${c}" d="${stone(s.map(p=>[p[0]==115?115+g/2:p[0],p[1]==B?B+g/2:p[1]]),g,small?1.5:1.6)}"/>`).join('')}

// D — l'épilobe : quatre pétales, quatre sépales, stigmate en croix
function flower(c,w,small){let o='';const pet='M64 57C58 47 35 38 35 20C35 8 50 3 60 6.500Q64 8.500 68 6.500C78 3 93 8 93 20C93 38 70 47 64 57Z';
 for(let i=0;i<4;i++)o+=`<path fill="${w}" transform="rotate(${45+i*90} 64 64)" d="${pet}"/>`;
 if(!small)for(let i=0;i<4;i++)o+=`<path fill="${c}" transform="rotate(${i*90} 64 64)" d="M64 47C60 34 60 18 64 3C68 18 68 34 64 47Z"/>`;
 return o+(small?`<circle cx="64" cy="64" r="8" fill="${c}"/>`:`<path fill="${c}" d="M64 56.500C66 60 68 62 71.500 64C68 66 66 68 64 71.500C62 68 60 66 56.500 64C60 62 62 60 64 56.500Z"/>`)}

// E — le médaillon des terrasses : la ferme est découpée dans le ciel
function terr(c,w,small){const id='t'+uid++,g=small?6:3.8;
 const cur=small?[[72,62],[98,84]]:[[70,60],[86,75],[103,91]];
 const C=([l,r])=>`M-4 ${l}C24 ${l+6} 50 ${l+4} 74 ${(l+r)/2}S112 ${r-6} 132 ${r-14}`, D=([l,r],k)=>`L132 ${r-14-k}C112 ${r-6-k} 98 ${(l+r)/2-6-k} 74 ${(l+r)/2-k}S24 ${l+6-k} -4 ${l-k}Z`;
 const h=farm(small?{x:52,y:20,l:18,r:98,b:80,t:9,o:8}:{x:54,y:25,l:26,r:92,b:78,t:6.5,o:6},small?4:2.8);
 let o=`<clipPath id="${id}"><circle cx="64" cy="64" r="61"/></clipPath><mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><path fill="#fff" d="M0 0h128v128H0z"/><path d="${h.roof}${h.body}"/>${small?'':`<path fill="#fff" d="${sq(49,50,9,10)}"/>`}</mask><g clip-path="url(#${id})"><path mask="url(#${id}m)" fill="${c}" d="M-4 -4L-4 ${cur[0][0]-g}${D(cur[0],g).slice(0,0)}C24 ${cur[0][0]+6-g} 50 ${cur[0][0]+4-g} 74 ${(cur[0][0]+cur[0][1])/2-g}S112 ${cur[0][1]-6-g} 132 ${cur[0][1]-14-g}L132 -4Z"/>`;
 cur.forEach((k,i)=>{const n=cur[i+1]||[180,180];o+=`<path fill="${i==(small?0:1)?w:c}" d="${C(k)}${D(n,g)}"/>`});
 return o+'</g>'}
// F — le toit de lauze, vu de trois quarts
function lauze(c,w,small){const A=[39.5,17],B=[101,17],Cc=[126,56],D=[71.5,56],g=small?4.5:3,
 pt=(u,v)=>{const a=[A[0]+(B[0]-A[0])*u,A[1]],b=[D[0]+(Cc[0]-D[0])*u,D[1]];return[a[0]+(b[0]-a[0])*v,a[1]+(b[1]-a[1])*v]};
 const rows=small?[[0,.55,1],[0,.38,1]]:[[0,.3,.56,.8,1],[0,.17,.45,.7,1],[0,.32,.6,.84,1]],n=rows.length;let o='';
 rows.forEach((r,j)=>{for(let i=0;i<r.length-1;i++){const d=(i%2?1:-1)*(small?0:.022),a=j/n,b=(j+1)/n;
  o+=`<path fill="${(small?j==0&&i==1:j==1&&i==2)?w:c}" d="${stone([pt(r[i],a),pt(r[i+1],a),pt(r[i+1],b+(j<n-1?0:d)),pt(r[i],b+(j<n-1?0:d))],g,small?2.5:3)}"/>`}});
 const win=small?sq(28,72,14):sq(22,70,9,11)+sq(39,70,9,11);
 o+=`<path fill="${c}" d="${P([[3,56],[35,18],[64,52.4],[64,62.4],[35,28],[3,66]])}"/><path fill="${c}" fill-rule="evenodd" d="${P([[35,28+g+1.500],[61,60.500+g],[61,112],[9,112],[9,60.500+g]])}${win}"/>`;
 return o+`<path fill="${c}" fill-rule="evenodd" d="${P([[69,60],[117,60],[117,112],[61+g,112],[61+g,67],[69,67]])}${small?'':sq(76,88,12,24)+sq(97,78,9,11)}"/>`}

// G — la fenêtre de pierre ouverte sur les sommets
function fenetre(c,w,small){const g=small?5:3.4,r=small?2.5:2.6;let o='';
 const L=small?[[[12,34],[36,34],[36,72],[10,70]],[[10,70],[36,72],[36,120],[12,120]]]:[[[13,34],[38,34],[36,55],[10,52]],[[10,52],[36,55],[37,79],[14,76]],[[14,76],[37,79],[36,103],[9,101]]];
 const Q=small?[[[92,34],[116,34],[118,82],[92,80]],[[92,80],[118,82],[116,120],[92,120]]]:[[[90,34],[114,34],[118,62],[92,60]],[[92,60],[118,62],[115,83],[91,81]],[[91,81],[115,83],[119,103],[92,103]]];
 const B=small?[[[36,96],[92,96],[92,120],[36,120]]]:[[[9,101],[36,103],[52,102],[49,120],[12,120]],[[52,102],[84,102],[88,120],[49,120]],[[84,102],[119,103],[116,120],[88,120]]];
 [...L,...Q,...B].forEach(s=>o+=`<path fill="${c}" d="${stone(s,g,r)}"/>`);
 o+=`<path fill="${w}" d="${R([[5,11],[122,8],[124,30],[4,32]],2.5)}"/>`;
 const base=small?93:99;
 return o+(small?`<path fill="${c}" d="M41 ${base}V74L60 44L70 59L76 53L87 70V${base}Z"/>`:`<path fill="${c}" d="M41 ${base}V78L49.500 66L56 73L63.500 61L70.500 69.500L76 64L87 78V${base}Z"/><path fill="${c}" d="M52 62.500L63 41L74.500 60L71 64L63.500 55L56.500 67Z"/>`)}

// H — le mouton
function mouton(c,w,small){const id='m'+uid++,wool=[[52,52,19],[72,45,19],[93,51,18],[106,67,16],[98,82,16],[78,88,17],[56,85,17],[44,69,17]];
 const head='M43 40C33 36 24 40 19 49L9 64C6 69 9 75 15 76L24 77C35 77 45 68 47 57Z',ear='M40 41C47 34 58 36 62 44C55 50 46 51 40 47Z';
 let o=`<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><path fill="#fff" d="M0 0h128v128H0z"/><path d="${head}${ear}" stroke="#000" stroke-width="${small?10:7}"/></mask><g fill="${c}" mask="url(#${id})">`;
 wool.forEach(([x,y,r])=>o+=`<circle cx="${x}" cy="${y}" r="${r}"/>`);
 o+=`<path d="M48 50h56v36H48z"/></g>`;
 o+=(small?[[53,12],[88,12]]:[[50,8],[62,8],[86,8],[98,8]]).map(([x,l])=>`<path fill="${c}" d="${sq(x,96,l,20)}"/>`).join('');
 return o+`<path fill="${w}" d="${head}"/><path fill="${w}" stroke="${w}" d="${ear}"/>`+(small?'':`<circle cx="27" cy="54" r="2.800" fill="${c}"/>`)}

// I — la croix de Savoie, croisée de fenêtre sous un toit
function savoie(c,w,small){const e=(X,d)=>10+Math.abs(X-64)*S+d,t=small?12:9,g=small?5:4,k=small?7:6.5,T=t+g;
 return `<path fill="${c}" d="${P([[3,e(3,0)],[64,10],[125,e(125,0)],[125,e(125,t)],[64,10+t],[3,e(3,t)]])}"/><path fill="${w}" d="${P([[15,e(15,T)],[64-k,e(64-k,T)],[64-k,68],[15,68]])}${P([[64+k,e(64+k,T)],[113,e(113,T)],[113,68],[64+k,68]])}${P([[15,68+2*k],[64-k,68+2*k],[64-k,118],[15,118]])}${P([[64+k,68+2*k],[113,68+2*k],[113,118],[64+k,118]])}"/>`}

// J — la clé du hameau
function cle(c,w,small){const h=farm({x:64,y:4,l:small?20:24,r:small?108:104,b:small?58:54,t:small?9:7,o:small?7:6},small?4:3);
 return `<path fill="${c}" d="${h.roof}"/><path fill="${c}" fill-rule="evenodd" d="${h.body}${small?sq(55,34,18,14):sq(57,30,14,14)}"/><path fill="${w}" d="${small?`M56 62h16v22h24v13H72v8h18v13H72v6H56Z`:`M50 57.500h28v6h-8.500v25h23v10h-23v7h17v10h-17v9h-11v-61H50Z`}"/>`}
const svg=(i,s=128)=>`<svg viewBox="0 0 128 128" width="${s}" height="${s}">${i}</svg>`;
if(typeof module!='undefined')module.exports={hamlet,hameau,croix,cstone,facade,flower,terr,svg};
