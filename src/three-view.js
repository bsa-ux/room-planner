import{Scene,PerspectiveCamera,WebGLRenderer,HemisphereLight,DirectionalLight,Color,BoxGeometry,CylinderGeometry,ExtrudeGeometry,Shape,Path,PlaneGeometry,EdgesGeometry,LineSegments,LineBasicMaterial,MeshBasicMaterial,Raycaster,Plane,Vector2,LinearFilter,MeshStandardMaterial,Mesh,InstancedMesh,Matrix4,Quaternion,Euler,Vector3,Group,CanvasTexture,RepeatWrapping,SRGBColorSpace,PCFShadowMap,ACESFilmicToneMapping}from'three';
import{OrbitControls}from'three/examples/jsm/controls/OrbitControls.js';
import{RoundedBoxGeometry}from'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import{C,outline}from'./core.js';
import{floorTile,wallTile}from'./finishes.js';
export const H=108;const FR='#aeb4bb',DK='#2f3338';
let ren,scene,cam,ctl,room,host,walls=[],geo={},mat={},queued=0,R,furn,over,last='',insts=[],tex=new Map();
const g=(k,f)=>geo[k]??=f(),box=(w,h,d,r=0)=>g(`b${w},${h},${d},${r}`,()=>r?new RoundedBoxGeometry(w,h,d,3,r):new BoxGeometry(w,h,d)),cyl=(r,h,r2=r)=>g(`c${r},${h},${r2}`,()=>new CylinderGeometry(r,r2,h,16));
const m=(c,o={})=>mat[c+JSON.stringify(o)]??=new MeshStandardMaterial({color:c,roughness:.62,...o});
const metal={metalness:.55,roughness:.35};
/* each part: geometry, material, x, y(up), z, rx, ry, rz. +z is where the user sits. */
function parts(k,c){const s=C[k],w=s.w,d=s.d,h=s.h,col=s.col[c]||Object.values(s.col)[0],P=[],a=(G,M,x,y,z,rx=0,ry=0,rz=0)=>P.push([G,M,x,y,z,rx,ry,rz]);const leg=(x,z,hh,r=.7)=>a(cyl(r,hh),m(FR,metal),x,hh/2,z);
 if(s.shape==='tri'){const G=g('tri',()=>{const sh=new Shape();outline(k).forEach(([x,y],i)=>i?sh.lineTo(x,-y):sh.moveTo(x,-y));sh.closePath();const e=new ExtrudeGeometry(sh,{depth:1.1,bevelEnabled:true,bevelSize:.3,bevelThickness:.2,bevelSegments:2});e.rotateX(-Math.PI/2);return e});a(G,m(col),0,h-1.3,0);leg(-w*.38,d*.36,h-1);leg(w*.38,d*.36,h-1);leg(-w*.13,-d*.36,h-1);leg(w*.13,-d*.36,h-1)}
 else if(s.t==='table'){a(box(w,1.2,d,.5),m(col),0,h-.6,0);const x=w/2-2.2,z=d/2-2.2;if(k==='tdesk'){for(const q of[-1,1]){a(box(1.6,h-1.2,1.6),m(FR,metal),q*x,(h-1.2)/2,z);a(box(1.6,h-1.2,1.6),m(FR,metal),q*x,(h-1.2)/2,-z)}a(box(w-6,14,.7),m(col),0,h-9,-z);}
  else if(k==='table'){for(const q of[-1,1]){a(cyl(1.4,h-2),m(DK,metal),q*(w/2-12),(h-2)/2,0);a(box(2.4,1.2,d-4,.5),m(DK,metal),q*(w/2-12),.8,0)}}
  else{leg(-x,z,h-1);leg(x,z,h-1);leg(-x,-z,h-1);leg(x,-z,h-1);a(box(w-5,.8,.8),m(FR,metal),0,h-2,-z);a(box(w-7,4,d-7),m(DK),0,h-3.4,-1)}}
 else if(k==='chair'||k==='stack'){const y=k==='chair'?16:18;a(box(16.5,1,15.5,.45),m(col),0,y,-1);a(box(15.5,10,1,.45),m(col),0,y+9.5,7.6,.16);for(const q of[-1,1]){a(cyl(.45,y),m(FR,metal),q*7.4,y/2,-7.6,-.06);a(cyl(.45,y+6),m(FR,metal),q*7.4,(y+6)/2,7,.07);}a(cyl(.35,14.8),m(FR,metal),0,y*.35,-7.8,0,0,Math.PI/2)}
 else if(k==='task'){a(box(19,3,18,1.3),m(col),0,18.5,-1);a(box(17,20,2.4,1.1),m(col,{roughness:.85}),0,30,8.6,.12);a(cyl(1.1,13),m(DK),0,10.5,0);a(box(2,8,1),m(DK),0,20,8.4);for(let i=0;i<5;i++){const t=i*Math.PI*.4;a(box(11,1.2,1.6,.4),m(DK),Math.cos(t)*5.5,3,-Math.sin(t)*5.5,0,t);a(cyl(1.2,1.4),m('#151515'),Math.cos(t)*10.4,1.2,-Math.sin(t)*10.4,0,t,Math.PI/2)}}
 else if(k==='soft'){a(box(26,11,26,2.6),m(col,{roughness:.95}),0,9.5,0);a(box(26,15,7,2.6),m(col,{roughness:.95}),0,20.5,9.5);for(const q of[-1,1])for(const z of[-1,1])a(cyl(.9,4),m(DK),q*10,2,z*10)}
 else{a(box(w,h-4.6,d,.6),m('#e8eaed'),0,3.4+(h-4.6)/2,0);a(box(w+.6,1.2,d+.6,.5),m(col),0,h-.6,0);const n=k==='cab48'?3:2,dw=(w-2)/n;for(let i=0;i<n;i++){a(box(dw-.8,h-8,.6,.25),m(col),-w/2+1+dw*(i+.5),h/2+1,d/2+.2);a(cyl(.35,4),m(DK,metal),-w/2+1+dw*(i+.5)+dw*.32,h/2+4,d/2+1)}for(const q of[-1,1])for(const z of[-1,1])a(cyl(1.5,1.2),m('#1b1b1b'),q*(w/2-3),1.6,z*(d/2-3),0,0,Math.PI/2)}
 return P}
