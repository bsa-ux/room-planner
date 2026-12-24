/* Units are inches. x runs left to right, y runs top to bottom, rotation is clockwise degrees. */
/* Sample catalog. w = width, d = depth, h = height (inches), p = price per pack, pk = pieces per pack. Replace with your own data. */
export const C={
 desk1:{n:'Desk 24 × 18',g:'Desks',t:'table',w:24,d:18,h:29,p:200,pk:2,sku:'DESK-S',col:{Oak:'#c49a5b',Maple:'#dfbd8b',White:'#f3f5f7'}},
 desk2:{n:'Desk 26 × 20',g:'Desks',t:'table',w:26,d:20,h:29,p:240,pk:2,sku:'DESK-M',col:{Oak:'#c49a5b',Maple:'#dfbd8b',White:'#f3f5f7'}},
 desk3:{n:'Desk 30 × 24',g:'Desks',t:'table',w:30,d:24,h:29,p:150,pk:1,sku:'DESK-L',col:{Oak:'#c49a5b',Maple:'#dfbd8b',White:'#f3f5f7'}},
 tri:{n:'Trapezoid desk',g:'Desks',t:'table',shape:'tri',w:32,d:26,h:29,p:180,pk:1,sku:'DESK-T',col:{Oak:'#c49a5b',Maple:'#dfbd8b',White:'#f3f5f7'}},
 table:{n:'Table 72 × 30',g:'Desks',t:'table',w:72,d:30,h:29,p:300,pk:1,sku:'TABLE-72',col:{Gray:'#aeb4bd',Maple:'#dfbd8b'}},
 chair:{n:'Four-leg chair',g:'Seating',t:'seat',w:18,d:19,h:30,p:200,pk:4,sku:'CHAIR-A',col:{Blue:'#1e3a5f',Red:'#c62828',Green:'#15803d',Gray:'#8b929c'}},
 stack:{n:'Stack chair',g:'Seating',t:'seat',w:18,d:19,h:31,p:180,pk:4,sku:'CHAIR-B',col:{Black:'#2a2a2a',Blue:'#1d4e89',Gray:'#5b616b'}},
 soft:{n:'Lounge seat',g:'Seating',t:'lounge',w:26,d:26,h:30,p:250,pk:1,sku:'LOUNGE',col:{Slate:'#475569',Teal:'#0f766e',Orange:'#d97706',Plum:'#9d174d'}},
 tdesk:{n:'Teacher desk',g:'Teacher',t:'table',w:60,d:30,h:29,p:500,pk:1,sku:'DESK-XL',col:{Maple:'#dfbd8b',Oak:'#c49a5b',Walnut:'#5c3a21'}},
 task:{n:'Task chair',g:'Teacher',t:'seat',staff:1,w:24,d:24,h:38,p:220,pk:1,sku:'CHAIR-T',col:{Black:'#262626',Blue:'#1e3a5f',Orange:'#b45309'}},
 cab36:{n:'Cabinet 36"',g:'Storage',t:'storage',w:36,d:20,h:36,p:280,pk:1,sku:'CAB-36',col:{Gray:'#cbd0d6',Blue:'#1e3a5f'}},
 cab48:{n:'Cabinet 48"',g:'Storage',t:'storage',w:48,d:20,h:36,p:340,pk:1,sku:'CAB-48',col:{Gray:'#cbd0d6',Blue:'#1e3a5f'}}};
