export async function startWorld(root,onExit){
const THREE=await import('three');
root.innerHTML=`
<canvas id="wCanvas"></canvas>
<div class="world-hud">
 <div class="world-top"><div class="world-chip">🌷 حديقة شوشو</div><button class="world-exit" id="wExit">✕ خروج</button></div>
 <div class="world-progress" id="wProgress">♡ 0 / 12</div>
 <div class="world-task" id="wTask">اجمعي القلوب الوردية المنتشرة بالحديقة</div>
 <div class="world-bottom"><div class="world-joy" id="wJoy"><i id="wStick"></i></div><div class="world-actions"><button id="wJump">↟ قفزة</button><button id="wHelp">؟ مساعدة</button></div></div>
 <div class="world-center" id="wIntro"><h2>حديقة شوشو 🌷</h2><p>مكان صغير إلك وحدك<br>لفّي بالحديقة واجمعي 12 قلب مضيء<br>حرّكي الدائرة لتمشي واضغطي قفزة للمرح</p><button id="wStart">ابدئي الجولة</button></div>
 <div class="world-center hidden" id="wWin"><h2>يا سلام يا شوشو! 💗</h2><p>جمعتي كل القلوب وصارت الحديقة كلها منورة<br>هاي النجوم إلك لأنك بطلة</p><button id="wAgain">جولة ثانية</button><button id="wBack" style="margin-right:7px;background:#d5c3ff">رجوع للعالم</button></div>
 <div class="world-center hidden" id="wHelpPanel"><h2>كيف نلعب؟</h2><p>حرّكي عصا التحكم لتحريك الشخصية<br>اقتربي من القلوب لتجمعيها تلقائيا<br>زر القفزة للمرح بس</p><button id="wHelpClose">تمام</button></div>
</div>`;
const $=id=>root.querySelector('#'+id),canvas=$('wCanvas');
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false,powerPreference:'low-power'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,mobile ? 0.78 : 0.95));
renderer.setSize(innerWidth,innerHeight,false);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.setClearColor(0x8cb6c5,1);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9cc9d1);scene.fog=new THREE.Fog(0x9cc9d1,42,90);
const camera=new THREE.PerspectiveCamera(52,innerWidth/innerHeight,.1,130);camera.position.set(10,11,14);camera.lookAt(0,1,0);
const hemi=new THREE.HemisphereLight(0xffe8ef,0x53775b,2.1);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe4c9,1.8);sun.position.set(-15,28,14);scene.add(sun);
const ocean=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshBasicMaterial({color:0x4f9dad}));ocean.rotation.x=-Math.PI/2;ocean.position.y=-1.8;scene.add(ocean);
const island=new THREE.Group();scene.add(island);
const base=new THREE.Mesh(new THREE.CylinderGeometry(26,29,2.6,48),new THREE.MeshStandardMaterial({color:0x927c6a,roughness:1}));base.position.y=-.7;island.add(base);
const ground=new THREE.Mesh(new THREE.CircleGeometry(26,48),new THREE.MeshStandardMaterial({color:0x8eaa79,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=.62;island.add(ground);
const path=new THREE.Mesh(new THREE.RingGeometry(4.3,5.2,48),new THREE.MeshStandardMaterial({color:0xd5bd9b,roughness:1,side:THREE.DoubleSide}));path.rotation.x=-Math.PI/2;path.position.y=.64;island.add(path);
const treeGeo=new THREE.ConeGeometry(1.45,3.2,6),treeMat=new THREE.MeshStandardMaterial({color:0x477b60,roughness:1}),trunkGeo=new THREE.CylinderGeometry(.18,.27,1.35,6),trunkMat=new THREE.MeshStandardMaterial({color:0x76513e,roughness:1});
const trees=new THREE.InstancedMesh(treeGeo,treeMat,19),trunks=new THREE.InstancedMesh(trunkGeo,trunkMat,19),dummy=new THREE.Object3D();
for(let i=0;i<19;i++){const a=i*2.399,r=14+(i%4)*2.1,x=Math.cos(a)*r,z=Math.sin(a)*r;dummy.position.set(x,2.25,z);dummy.rotation.y=a;dummy.scale.setScalar(.8+(i%3)*.12);dummy.updateMatrix();trees.setMatrixAt(i,dummy.matrix);dummy.position.set(x,1.2,z);dummy.scale.set(1,1,1);dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix)}
island.add(trees,trunks);
const flowerGeo=new THREE.SphereGeometry(.18,7,6),flowerMat=new THREE.MeshStandardMaterial({color:0xf2b2cc,roughness:.8}),flowers=new THREE.InstancedMesh(flowerGeo,flowerMat,70);
for(let i=0;i<70;i++){const a=i*2.4,r=7+(i%8)*1.1;dummy.position.set(Math.cos(a)*r,.85,Math.sin(a)*r);dummy.scale.set(.8,.48,.8);dummy.updateMatrix();flowers.setMatrixAt(i,dummy.matrix)}
island.add(flowers);
const benchMat=new THREE.MeshStandardMaterial({color:0xb88768,roughness:.85});
for(let i=0;i<3;i++){const a=i*2.094,x=Math.cos(a)*9,z=Math.sin(a)*9;const bench=new THREE.Mesh(new THREE.BoxGeometry(2,.25,.65),benchMat);bench.position.set(x,.95,z);bench.rotation.y=-a;island.add(bench);const leg1=new THREE.Mesh(new THREE.BoxGeometry(.18,.65,.2),trunkMat),leg2=leg1.clone();leg1.position.set(x-.65,.68,z);leg2.position.set(x+.65,.68,z);island.add(leg1,leg2)}
const avatar=new THREE.Group();scene.add(avatar);
const skin=new THREE.MeshStandardMaterial({color:0xe6b89e,roughness:.85}),dress=new THREE.MeshStandardMaterial({color:0xb88ccf,roughness:.9}),hair=new THREE.MeshStandardMaterial({color:0x382a36,roughness:1});
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.65,4,8),dress);body.position.y=1.2;avatar.add(body);
const head=new THREE.Mesh(new THREE.SphereGeometry(.4,12,10),skin);head.position.y=2;avatar.add(head);
const cap=new THREE.Mesh(new THREE.SphereGeometry(.43,12,8,0,Math.PI*2,0,Math.PI*.57),hair);cap.position.set(0,2.13,-.06);avatar.add(cap);
const scarf=new THREE.Mesh(new THREE.TorusGeometry(.42,.09,6,16),new THREE.MeshStandardMaterial({color:0xf1b5ce}));scarf.position.y=1.65;scarf.rotation.x=Math.PI/2;avatar.add(scarf);
const heartShape=new THREE.Shape();heartShape.moveTo(0,.34);heartShape.bezierCurveTo(-.65,.85,-1.15,.18,0,-.68);heartShape.bezierCurveTo(1.15,.18,.65,.85,0,.34);
const heartGeo=new THREE.ExtrudeGeometry(heartShape,{depth:.18,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.06,bevelThickness:.06});heartGeo.center();
const hearts=[],heartMat=new THREE.MeshStandardMaterial({color:0xff9ec7,emissive:0xb93675,emissiveIntensity:.7,roughness:.28,metalness:.08});
for(let i=0;i<12;i++){const a=i*2.4,r=8+(i%4)*3.1;const h=new THREE.Mesh(heartGeo,heartMat);h.position.set(Math.cos(a)*r,1.65+(i%3)*.35,Math.sin(a)*r);h.scale.setScalar(.58);h.rotation.y=a;island.add(h);hearts.push({mesh:h,base:h.position.y,found:false,phase:i*.8})}
const sparkleGeo=new THREE.BufferGeometry(),sparklePos=[];for(let i=0;i<110;i++)sparklePos.push((Math.random()-.5)*65,Math.random()*18+3,(Math.random()-.5)*65);sparkleGeo.setAttribute('position',new THREE.Float32BufferAttribute(sparklePos,3));const sparkles=new THREE.Points(sparkleGeo,new THREE.PointsMaterial({color:0xfff0da,size:.35,sizeAttenuation:true}));scene.add(sparkles);
let running=false,disposed=false,frame=0,found=0,joy={x:0,y:0},jump=0,last=0,rewarded=false;
const clock=new THREE.Clock();
function setProgress(){$('wProgress').textContent='♡ '+found+' / 12';$('wTask').textContent=found===12?'اكتملت الجولة — يا بطلة!':'اجمعي القلوب الوردية المنتشرة بالحديقة'}
function reset(){found=0;hearts.forEach(h=>{h.found=false;h.mesh.visible=true});setProgress();$('wWin').classList.add('hidden');$('wIntro').classList.remove('hidden');avatar.position.set(0,0,0)}
function collect(){for(const h of hearts){if(h.found)continue;const dx=avatar.position.x-h.mesh.position.x,dz=avatar.position.z-h.mesh.position.z;if(dx*dx+dz*dz<2.5){h.found=true;h.mesh.visible=false;found++;setProgress();if(found===12){$('wWin').classList.remove('hidden');running=false;if(!rewarded){rewarded=true;try{const k='shosho-world-v2',d=JSON.parse(localStorage.getItem(k)||'{}');d.stars=(d.stars||0)+12;localStorage.setItem(k,JSON.stringify(d))}catch{}}}}}}
function resize(){if(disposed)return;camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,mobile?.78:.95));renderer.setSize(innerWidth,innerHeight,false)}
window.addEventListener('resize',resize);
function animate(t){if(disposed)return;frame=requestAnimationFrame(animate);if(!running||t-last<32)return;last=t;const dt=Math.min(clock.getDelta(),.05),time=clock.elapsedTime;
if(Math.abs(joy.x)+Math.abs(joy.y)>.04){const speed=8;avatar.position.x+=joy.x*speed*dt;avatar.position.z+=joy.y*speed*dt;avatar.rotation.y=Math.atan2(joy.x,joy.y);avatar.position.x=Math.max(-23,Math.min(23,avatar.position.x));avatar.position.z=Math.max(-23,Math.min(23,avatar.position.z))}
if(jump>0){avatar.position.y=Math.sin(jump*Math.PI)*1.4;jump=Math.max(0,jump-dt*1.8)}else avatar.position.y=0;
hearts.forEach(h=>{if(!h.found){h.mesh.position.y=h.base+Math.sin(time*2.2+h.phase)*.22;h.mesh.rotation.y+=dt*.8}});
camera.position.lerp(new THREE.Vector3(avatar.position.x+10,avatar.position.y+11,avatar.position.z+14),.09);camera.lookAt(avatar.position.x,avatar.position.y+1,avatar.position.z);
renderer.render(scene,camera);collect()}
function start(){$('wIntro').classList.add('hidden');$('wWin').classList.add('hidden');running=true;clock.start();last=0}
$('wStart').onclick=start;$('wAgain').onclick=()=>{reset();start()};$('wBack').onclick=()=>{cleanup();onExit()};$('wExit').onclick=()=>{cleanup();onExit()};
$('wHelp').onclick=()=>$('wHelpPanel').classList.remove('hidden');$('wHelpClose').onclick=()=>$('wHelpPanel').classList.add('hidden');
const joyEl=$('wJoy'),stick=$('wStick');let activePointer=null;
function moveJoy(e){const r=joyEl.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,max=32,len=Math.hypot(dx,dy),scale=len>max?max/len:1;const x=dx*scale,y=dy*scale;stick.style.transform='translate('+x+'px,'+y+'px)';joy.x=x/max;joy.y=y/max}
joyEl.addEventListener('pointerdown',e=>{activePointer=e.pointerId;joyEl.setPointerCapture(activePointer);moveJoy(e)});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===activePointer)moveJoy(e)});
function stopJoy(){activePointer=null;joy.x=joy.y=0;stick.style.transform='translate(0,0)'}
joyEl.addEventListener('pointerup',stopJoy);joyEl.addEventListener('pointercancel',stopJoy);
$('wJump').onclick=()=>{if(running&&jump<=0)jump=1};
const keys={};function kd(e){keys[e.key.toLowerCase()]=true;if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase()))e.preventDefault()}function ku(e){keys[e.key.toLowerCase()]=false}
window.addEventListener('keydown',kd);window.addEventListener('keyup',ku);
const keyLoop=setInterval(()=>{if(disposed||!running)return;joy.x=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);joy.y=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);},40);
function cleanup(){if(disposed)return;disposed=true;running=false;cancelAnimationFrame(frame);clearInterval(keyLoop);window.removeEventListener('resize',resize);window.removeEventListener('keydown',kd);window.removeEventListener('keyup',ku);renderer.dispose();scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}});root.innerHTML=''}
requestAnimationFrame(animate);
}