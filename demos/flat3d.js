/* The fake flat. Written by Claude Opus 5.6 for Day 3, using three.js 0.159.0 (MIT licence, three-LICENSE.txt).
   Works offline. A box with class "flat3d" gets the live model; if WebGL isn't there, its still pictures stay.
   data-night: evening, lamp on. A click on the slide (.d3-turn gets "on") turns the set round. */
(function(){
"use strict";
var T=window.THREE, calm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
function paint(w,h,f){var c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);var t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function build(night){
  var g=new T.Group(), R=rnd(7);
  var mat=function(c,o){return new T.MeshStandardMaterial(Object.assign({color:c,roughness:.85},o||{}))};
  var add=function(geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(p||g).add(o);return o};
  var box=function(w,h,d,c,x,y,z,p){return add(new T.BoxGeometry(w,h,d),c.isMaterial?c:mat(c),x,y,z,p)};
  // a soft-edged box, for things you could sit on
  var soft=function(w,h,d,r,c,x,y,z,p){var s=new T.Shape(),a=w/2-r,b=d/2-r;s.moveTo(-a,-b-r);s.lineTo(a,-b-r);s.absarc(a,-b,r,-Math.PI/2,0);s.lineTo(a+r,b);s.absarc(a,b,r,0,Math.PI/2);s.lineTo(-a,b+r);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.lineTo(-a-r,-b);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5);
    var k=Math.min(r,h/2)*.6,e=new T.ExtrudeGeometry(s,{depth:h-2*k,bevelEnabled:true,bevelSize:k*.6,bevelThickness:k,bevelSegments:4,curveSegments:8});e.rotateX(-Math.PI/2);e.translate(0,-h/2+k,0);return add(e,c.isMaterial?c:mat(c),x,y,z,p)};
  var ply=paint(512,512,function(c){c.fillStyle="#D9B27C";c.fillRect(0,0,512,512);for(var i=0;i<150;i++){c.strokeStyle="rgba("+(R()>.5?"150,100,50":"240,210,160")+","+(.08+R()*.2)+")";c.lineWidth=1+R()*3;var y=R()*512;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(170,y+R()*26-13,340,y+R()*26-13,512,y);c.stroke()}
    [[120,170],[390,360]].forEach(function(k){for(var q=5;q>0;q--){c.strokeStyle="rgba(120,75,35,.5)";c.lineWidth=2;c.beginPath();c.ellipse(k[0],k[1],q*6,q*3,0,0,7);c.stroke()}})});
  var wood=mat("#fff",{map:ply}), stud=mat("#C4935A"), cream=mat(night?"#E4EAF6":"#F5F8FD"), oak=mat("#B98552");
  // the turntable
  add(new T.CylinderGeometry(5.7,5.7,.3,96),mat("#0B1A4A"),0,-.4,0).castShadow=false;
  add(new T.CylinderGeometry(5.72,5.72,.07,96,1,true),mat("#A9BEEA"),0,-.32,0).castShadow=false;
  // floorboards
  var fl=paint(1024,768,function(c,w,h){for(var r=0;r<9;r++)for(var k=-1;k<4;k++){var x=k*300+(r%2)*150;c.fillStyle=["#C99763","#C28E5A","#D0A06D","#BC8853"][Math.floor(R()*4)];c.fillRect(x,r*h/9,298,h/9-3)}});
  box(7.6,.22,5.4,mat("#fff",{map:fl,roughness:.6}),0,-.13,0);
  // back wall, with a hole for the window. Plaster in front, plywood behind
  var H=4.2, wall=function(w,h,x,y){box(w,h,.06,cream,x,y,-2.6);box(w,h,.05,wood,x,y,-2.66)};
  wall(3.92,H,-1.84,H/2);wall(1.12,H,3.24,H/2);wall(2.6,1.15,1.4,.575);wall(2.6,.85,1.4,H-.425);
  // left wall
  box(.06,H,5.2,cream,-3.77,H/2,0);box(.05,H,5.2,wood,-3.83,H/2,0);
  box(7.5,.2,.05,"#fff",0,.08,-2.55);box(.05,.2,5.1,"#fff",-3.72,.08,0);
  // window
  [[1.4,1.13,2.8,.1],[1.4,3.37,2.8,.1],[.05,2.25,.1,2.3],[2.75,2.25,.1,2.3],[1.4,2.25,.07,2.2],[1.4,2.25,2.7,.06]].forEach(function(q){box(q[2],q[3],.16,"#fff",q[0],q[1],-2.58)});
  box(2.9,.08,.4,"#fff",1.4,1.07,-2.42);
  // the view is a picture on a board
  var view=paint(1024,768,function(c,w,h){var s=c.createLinearGradient(0,0,0,h);if(night){s.addColorStop(0,"#0B1A3A");s.addColorStop(1,"#3A4C86")}else{s.addColorStop(0,"#6DB9F2");s.addColorStop(1,"#DDF1FF")}c.fillStyle=s;c.fillRect(0,0,w,h);
    c.fillStyle=night?"#FFF4D0":"#FFE27A";c.beginPath();c.arc(760,190,66,0,7);c.fill();if(night)for(var i=0;i<60;i++)c.fillRect(R()*w,R()*380,3,3);
    c.fillStyle=night?"#1D3158":"#8CC79A";c.beginPath();c.moveTo(0,560);c.quadraticCurveTo(300,430,620,540);c.quadraticCurveTo(840,600,1024,500);c.lineTo(1024,768);c.lineTo(0,768);c.fill();
    c.fillStyle=night?"#2B3E6B":"#fff";c.fillRect(230,330,330,250);c.fillStyle=night?"#22335A":"#A6482A";c.beginPath();c.moveTo(200,335);c.lineTo(395,220);c.lineTo(590,335);c.fill();
    c.fillStyle=night?"#FFD680":"#5C86B8";for(var a=0;a<4;a++)for(var b=0;b<3;b++)c.fillRect(262+a*72,360+b*66,42,42)});
  var vb=new T.Mesh(new T.PlaneGeometry(3.6,2.9),new T.MeshBasicMaterial({map:view}));vb.position.set(1.4,2.3,-3.3);g.add(vb);
  box(3.6,2.9,.04,"#B9A78A",1.4,2.3,-3.33);
  // curtains
  [-.28,3.08].forEach(function(x){for(var i=0;i<5;i++)add(new T.CylinderGeometry(.09,.1,2.75,14),mat("#2F55A8"),x-.26+i*.13,2.12,-2.38)});
  var rod=add(new T.CylinderGeometry(.035,.035,4.1,12),mat("#0B1A4A"),1.4,3.55,-2.38);rod.rotation.z=Math.PI/2;
  // bed
  box(2.5,.34,4,oak,-2.2,.28,-.5);box(2.6,1.45,.14,oak,-2.2,.75,-2.45);
  soft(2.4,.42,3.8,.16,"#FFFFFF",-2.2,.62,-.48);soft(2.54,.3,2.65,.16,"#D3DEF5",-2.2,.8,.16);soft(2.56,.16,.6,.1,"#fff",-2.2,.93,-1);
  [-2.75,-1.62].forEach(function(x){var p=soft(.98,.3,.62,.16,"#fff",x,1.02,-1.85);p.rotation.x=.42});
  var cu=soft(.6,.24,.5,.14,"#A9BEEA",-2.2,1.12,-1.45);cu.rotation.x=.7;
  // bedside table and lamp
  box(.75,.66,.62,oak,-.42,.33,-2.1);box(.6,.04,.02,"#7A5332",-.42,.42,-1.78);
  add(new T.CylinderGeometry(.15,.2,.08,24),mat("#0B1A4A"),-.42,.7,-2.1);add(new T.CylinderGeometry(.03,.03,.5,12),mat("#0B1A4A"),-.42,.95,-2.1);
  add(new T.CylinderGeometry(.19,.31,.4,32,1,true),mat("#FFE9C0",{side:T.DoubleSide,emissive:night?"#FFB347":"#000",emissiveIntensity:night?1.5:0}),-.42,1.32,-2.1).castShadow=false;
  // rug, desk, chair, laptop
  var rug=add(new T.CylinderGeometry(1.3,1.3,.03,64),mat("#A9BEEA"),.75,0,.75);rug.scale.set(1.15,1,.9);var r2=add(new T.CylinderGeometry(1.02,1.02,.035,64),mat("#FFFFFF"),.75,.002,.75);r2.scale.set(1.15,1,.9);
  box(2.05,.09,.95,oak,2.55,1.02,-1.75);[[1.62,-2.12],[3.48,-2.12],[1.62,-1.38],[3.48,-1.38]].forEach(function(q){box(.08,1,.08,oak,q[0],.5,q[1])});
  box(.72,.03,.48,"#B3BFDB",2.45,1.08,-1.65);var sc=box(.72,.48,.03,"#B3BFDB",2.45,1.32,-1.94);sc.rotation.x=-.2;var sp=box(.65,.41,.01,mat("#D3DEF5",{emissive:"#5AA0F0",emissiveIntensity:night?.9:.25}),2.45,1.32,-1.92);sp.rotation.x=-.2;
  box(.72,.09,.7,"#fff",2.35,.62,-.75);box(.72,.8,.08,"#fff",2.35,1.05,-.42);[[2.05,-1.04],[2.65,-1.04],[2.05,-.46],[2.65,-.46]].forEach(function(q){box(.06,.6,.06,oak,q[0],.3,q[1])});
  // a picture on the left wall
  var art=paint(300,380,function(c,w,h){c.fillStyle="#FFFFFF";c.fillRect(0,0,w,h);c.fillStyle="#A9BEEA";c.beginPath();c.arc(150,150,72,0,7);c.fill();c.fillStyle="#2F55A8";c.fillRect(40,215,220,42);c.fillStyle="#0B1A4A";c.font="700 36px Arial";c.textAlign="center";c.fillText("HOME",150,320)});
  box(.06,1.45,1.15,"#0B1A4A",-3.7,2.6,.2);var ap=new T.Mesh(new T.PlaneGeometry(1.03,1.33),mat("#fff",{map:art}));ap.position.set(-3.665,2.6,.2);ap.rotation.y=Math.PI/2;g.add(ap);
  // the plant is a flat cut-out on a stick
  var plant=paint(400,800,function(c){c.fillStyle="#C8653F";c.beginPath();c.moveTo(120,620);c.lineTo(280,620);c.lineTo(256,790);c.lineTo(144,790);c.fill();[[-60,300],[-34,190],[-10,110],[16,130],[40,210],[64,320]].forEach(function(q,i){c.save();c.translate(200,630);c.rotate(q[0]*Math.PI/180);c.fillStyle=i%2?"#2E7D5B":"#4E9A68";c.beginPath();c.ellipse(0,-(630-q[1])/2,42,(630-q[1])/2,0,0,7);c.fill();c.restore()})});
  var pl=new T.Mesh(new T.PlaneGeometry(1.1,2.2),mat("#fff",{map:plant,alphaTest:.5}));pl.position.set(3.2,1.08,.95);pl.castShadow=true;g.add(pl);
  var pb=new T.Mesh(new T.PlaneGeometry(1.1,2.2),mat("#C9A877",{alphaMap:null,map:plant,alphaTest:.5,emissive:"#C9A877",emissiveIntensity:.55}));pb.position.set(3.2,1.08,.93);pb.rotation.y=Math.PI;pb.scale.x=1;g.add(pb);
  var st=box(.07,1.5,.07,stud,3.2,.66,.66);st.rotation.x=.38;
  // ---- behind: what the photo never shows ----
  [-3.6,-2.2,-.75,3.5].forEach(function(x){box(.13,H,.16,stud,x,H/2,-2.78)});box(7.5,.13,.16,stud,0,.07,-2.78);box(7.5,.13,.16,stud,0,H-.07,-2.78);
  [-2,-.2,1.6].forEach(function(z){box(.16,H,.13,stud,-3.95,H/2,z)});
  [-2.9,-.75,3.25].forEach(function(x){var b=box(.12,3.7,.12,stud,x,1.6,-3.5);b.rotation.x=.46;box(.14,.12,1.7,stud,x,-.05,-3.5)});
  var bag=mat("#8C7B5C");[[-2.9,0],[-.75,0],[3.25,0]].forEach(function(q){soft(.85,.3,.5,.2,bag,q[0],.12,-4.15);var b=soft(.8,.28,.48,.2,bag,q[0]+.05,.38,-4.12);b.rotation.y=.25});
  box(.1,3.6,.1,stud,.0,1.6,-3.42);box(.1,3.6,.1,stud,2.8,1.6,-3.42);
  var sign=function(w,h,f,x,y,z,ry,bg){var t=paint(1024,Math.round(1024*h/w),function(c,W,Hh){if(bg){c.fillStyle=bg;c.fillRect(0,0,W,Hh)}f(c,W,Hh)});var m=new T.Mesh(new T.PlaneGeometry(w,h),mat("#fff",{map:t,transparent:!bg}));m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
  sign(1.25,.83,function(c,W,h){c.fillStyle="#A6482A";c.font="800 250px Arial";c.textAlign="center";c.fillText("DO NOT",W/2,270);c.fillText("LEAN",W/2,540)},-1.47,2.95,-2.7,Math.PI);
  sign(2.5,1.0,function(c,W,h){c.fillStyle="#0B1A4A";c.font="800 170px Arial";c.textAlign="center";c.fillText("VIEW",W/2,180);c.font="600 100px Arial";c.fillText("this way up",W/2,320)},1.4,2.5,-3.36,Math.PI);
  // the sun is a lamp on a stand
  var L=new T.Group();L.position.set(2.95,0,-4.35);g.add(L);
  [0,2.1,4.2].forEach(function(a){var q=box(.05,1.3,.05,"#222",Math.sin(a)*.32,.45,Math.cos(a)*.32,L);q.rotation.set(-Math.cos(a)*.5,0,Math.sin(a)*.5)});
  add(new T.CylinderGeometry(.03,.03,2.4,10),mat("#222"),0,2,0,L);
  var hd=new T.Group();hd.position.set(0,3.2,0);hd.rotation.y=.35;L.add(hd);var can=add(new T.CylinderGeometry(.3,.42,.6,28,1,true),mat("#222",{side:T.DoubleSide}),0,0,0,hd);can.rotation.x=Math.PI/2;
  var bulb=add(new T.SphereGeometry(.24,24,16),new T.MeshBasicMaterial({color:night?"#44506A":"#FFF1B8"}),0,0,.12,hd);bulb.castShadow=false;
  var sg=sign(.8,.42,function(c,W,h){c.fillStyle="#0B1A4A";c.font="800 330px Arial";c.textAlign="center";c.fillText("SUN",W/2,390)},0,2.3,-.1,Math.PI,"#A9BEEA");L.add(sg);
  // the only real resident
  var cat=new T.Group();cat.position.set(1.05,-.02,-4.25);cat.rotation.y=Math.PI;cat.scale.setScalar(1.35);g.add(cat);var fur=mat("#E08A3C"),wh=mat("#FFFFFF"),dk=new T.MeshBasicMaterial({color:"#1B1B1B"});
  var ball=function(r,m,x,y,z,sx,sy,sz){var o=add(new T.SphereGeometry(r,24,18),m,x,y,z,cat);o.scale.set(sx||1,sy||1,sz||1);return o};
  ball(.33,fur,0,.32,0,.95,1.05,.9);ball(.2,wh,0,.3,.2,.8,1.1,.6);ball(.25,fur,0,.78,.08,1.08,.95,.95);ball(.09,wh,0,.71,.29,1.3,.8,.7);ball(.028,mat("#D9667B"),0,.755,.355);
  [-.1,.1].forEach(function(x){ball(.035,dk,x,.82,.3,.8,1.2,.6);var e=add(new T.ConeGeometry(.09,.17,4),fur,x*1.55,1.02,.05,cat);e.rotation.z=-x*2;ball(.085,wh,x*1.1,.06,.27,1,.7,1.3)});
  var tail=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.2,.1,-.15),new T.Vector3(.55,.1,-.05),new T.Vector3(.68,.28,.05),new T.Vector3(.6,.5,.05)]),24,.06,10),fur);tail.castShadow=true;cat.add(tail);
  if(night){var p=new T.PointLight("#FFB765",26,9,1.7);p.position.set(-.42,1.5,-1.75);p.castShadow=true;p.shadow.mapSize.set(1024,1024);p.shadow.bias=-.004;g.add(p);var q=new T.PointLight("#8FC0FF",2.2,3);q.position.set(2.45,1.5,-1.3);g.add(q)}
  return g}