export const ft=v=>{const s=v<0?'-':'';v=Math.round(Math.abs(v));const f=Math.floor(v/12),i=v%12;return s+(f?f+"'":'')+(i||!f?(f?' ':'')+i+'"':'')};
const rad=a=>a*Math.PI/180;
export const rotp=(x,y,a)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return[x*c-y*s,x*s+y*c]};
export const outline=k=>{const c=C[k],w=c.w/2,d=c.d/2;return c.shape==='tri'?[[-w,d],[-w*.3,-d],[w*.3,-d],[w,d]]:[[-w,-d],[w,-d],[w,d],[-w,d]]};
export const poly=i=>outline(i.k).map(([x,y])=>{const p=rotp(x,y,i.r);return[p[0]+i.x,p[1]+i.y]});
export const box=ps=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of ps)for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return{l:a,t:b,r:c,b:d}};
/* separating axis: penetration depth, 0 or less when apart */
export function pen(A,B){let m=1e9;for(const P of[A,B])for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];let nx=b[1]-a[1],ny=a[0]-b[0];const L=Math.hypot(nx,ny);nx/=L;ny/=L;let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const p of A){const v=p[0]*nx+p[1]*ny;a0=Math.min(a0,v);a1=Math.max(a1,v)}for(const p of B){const v=p[0]*nx+p[1]*ny;b0=Math.min(b0,v);b1=Math.max(b1,v)}const o=Math.min(a1-b0,b1-a0);if(o<m)m=o;if(m<=0)return m}return m}
export function inside(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
export function dist(x,y,P){if(inside(x,y,P))return 0;let m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const[ax,ay]=P[j],[bx,by]=P[i],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));m=Math.min(m,Math.hypot(x-ax-t*dx,y-ay-t*dy))}return m}
export const wallLen=(R,w)=>w==='N'||w==='S'?R.w:R.l;
export function zone(R,o){const s=o.pos,e=o.pos+o.w,q=o.w;return{N:[[s,0],[e,0],[e,q],[s,q]],S:[[s,R.l-q],[e,R.l-q],[e,R.l],[s,R.l]],W:[[0,s],[q,s],[q,e],[0,e]],E:[[R.w-q,s],[R.w,s],[R.w,e],[R.w-q,e]]}[o.wall]}
const EPS=.6;
export function clash(a,b,pa,pb){const A=C[a.k].t,B=C[b.k].t,d=pen(pa,pb);if(d<=EPS)return false;
 if(A==='seat'&&B==='table')return inside(a.x,a.y,pb);if(B==='seat'&&A==='table')return inside(b.x,b.y,pa);return true}
export const outside=(R,p)=>p.some(([x,y])=>x<-EPS||y<-EPS||x>R.w+EPS||y>R.l+EPS);
export function quick(R,I){const P=I.map(poly),B=P.map(p=>box([p])),over=new Set(),out=new Set(),door=new Set();const Z=R.op.filter(o=>o.t==='door').map(o=>zone(R,o));let pairs=0;
 for(let i=0;i<I.length;i++){if(outside(R,P[i]))out.add(I[i].id);if(Z.some(z=>pen(P[i],z)>EPS))door.add(I[i].id);
  for(let j=i+1;j<I.length;j++){const a=B[i],b=B[j];if(a.l>=b.r||b.l>=a.r||a.t>=b.b||b.t>=a.b)continue;if(clash(I[i],I[j],P[i],P[j])){over.add(I[i].id);over.add(I[j].id);pairs++}}}
 return{over,out,door,pairs,P,B}}
/* walk path: flood from every door through floor that has half the path width clear on all sides */
export function walk(R,I,path,Q=quick(R,I)){const st=3,r=path/2-1.5,nx=Math.floor(R.w/st),ny=Math.floor(R.l/st),free=new Uint8Array(nx*ny).fill(1),at=(i,j)=>j*nx+i;
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=(i+.5)*st,y=(j+.5)*st;if(x<r||y<r||x>R.w-r||y>R.l-r)free[at(i,j)]=0}
 Q.P.forEach((p,n)=>{const b=Q.B[n];for(let j=Math.max(0,Math.floor((b.t-r)/st));j<=Math.min(ny-1,Math.floor((b.b+r)/st));j++)for(let i=Math.max(0,Math.floor((b.l-r)/st));i<=Math.min(nx-1,Math.floor((b.r+r)/st));i++)if(free[at(i,j)]&&dist((i+.5)*st,(j+.5)*st,p)<r)free[at(i,j)]=0});
 const seen=new Uint8Array(nx*ny),q=[],doors=R.op.filter(o=>o.t==='door');
 for(const o of doors){const z=zone(R,o),b=box([z]);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=(i+.5)*st,y=(j+.5)*st;if(x>=b.l-3&&x<=b.r+3&&y>=b.t-3&&y<=b.b+3&&free[at(i,j)]&&!seen[at(i,j)]){seen[at(i,j)]=1;q.push(i,j)}}}
 for(let n=0;n<q.length;n+=2){const i=q[n],j=q[n+1];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,y=j+b;if(x>=0&&y>=0&&x<nx&&y<ny&&free[at(x,y)]&&!seen[at(x,y)]){seen[at(x,y)]=1;q.push(x,y)}}}
 const cut=new Set();if(doors.length)I.forEach((it,n)=>{const b=Q.B[n],m=path/2+11;let ok=false;for(let j=Math.max(0,Math.floor((b.t-m)/st));!ok&&j<=Math.min(ny-1,Math.floor((b.b+m)/st));j++)for(let i=Math.max(0,Math.floor((b.l-m)/st));i<=Math.min(nx-1,Math.floor((b.r+m)/st));i++)if(seen[at(i,j)]&&dist((i+.5)*st,(j+.5)*st,Q.P[n])<=m){ok=true;break}if(!ok)cut.add(it.id)});
 return{cut,seen,nx,ny,st,doors:doors.length}}