function texOf(t,rx,ry){let x=tex.get(t.canvas);if(!x){if(tex.size>40){for(const o of tex.values())o.dispose();tex.clear()}x=new CanvasTexture(t.canvas);x.wrapS=x.wrapT=RepeatWrapping;x.colorSpace=SRGBColorSpace;x.anisotropy=8;tex.set(t.canvas,x)}x.repeat.set(rx,ry);return x}
export function init(el){host=el;ren=new WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.shadowMap.enabled=true;ren.shadowMap.type=PCFShadowMap;ren.toneMapping=ACESFilmicToneMapping;ren.toneMappingExposure=1.08;ren.setPixelRatio(Math.min(2,devicePixelRatio));el.append(ren.domElement);ren.domElement.setAttribute('role','img');ren.domElement.setAttribute('aria-label','3D view of the room');
 scene=new Scene();scene.background=new Color('#e9edf2');cam=new PerspectiveCamera(34,1,4,6000);ctl=new OrbitControls(cam,ren.domElement);ctl.maxPolarAngle=Math.PI*.495;ctl.minDistance=40;ctl.addEventListener('change',draw);new ResizeObserver(size).observe(el);size()}
function size(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();draw()}
function draw(){if(!queued)queued=requestAnimationFrame(()=>{queued=0;for(const w of walls)w.o.visible=(cam.position.x-w.p[0])*w.n[0]+(cam.position.z-w.p[1])*w.n[1]>0;ren.render(scene,cam)})}
export const drawNow=()=>{cancelAnimationFrame(queued);queued=0;for(const w of walls)w.o.visible=(cam.position.x-w.p[0])*w.n[0]+(cam.position.z-w.p[1])*w.n[1]>0;ren.render(scene,cam)};
/* o: {sel:Set of ids, cover:{nx,ny,st,data}, route:[[x,y]]} */
export function build(state,o={}){const key=JSON.stringify([state.room,state.style]);if(key!==last){last=key;buildRoom(state)}buildItems(state,o);buildOver(state,o);draw()}
function buildOver(state,o){if(over){scene.remove(over);over.traverse(x=>{x.geometry?.dispose();x.material?.map?.dispose();x.material?.dispose()})}over=new Group();scene.add(over);
 for(const i of state.items)if(o.sel?.has(i.id)){const s=C[i.k],l=new LineSegments(new EdgesGeometry(new BoxGeometry(s.w+1.5,s.h+1.5,s.d+1.5)),new LineBasicMaterial({color:'#e2540f'}));l.position.set(i.x,s.h/2+.6,i.y);l.rotation.y=-i.r*Math.PI/180;over.add(l)}
 if(o.cover){const{nx,ny,st,data}=o.cover,c=document.createElement('canvas');c.width=nx;c.height=ny;const x=c.getContext('2d'),im=x.createImageData(nx,ny);for(let k=0;k<nx*ny;k++){const v=data[k];if(v)im.data.set(v===2?[34,160,84,120]:[245,140,20,165],k*4)}x.putImageData(im,0,0);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.magFilter=LinearFilter;const p=new Mesh(new PlaneGeometry(nx*st,ny*st),new MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));p.rotation.x=-Math.PI/2;p.position.set(nx*st/2,.35,ny*st/2);over.add(p)}
 if(o.route)for(let i=1;i<o.route.length;i++){const[a,b]=[o.route[i-1],o.route[i]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),g=new Mesh(new BoxGeometry(L+2,.5,2),new MeshBasicMaterial({color:'#1d4ed8'}));g.position.set((a[0]+b[0])/2,.8,(a[1]+b[1])/2);g.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);over.add(g)}}
