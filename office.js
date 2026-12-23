import * as T from 'three'
import * as A from './pack/src/index.js'
const canvas=document.querySelector('#view'),camera=new T.OrthographicCamera(),scene=new T.Scene(),sun=new T.DirectionalLight(0xffedcf,2.2)
let renderer,objects=[],slots=[],racks=[],actor,roomGroup,lights=[],last=0
try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap}catch{}
sun.position.set(5,10,5);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11});sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.00025
scene.add(sun,new T.HemisphereLight(0xe7f5ff,0xc4cfee,1.85))
const types={desk:A.createDualScreenDesk,plant:A.createPottedCactus,duck:A.createRubberDuck,file:A.createFilingCabinet}
function rebuild(){
 if(roomGroup){scene.remove(roomGroup);roomGroup.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})}
 let n=Math.min(G.s,3),cols=n+4,rows=[4,4,5,6][n],w=cols*2,d=[7,8,9.5,11][n]
 roomGroup=[A.createGarageOffice,A.createBasicOffice,A.createFancyOffice,A.createFrontierLab][n]()
 if(n===2)roomGroup.children.splice(-5)
 scene.add(roomGroup);objects=[];slots=[];racks=[]
 for(let i=0;i<cols*rows;i++){
 let x=(i%cols-(cols-1)/2)*1.94+.08,z=(Math.floor(i/cols)-(rows-1)/2)*(d-.5)/rows+.08
 slots.push(new T.Vector3(x,.05,z))
 if(build){let tile=new T.Mesh(new T.BoxGeometry(1.84,.02,(d-.5)/rows-.09),new T.MeshBasicMaterial({color:G.grid[i]?0x294764:0x8fe8db,transparent:true,opacity:.45}));tile.position.set(x,.04,z);roomGroup.add(tile)}
 let k=G.grid[i];if(!k)continue
 let job=G.jobs.find(j=>j.slot===i),m=k==='rack'?[A.createDigitNetRack,A.createWordTagRack,A.createImageBotRack,A.createPondLLMRack][Math.min(job?.s??n,3)]():types[k]()
 if(k==='rack')racks.push(m)
 if(k==='desk'){m.scale.setScalar(.86);z-=.24}
 if(k==='duck')m.scale.setScalar(2.5)
 if(i===+Object.keys(G.grid).find(id=>G.grid[id]==='desk')){actor=A.createFounder({showProp:'none'});A.updateFounderAnimation(actor.userData.rig,'sitType',0);actor.rotation.y=Math.PI;actor.position.set(0,0,.67);m.add(actor)}
 m.position.set(x,0,z);objects[i]=m;roomGroup.add(m)
 }
 roomGroup.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=!m.material.transparent}})
 fit()
}
function point(i,y=0){let v=slots[i].clone();v.y+=y;v.project(camera);return 'left:'+((v.x+1)*50)+'%;top:'+((1-v.y)*50)+'%'}
let panX=0,panY=0,zoom=1,frame=0
const touches=new Map(),reset=document.getElementById('resetView')
function updateView(){
 panX=Math.max(-.45,Math.min(.45,panX));panY=Math.max(-.45,Math.min(.45,panY));zoom=Math.min(2.6,Math.max(.7,zoom))
 reset.hidden=!panX&&!panY&&zoom===1
 if(!frame)frame=requestAnimationFrame(()=>{frame=0;fit();document.querySelector('#pay').replaceChildren()})
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,e)}
canvas.onlostpointercapture=e=>touches.delete(e.pointerId)
canvas.onpointermove=e=>{
 let old=touches.get(e.pointerId);if(!old)return
 let other=[...touches.values()].find(t=>t.pointerId!==e.pointerId)
 if(other){let dist=t=>Math.hypot(t.clientX-other.clientX,t.clientY-other.clientY);zoom*=dist(e)/Math.max(1,dist(old))}
 else{panX+=(e.clientX-old.clientX)/canvas.clientWidth;panY+=(e.clientY-old.clientY)/canvas.clientHeight}
 touches.set(e.pointerId,e);updateView()
}
canvas.onwheel=e=>{e.preventDefault();zoom*=Math.exp(-e.deltaY*.001);updateView()}
reset.onclick=()=>{panX=panY=0;zoom=1;updateView()}
function fit(){
 let w=canvas.clientWidth,h=canvas.clientHeight;if(!h)return
 let n=Math.min(G.s,3),size=Math.max([11.4,13.6,16.3,19][n]*h/w,[9.5,11,13,15][n])
 camera.position.set(9,10,13);camera.lookAt(0,1.28+n*.15,0)
 size/=zoom;Object.assign(camera,{top:size*(.5+panY),bottom:size*(-.5+panY),left:size*w/h*(-.5-panX),right:size*w/h*(.5-panX),near:.1,far:60})
 camera.updateProjectionMatrix();camera.updateMatrixWorld()
 if(renderer){renderer.setSize(w,h,false);renderer.render(scene,camera)}else software(w,h)
 document.querySelector('#pins').innerHTML=build?slots.map((v,i)=>'<button class=pin style="'+point(i)+'" onclick="place('+i+')">'+(G.grid[i]?'·':'+')+'</button>').join(''):''
}
// Rasterise the pack on devices without WebGL using a depth buffer.
function software(w,h){
 let c=canvas.getContext('2d');if(!c)return
 w=canvas.width=w*1.5|0;h=canvas.height=h*1.5|0
 let im=c.createImageData(w,h),buf=new Float32Array(w*h).fill(9),data=im.data
 scene.updateMatrixWorld()
 scene.traverse(m=>{
 if(!m.isMesh||m.material.opacity<.4)return
 let g=m.geometry,p=g.attributes.position,idx=g.index?.array,pts=[]
 for(let i=0;i<p.count;i++){let v=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).project(camera);pts.push([(v.x+1)*w/2,(1-v.y)*h/2,v.z])}
 for(let i=0;i<(idx?.length??p.count);i+=3){
 let [[a,b,z],[d,e,f],[j,k,l]]=[0,1,2].map(t=>pts[idx?idx[i+t]:i+t]),det=(e-k)*(a-j)+(j-d)*(b-k)
 if(!det)continue
 let norm=new T.Vector3().fromBufferAttribute(g.attributes.normal,idx?idx[i]:i).transformDirection(m.matrixWorld)
 let rgb=m.material.color.clone().multiplyScalar(.52+.68*Math.max(0,norm.dot(sun.position.clone().normalize()))).convertLinearToSRGB()
 for(let y=Math.max(0,Math.ceil(Math.min(b,e,k)));y<=Math.min(h-1,Math.max(b,e,k));y++)for(let x=Math.max(0,Math.ceil(Math.min(a,d,j)));x<=Math.min(w-1,Math.max(a,d,j));x++){
 let u=((e-k)*(x-j)+(j-d)*(y-k))/det,v=((k-b)*(x-j)+(a-j)*(y-k))/det,r=1-u-v,t=y*w+x,depth=u*z+v*f+r*l
 if(u<0||v<0||r<0||depth>=buf[t])continue
 buf[t]=depth;data.set([rgb.r*255,rgb.g*255,rgb.b*255,255],4*t)
 }
 }
 })
 c.putImageData(im,0,0)
}
window.redraw=rebuild;window.pin=point
rebuild();new ResizeObserver(fit).observe(canvas)
if(renderer)renderer.setAnimationLoop(t=>{if(t-last<50||document.querySelector('dialog').open)return;last=t;A.updateFounderAnimation(actor.userData.rig,'sitType',t/1000);racks.forEach((r,i)=>A.animateServerRack(r,t/1000,i));renderer.render(scene,camera)})