var FRONT=-.42, BACK=Math.PI-.3;
function mount(el){
  if(!T)return; var r; try{r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})}catch(e){return}
  var night=el.hasAttribute("data-night"), w=el.clientWidth||1080, h=el.clientHeight||760, still=el.getAttribute("data-angle");
  var s=new T.Scene();s.background=new T.Color(night?"#0B1A4A":"#EAF0FA");
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=night?1.05:1.12;
  r.setPixelRatio(1.5);r.setSize(w,h,false);
  s.add(new T.HemisphereLight(night?"#6F8FD0":"#FFFFFF",night?"#1A2238":"#D8C3A6",night?.75:1.9));
  var d=new T.DirectionalLight(night?"#9DB8F0":"#FFF0D6",night?.55:2.6);d.position.set(5.5,9,9);d.castShadow=true;d.shadow.mapSize.set(2048,2048);var k=d.shadow.camera;k.left=k.bottom=-8;k.right=k.top=8;k.far=30;d.shadow.bias=-.0006;d.shadow.normalBias=.03;s.add(d);
  var c=new T.PerspectiveCamera(27,w/h,.1,80);c.position.set(0,5.3,18.6);c.lookAt(0,1.12,0);
  var g=build(night);s.add(g);var a=still!==null?+still:FRONT, from=a,to=a,t0=0,sec=slide(el),turn=sec&&sec.querySelector(".d3-turn"),was=false,run=0;
  function draw(){g.rotation.y=a;r.render(s,c)}
  draw();if(r.getContext().isContextLost())return;r.domElement.className="flat3d-live";el.appendChild(r.domElement);el.classList.add("live");
  if(still!==null)return;
  function frame(t){run=0;if(!sec||!sec.hasAttribute("data-deck-active"))return;
    var on=!!(turn&&turn.classList.contains("on"));
    if(on!==was){was=on;from=a;to=on?BACK:FRONT;t0=t}
    if(calm){a=to}else{var u=Math.min(1,(t-t0)/(on||t0?5200:1)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;a=from+(to-from)*e;if(u===1)a=to+Math.sin((t-t0-5200)/2600)*.12}
    draw();if(!calm)run=requestAnimationFrame(frame)}
  function wake(){if(!run)run=requestAnimationFrame(frame)}
  new MutationObserver(wake).observe(sec,{attributes:true});if(turn)new MutationObserver(wake).observe(turn,{attributes:true,attributeFilter:["class"]});wake()}
function slide(el){return el.closest("section")}
// built when its slide first opens, so the rest of the deck stays quick
function ready(el){var s=slide(el);if(el.getAttribute("data-angle")!==null||!s||!el.closest("deck-stage"))return mount(el);
  var o=new MutationObserver(go);function go(){if(s.hasAttribute("data-deck-active")){o.disconnect();mount(el)}}o.observe(s,{attributes:true});go()}
document.querySelectorAll(".flat3d").forEach(ready);
})();