/* picking: which piece is under the pointer, and where the pointer meets the height it was grabbed at */
const ray=new Raycaster(),V2=new Vector2(),pl=new Plane(new Vector3(0,1,0),0);
const aim=(x,y)=>{const r=ren.domElement.getBoundingClientRect();V2.set((x-r.left)/r.width*2-1,1-(y-r.top)/r.height*2);cam.updateMatrixWorld();ray.setFromCamera(V2,cam)};
export function pick(x,y){aim(x,y);const h=ray.intersectObjects(insts,false)[0];if(!h)return null;pl.constant=-h.point.y;return h.object.userData.ids[h.instanceId]}
export function floorAt(x,y){aim(x,y);const v=new Vector3();return ray.ray.intersectPlane(pl,v)?[v.x,v.z]:null}
export const enable=b=>{ctl.enabled=b};
export const canvas=()=>ren.domElement;
export function picture(){drawNow();return ren.domElement.toDataURL('image/png')}
/* one large picture for the PDF: the angle on screen when keep is true, otherwise the corner view */
export function photo(state,keep,w=1800,h=1160){const p=cam.position.clone(),t=ctl.target.clone(),f=cam.fov;ren.setPixelRatio(1);ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();build(state);if(!keep)look('corner',.86);drawNow();const u=ren.domElement.toDataURL('image/jpeg',.92);ren.setPixelRatio(Math.min(2,devicePixelRatio));cam.fov=f;cam.position.copy(p);ctl.target.copy(t);size();ctl.update();return u}
export function shots(state,styles){const p=cam.position.clone(),t=ctl.target.clone(),f=cam.fov,out=[];ren.setPixelRatio(1);ren.setSize(520,330,false);cam.aspect=520/330;cam.updateProjectionMatrix();for(const s of styles){build({...state,style:s});look('corner',.84);drawNow();out.push(ren.domElement.toDataURL('image/jpeg',.86))}last='';ren.setPixelRatio(Math.min(2,devicePixelRatio));cam.fov=f;cam.position.copy(p);ctl.target.copy(t);build(state);size();ctl.update();return out}
function buildRoom(state){R=state.room;const Y=state.style;if(room){scene.remove(room);room.traverse(o=>{if(o.userData.own)o.geometry.dispose()})}for(const l of scene.children.filter(o=>o.isLight||o.userData.t))scene.remove(l);
 room=new Group();scene.add(room);walls=[];const W=R.w,L=R.l,S=Math.max(W,L);
 scene.add(new HemisphereLight('#ffffff','#d8d2c6',2.7));const sun=new DirectionalLight('#fff4e2',2.1);sun.position.set(W*.5+S*.55,S*1.05+120,L*.5+S*.45);sun.target.position.set(W/2,0,L/2);sun.target.userData.t=1;scene.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=sc.bottom=-S*.85;sc.right=sc.top=S*.85;sc.near=10;sc.far=S*4+400;sun.shadow.bias=-.0006;sun.shadow.normalBias=.6;
 const own=(G,M,cast=0)=>{const o=new Mesh(G,M);o.userData.own=1;o.castShadow=!!cast;o.receiveShadow=true;return o};
 const ft=floorTile(Y.fp,Y.fc),rough=Y.fp==='carpet'?.98:.72,fm=new MeshStandardMaterial({map:texOf(ft,W/ft.w,L/ft.h),roughness:rough});const f=own(new PlaneGeometry(W,L),fm);f.rotation.x=-Math.PI/2;f.position.set(W/2,0,L/2);room.add(f);
 const wallMat=front=>{const w=wallTile(Y.wp,front&&Y.aw&&Y.wp!=='twotone'?Y.ac:Y.wc,Y.ac,H);return new MeshStandardMaterial({map:texOf(w,1/w.w,1/w.h),roughness:.95})},wmA=wallMat(true),wmB=wallMat(false);for(const s of'NSEW'){const len=s==='N'||s==='S'?W:L,G=new Group(),sh=new Shape();sh.moveTo(0,0);sh.lineTo(len,0);sh.lineTo(len,H);sh.lineTo(0,H);sh.closePath();
  for(const o of R.op.filter(o=>o.wall===s&&o.t!=='board')){const y0=o.t==='door'?.02:34,y1=o.t==='door'?80:84,p=new Path();p.moveTo(o.pos,y0);p.lineTo(o.pos+o.w,y0);p.lineTo(o.pos+o.w,y1);p.lineTo(o.pos,y1);p.closePath();sh.holes.push(p);const cx=o.pos+o.w/2;
   if(o.t==='door'){const d=own(box(o.w-1,79,1.8,.3),m('#8a5a36'));d.userData.own=0;d.position.set(cx,39.8,-3);const kn=own(cyl(1.1,5),m('#c8ccd1',metal));kn.userData.own=0;kn.rotation.x=Math.PI/2;kn.position.set(cx+o.w/2-4,37,-2);G.add(d,kn)}
   else{const gl=own(box(o.w,50,.5),m('#bfdcf0',{transparent:true,opacity:.45,roughness:.1}));gl.userData.own=0;gl.position.set(cx,59,-3);G.add(gl);for(const[a,b,x,y]of[[o.w,1.6,0,34],[o.w,1.6,0,84],[1.6,50,-o.w/2,59],[1.6,50,o.w/2,59],[1.2,50,0,59]]){const q=own(box(a,b,3),m('#ffffff'));q.userData.own=0;q.position.set(cx+x,y,-1.6);G.add(q)}}}
  const wall=own(new ExtrudeGeometry(sh,{depth:5,bevelEnabled:false}),s===R.front?wmA:wmB);wall.position.z=-5;G.add(wall);
  for(const o of R.op.filter(o=>o.wall===s&&o.t==='board')){const cx=o.pos+o.w/2,b=own(box(o.w-3,46,.8,.3),m('#fdfefe',{roughness:.25,emissive:'#8f9498'}));b.position.set(cx,59,.8);const fr=own(box(o.w,49,.7),m('#9aa1a9',metal));fr.position.set(cx,59,.4);const tr=own(box(o.w*.6,1,3),m('#9aa1a9',metal));tr.position.set(cx,35,1.6);for(const q of[b,fr,tr]){q.userData.own=0;G.add(q)}}
  /* local x runs along the wall as drawn in the plan, local +z points into the room */
  const M=new Matrix4(),v=(a,b,c)=>new Vector3(a,b,c),up=v(0,1,0);let ax,az,o;if(s==='N'){ax=v(1,0,0);az=v(0,0,1);o=v(0,0,0)}else if(s==='S'){ax=v(1,0,0);az=v(0,0,-1);o=v(0,0,L)}else if(s==='W'){ax=v(0,0,1);az=v(1,0,0);o=v(0,0,0)}else{ax=v(0,0,1);az=v(-1,0,0);o=v(W,0,0)}M.makeBasis(ax,up,az).setPosition(o);G.applyMatrix4(M);
  room.add(G);walls.push({o:G,n:[az.x,az.z],p:[o.x,o.z]})}}