export const first=k=>Object.keys(C[k].col)[0];
/* starting layouts, drawn for a teaching wall at the top and then turned to the chosen wall */
export function layout(R,kind,n,path){const side=R.front==='E'||R.front==='W',W=side?R.l:R.w,L=side?R.w:R.l,out=[],it=(k,x,y,r=0)=>({k,x,y,r,c:first(k)});
 const turn=o=>{const{x,y}=o;let p;if(R.front==='N')p=[x,y,0];else if(R.front==='S')p=[W-x,L-y,180];else if(R.front==='E')p=[L-y,x,90];else p=[y,W-x,270];return{...o,x:p[0],y:p[1],r:(o.r+p[2])%360}};
 const Z=R.op.filter(o=>o.t==='door').map(o=>zone(R,o)),okz=g=>g.every(o=>{const p=poly(o);return!outside(R,p)&&!Z.some(z=>pen(p,z)>EPS)});
 const put=g=>{const t=g.map(turn);if(!okz(t))return false;const ps=out.map(poly);if(t.some(a=>{const pa=poly(a);return out.some((b,i)=>clash(a,b,pa,ps[i]))}))return false;out.push(...t);return true};
 if(kind!=='blank'){const teach=[it('tdesk',44,56,180),it('task',44,30,180)];put(teach)||put(teach.map(o=>({...o,x:W-o.x})));}
 let left=n;const block={rows(){const a=[];for(let i=0;i<2&&left-a.length/2>0;i++){const x=i?12:-12;a.push(it('desk1',x,10),it('chair',x,23))}return a},
  pods(){const a=[],m=Math.min(4,left);for(let i=0;i<m;i++){const x=i%2?12:-12,lo=i>1;a.push(it('desk1',x,lo?41:23,lo?0:180),it('chair',x,lo?54:10,lo?0:180))}return a},
  tables(){const a=[it('table',0,31)],m=Math.min(4,left);for(let i=0;i<m;i++){const x=i%2?18:-18,lo=i>1;a.push(it('chair',x,lo?50:12,lo?0:180))}return a}}[kind];
 if(block){const bw=kind==='tables'?72:48,bh=kind==='rows'?34:kind==='pods'?66:60,gy=kind==='rows'?14:path+2,gx=path+6,cols=Math.max(1,Math.floor((W-gx)/(bw+gx))),y0=kind==='rows'?84:78,ext=g=>Math.max(...g.flatMap(o=>poly(o).map(p=>p[1])));
  for(let y=y0;left>0&&y+30<=L;y+=bh+gy)for(let c=0;c<cols&&left>0;c++){const x=W/2+(c-(cols-1)/2)*(bw+gx),g=block();if(y+ext(g)>L-path-1)continue;const s=g.filter(o=>o.k==='chair').length;if(put(g.map(o=>({...o,x:o.x+x,y:o.y+y}))))left-=s;}
  const cuts=()=>walk(R,out.map((o,i)=>({...o,id:i})),path).cut.size,extra=g=>{const c=cuts(),n=out.length;if(!put(g))return false;if(cuts()>c){out.length=n;return false}return true};
  if(kind!=='rows')extra([it('table',W-52,30)]);
  [[34,L-11,180],[W-34,L-11,180],[W/2+110,11,0],[W/2-60,11,0]].some(p=>extra([it('cab48',...p)]))}
 return{items:out,placed:n-left}}
export function tally(I){const m={};for(const i of I)(m[i.k]??={k:i.k,n:0}).n++;const L=Object.values(m).map(x=>{const c=C[x.k],q=Math.ceil(x.n/c.pk);return{...x,q,pcs:q*c.pk,sum:q*c.p}});return{L,total:L.reduce((a,x)=>a+x.sum,0),seats:I.filter(i=>/seat|lounge/.test(C[i.k].t)&&!C[i.k].staff).length}}
