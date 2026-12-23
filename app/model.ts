import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {rows,headroom,shelfHeight,type Book} from './books'

export function mount(canvas:HTMLCanvasElement,open:(b?:Book)=>void){
 const context=canvas.getContext("webgl2",{antialias:true,alpha:true})
 if(!context)throw Error("WebGL unavailable")
 const renderer=new T.WebGLRenderer({canvas,context,antialias:true,alpha:true})
 renderer.setSize(2600,shelfHeight*5,false)
 renderer.shadowMap.enabled=true
 renderer.shadowMap.autoUpdate=false
 renderer.shadowMap.needsUpdate=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-260,260,54+headroom,-54,1,1600)
 cam.position.set(0,0,800)
 const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pm.fromScene(room)
 scene.environment=env.texture;scene.environmentIntensity=.43
 pm.dispose();room.dispose()
 const light=new T.DirectionalLight(0xffedd6,2.15)
 light.position.set(-250,470,300);light.castShadow=true
 Object.assign(light.shadow.camera,{left:-340,right:340,bottom:-240,top:240,near:10,far:1100})
 light.shadow.mapSize.set(2048,2048);light.shadow.normalBias=.15;light.shadow.bias=-.00009
 scene.add(light,new T.HemisphereLight(0xfff9ef,0xccaa91,.54))
 const root=new T.Group();scene.add(root)
 const mats=new Map<string,T.MeshStandardMaterial>(),textures:T.Texture[]=[]
 function paint(color:string,metal=0){
  if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,metalness:metal,roughness:metal?.26:.73}))
  return mats.get(color)!
 }
 function fabric(vertical:boolean,fur=false){
  const c=document.createElement('canvas');c.width=c.height=512
  const ctx=c.getContext('2d')!,data=ctx.createImageData(512,512)
  for(let i=0;i<512*512;i++){
   const x=vertical?i%512:i>>9,y=vertical?i>>9:i%512
   const t=x+3*Math.sin(y*.024+x*.03)+1.8*Math.sin(y*.006+x*.13)
   const v=fur?150+Math.random()*92:80+9*Math.sin(t*.33)+6*Math.sin(t*1.75)+7*Math.sin(t*.073)+23*(Math.random()-.5)
   data.data.set([v,v*(fur?.83:.65),v*(fur?.65:.45),255],i*4)
  }
  ctx.putImageData(data,0,0)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;textures.push(map)
  return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:fur?.55:.12,roughness:fur?1:.52})
 }
 const wood=fabric(false),post=fabric(true),fur=fabric(false,true)
 const sphere=new T.SphereGeometry(1,32,20)
 type Finish=string|T.MeshStandardMaterial
 let parent:T.Group=root
 function shape(g:T.BufferGeometry,x:number,y:number,z:number,m:Finish){
  const o=new T.Mesh(g,typeof m==='string'?paint(m):m)
  o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o
 }
 function box(x:number,y:number,z:number,w:number,h:number,d:number,m:Finish,r=.24){
  return shape(new RoundedBoxGeometry(w,h,d,2,r),x,y,z,m)
 }
 function oval(x:number,y:number,z:number,w:number,h:number,d:number,m:Finish){
  const o=shape(sphere,x,y,z,m);o.scale.set(w,h,d);return o
 }
 function tube(x:number,y:number,z:number,a:number,b:number,h:number,m:Finish){
  return shape(new T.CylinderGeometry(a,b,h,36),x,y,z,m)
 }
 const ink='#191715',cream='#f3e6cf',gold=paint('#eac16a',.92)
 for(const y of [-40,40])box(0,y,0,496,4,75,wood,.5)
 for(const x of [-245,-147,-49,49,147,245]){
  for(const z of [-34,34])box(x,0,z,5,76,6,post,.42)
 }
 const volumes:{mesh:T.Group,book:Book,base:number}[]=[]
 function interactive(book:Book,x:number,y:number,z:number){
  parent=new T.Group()
  root.add(parent)
  parent.position.set(x,y,z)
  volumes.push({mesh:parent,book,base:z})
 }
 for(const row of rows){
  row.forEach(({book,color,x,y,width:w,height:h,upright},i)=>{
   interactive(book,x,y,8+[1,4,0,3,2,5][i])
   if(upright)parent.rotation.z=-Math.PI/2
   const cx=0,cy=0,z=0
   box(cx,cy,z,w-.85,h-.68,39,['#e6d7bd','#f1e8d2','#d8c8ab'][i%3],.1)
   for(const sign of [-1,1])box(cx,cy+sign*(h/2-.2),z,w,.4,42,color)
   const spine=box(cx,cy,z+20.5,w,h,2,color,.72)
   // Draw in model units so lettering keeps its proportions on every binding.
   const c=document.createElement('canvas')
   const width=w-1,height=h-.75
   c.width=Math.round(width*16);c.height=Math.round(height*16)
   const ctx=c.getContext('2d')!
   ctx.scale(c.width/width,c.height/height)
   ctx.fillStyle=color;ctx.fillRect(0,0,width,height)
   const lightCover=['#e8dfcc','#fbf7ed','#e7a32d','#c78c5a'].includes(color)
   const lettering=lightCover?'#30241d':i%2?'#fff5da':'#f4d49a'
   const shade=ctx.createLinearGradient(0,0,0,height)
   shade.addColorStop(0,'#0006');shade.addColorStop(.12,'#fff2')
   shade.addColorStop(.46,'#fff0');shade.addColorStop(.87,'#0001');shade.addColorStop(1,'#0007')
   ctx.fillStyle=shade;ctx.fillRect(0,0,width,height)
   ctx.fillStyle=lettering
   ctx.textBaseline='middle';ctx.textAlign='center'
   const face=i%3===1?'bold 1px Arial':'bold 1px Georgia'
   ctx.font=face.replace('1px','100px')
   const measure=(line:string)=>ctx.measureText(line).width/100
   const title=i%3===0?book.title.toUpperCase():book.title
   let lines=[title]
   if(measure(title)*4.4>width-9){
    const words=title.split(' ')
    let best=Infinity
    for(let j=1;j<words.length;j++){
     const pair=[words.slice(0,j).join(' '),words.slice(j).join(' ')]
     const cost=Math.max(...pair.map(measure))
     if(cost<best){lines=pair;best=cost}
    }
   }
   const size=Math.min(5.2,height*.82/lines.length,(width-9)/Math.max(...lines.map(measure)))
   ctx.font=face.replace('1px',size+'px')
   lines.forEach((line,n)=>ctx.fillText(line,width/2,height/2+(n-(lines.length-1)/2)*size*1.06))
   if(i%2===0){
    for(const x of [2,width-2])ctx.fillRect(x,1,.22,height-2)
   }else{
    ctx.beginPath();ctx.arc(width-2,height/2,.68,0,Math.PI*2);ctx.fill()
   }
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;textures.push(map)
   const label=shape(new T.PlaneGeometry(width,height),cx,cy,z+21.52,new T.MeshStandardMaterial({map}))
   label.castShadow=false
   spine.add(label);label.position.set(0,0,1.02)
  })
  parent=root
 }
 // Seated teddy. Keep the muzzle, eyes and ears on the same tilted head.
 interactive({title:"Teddy",author:""},0,0,0)
 const teddy=parent
 const caramel='#b78256', plush='#efce9f'
 oval(0,-19,1,17,20,14,fur)
 oval(0,-22,11,10,12,5,plush)
 for(const s of [-1,1]){
  oval(s*12,-30,14,9,8,12,fur)
  oval(s*12,-30,23,6.1,6.1,3,cream)
 }
 oval(-16,-18,8,6.2,12,7,fur).rotation.z=-.5
 parent=new T.Group()
 teddy.add(parent)
 parent.position.set(-1.5,2,6)
 parent.rotation.set(-.20,.25,.22)
 oval(0,0,0,16,14,13.5,fur)
 for(const side of [-1,1]){
  oval(side*11.7,10.3,-1,5.8,5.8,4,fur)
  oval(side*11.7,10.3,1.2,3.6,3.7,2,caramel)
  oval(side*6.5,2.6,12,1.45,1.65,1.4,ink)
  oval(side*6.5+.38,3.25,13.22,.4,.4,.35,'#ffffff')
  oval(side*6.6,side===1?7.5:6.4,10.5,1.95,.43,.65,'#765236').rotation.z=-side*.18
 }
 oval(0,-3.3,12,7.5,5.7,5.5,cream)
 oval(0,-1.6,17,2.9,1.85,1.5,ink)
 oval(0,-4.4,17.4,.25,1.65,.3,'#553b2b')
 // One bent forearm and a paw tucked under the chin.
 parent=teddy
 oval(15,-16,8,6.3,10,6.7,fur).rotation.z=.48
 oval(12,-13,16,6,10.5,6,fur).rotation.z=-.72
 oval(7.8,-8.5,20,5.8,6,5.6,fur)
 for(const item of ["Fern","Coffee","Globe","Camera","Baseball","Seashell"]){
  parent=new T.Group();parent.position.set(196,-38,0);root.add(parent)
  switch(item){
   case 'Fern':
    tube(-33,7,0,8,6,14,'#9a482b')
    for(let i=0;i<12;i++)oval(-33+Math.sin(i*4)*6,22+i%4,Math.cos(i*4)*6,2,13,2,'#365531').rotation.z=-Math.sin(i*4)*.85
    break
   case 'Camera':
    box(15,7,15,22,14,10,ink);box(15,13,15,22,3,10,'#a49f92')
    tube(15,7,23,6,6,8,ink).rotation.x=Math.PI/2;oval(15,7,27,4,4,1,'#293947')
    break
   case 'Coffee':
    tube(-12,7,18,6,5,14,cream);tube(-12,14,18,5,5,.3,'#432a20')
    shape(new T.TorusGeometry(4,1,10,32),-6,7,18,cream)
    break
   case 'Baseball':oval(35,7,18,7,7,7,cream);break
   case 'Globe':tube(0,10,0,1,2,20,gold);oval(0,30,0,11,11,11,'#35737d');break
   case 'Seashell':for(let i=-4;i<=4;i++)oval(-30+i,2,29,1.3,2,5,'#dab59c').rotation.y=i*.19
  }
 }
 const ray=new T.Raycaster(),mouse=new T.Vector2()
 let yaw=-.052,target=yaw,hover:typeof volumes[number]|undefined,frame=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 function draw(){
  frame=0
  yaw+=(target-yaw)*.16
  root.rotation.set(.134,yaw,0)
  let moving=Math.abs(target-yaw)>.001
  for(const v of volumes){
   const gap=v.base+(v===hover&&!reduced?4:0)-v.mesh.position.z
   v.mesh.position.z+=gap*.24
   if(Math.abs(gap)>.03)moving=true
  }
  renderer.render(scene,cam)
  if(moving)frame=requestAnimationFrame(draw)
 }
 function hit(e:PointerEvent|MouseEvent){
  const r=canvas.getBoundingClientRect()
  mouse.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2)
  ray.setFromCamera(mouse,cam)
  const obj=ray.intersectObjects(volumes.map(v=>v.mesh),true)[0]?.object
  let group:T.Object3D|undefined=obj
  while(group&&group.parent!==root)group=group.parent??undefined
  return volumes.find(v=>v.mesh===group)
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
 canvas.onpointermove=e=>{
  if(e.pointerType==="touch")return
  hover=hit(e);canvas.title=hover?.book.title||''
  canvas.style.cursor=hover?'pointer':'default'
  if(!reduced&&!hover)target=-.052+mouse.x*.065
  if(!reduced)schedule()
 }
 canvas.onpointerleave=()=>{hover=undefined;target=-.052;if(!reduced)schedule()}
 canvas.onclick=e=>{const v=hit(e);if(v)open(v.book.title==='Teddy' ? undefined : v.book)}
 draw()
 return ()=>{
  cancelAnimationFrame(frame);canvas.onpointermove=canvas.onpointerleave=canvas.onclick=null
  root.children.forEach(o=>o.traverse(m=>{if(m instanceof T.Mesh){m.geometry.dispose();m.material.dispose()}}))
  textures.forEach(t=>t.dispose());light.shadow.dispose();env.dispose();renderer.dispose()
 }
}