function buildItems(state){if(furn){scene.remove(furn);for(const o of furn.children)o.dispose()}furn=new Group();scene.add(furn);insts=[];const inst=new Map(),e=new Euler(),q=new Quaternion(),one=new Vector3(1,1,1);
 for(const it of state.items){const B=new Matrix4().compose(new Vector3(it.x,0,it.y),new Quaternion().setFromEuler(new Euler(0,-it.r*Math.PI/180,0)),one);for(const[G,M,x,y,z,rx,ry,rz]of parts(it.k,it.c)){const key=G.uuid+M.uuid;let a=inst.get(key);if(!a)inst.set(key,a={G,M,l:[],ids:[]});a.ids.push(it.id);a.l.push(B.clone().multiply(new Matrix4().compose(new Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)).clone(),one)))}}
 for(const{G,M,l,ids}of inst.values()){const o=new InstancedMesh(G,M,l.length);l.forEach((x,i)=>o.setMatrixAt(i,x));o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.userData.ids=ids;insts.push(o);furn.add(o)}}
export function look(v,near=1){const W=R.w,L=R.l,S=Math.max(W,L),T=[W/2,18,L/2];let p;const f=R.front;
 if(v==='above')p=[W/2,S*2.1,L/2+.5];
 else if(v==='seat'){const y=46;p={N:[W/2,y,L-24],S:[W/2,y,24],E:[24,y,L/2],W:[W-24,y,L/2]}[f];T.splice(0,3,...{N:[W/2,40,0],S:[W/2,40,L],E:[W,40,L/2],W:[0,40,L/2]}[f])}
 else if(v==='front'){const y=66;p={N:[W/2,y,14],S:[W/2,y,L-14],E:[W-14,y,L/2],W:[14,y,L/2]}[f];T.splice(0,3,...{N:[W/2,28,L*.8],S:[W/2,28,L*.2],E:[W*.2,28,L/2],W:[W*.8,28,L/2]}[f])}
 else{const k=near*S*1.22*Math.max(1,1.2/cam.aspect);p={N:[W/2+k*.62,k*.85,L/2+k*1.02],S:[W/2-k*.62,k*.85,L/2-k*1.02],E:[W/2-k*1.02,k*.85,L/2+k*.62],W:[W/2+k*1.02,k*.85,L/2+k*.62]}[f]}
 cam.fov=v==='seat'||v==='front'?58:34;cam.updateProjectionMatrix();cam.position.set(...p);ctl.target.set(...T);ctl.update();draw()}
export const info=()=>({calls:ren?.info.render.calls,tri:ren?.info.render.triangles});
