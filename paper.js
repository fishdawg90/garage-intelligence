const outlines={
castle:['M12 87V14H21V25H31V14H40V42H60V14H69V25H79V14H88V87H61V70Q50 54 39 70V87Z','M10 85V32L24 9L38 32V51H62V32L76 9L90 32V85ZM10 32H38M62 32H90M40 85V65H60V85','M11 86V31H21V42H33V31H41V13H59V31H67V42H79V31H89V86ZM43 86V66Q50 58 57 66V86'],
house:['M8 48L50 10L92 48H81V87H20V48ZM43 87V62H59V87','M16 85V43L51 14L85 43V85ZM16 43H85M54 85V59H71V85M25 54H42V68H25Z','M12 48L50 12L68 29V15H79V39L89 48M20 42V89H79V42M38 89V60H58V89'],
tree:['M44 88V59C-8 67 9 18 29 24C35 1 70 5 70 26C99 23 96 68 56 59V88Z','M50 7L23 37H34L14 61H30L11 76H43V92H57V76H89L70 61H86L66 37H77Z','M50 90V47M32 35L50 55L68 35M49 67C-7 72 5 9 50 9C95 9 107 72 49 67'],
boat:['M7 62H93L75 84H25ZM49 62V9L86 53H49M40 22L14 52H40Z','M6 58H93L69 83H23ZM27 58V35H69V58M45 35V13H55V35'],
fish:['M70 50Q38 0 7 50Q38 96 70 50L92 25V75ZM25 43H27','M71 50C60 8 12 24 8 50C22 82 62 82 71 50L89 34V65ZM25 45H26M44 24L59 9L60 31'],
star:['M50 6L61 36H94L68 56L77 89L50 69L22 89L32 56L6 36H39Z','M50 7L59 39L92 50L59 60L50 93L41 60L8 50L41 39Z'],
moon:['M63 9C-4 8 5 99 81 84C35 68 35 25 63 9Z','M54 8C-8 22 15 109 86 76C47 77 29 41 54 8Z'],
sun:['M50 26A24 24 0 1 1 49 26ZM50 5V16M50 84V95M5 50H16M84 50H95M17 17L26 26M74 74L83 83M17 83L26 74M74 26L83 17'],
flower:['M50 90V55C28 73 16 44 34 39C12 21 44 6 50 23C58 2 87 24 67 39C89 49 70 72 50 55M50 78Q20 77 27 65ZM50 31A8 8 0 1 1 49 31Z','M50 91V52Q19 51 21 12L40 29L50 10L60 29L79 12Q80 51 50 52M50 83Q55 63 78 62Q73 82 50 83'],
leaf:['M12 90L69 33M23 78Q2 24 89 10Q85 95 23 78ZM43 58V36M55 46H73','M50 93V32M50 80Q-9 54 50 6Q109 54 50 80Z'],
butterfly:['M50 75V32L40 13M50 32L62 13M50 46C-4 -24 3 61 28 55C-7 83 46 107 50 60C56 107 107 83 72 55C97 61 104 -24 50 46Z'],
car:['M9 68V48L25 44L37 24H67L80 45L92 51V68H81A10 10 0 1 1 61 68H39A10 10 0 1 1 19 68ZM25 44H80','M12 69V39L26 22H73L88 39V69ZM12 39H88M22 70V80H34V70M66 70V80H78V70M22 50H36M64 50H78'],
plane:['M47 40Q50 -18 55 40L91 60V69L55 58V79L65 88H35L47 79V58L9 69V60Z','M6 20L93 47L6 82L25 51ZM25 51L93 47'],
cup:['M16 22H71V60Q69 84 43 84Q16 84 16 60ZM71 33Q108 32 71 62','M24 15H76L65 87H35ZM18 15H82M31 45H70'],
apple:['M50 32C-4 1 13 100 50 85C87 100 104 1 50 32ZM50 32L44 10M50 24Q58 4 74 11Q70 25 50 24'],
pizza:['M10 22Q50 2 90 22L50 90ZM16 33Q50 15 84 33M36 38A6 6 0 1 1 35 38ZM57 48A5 5 0 1 1 56 48Z'],
cat:['M14 43L17 9L38 29H62L83 9L86 43Q98 87 50 88Q2 87 14 43ZM32 49H34M66 49H68M46 62H54L50 67ZM30 64L5 59M70 64L95 59'],
rabbit:['M34 44C-5 -6 47 -9 46 40H54C53 -9 105 -6 66 44C103 93 -3 93 34 44ZM35 58H37M63 58H65M48 68H52'],
heart:['M50 89C-39 20 33 -7 50 32C67 -7 139 20 50 89Z'],
cross:['M35 9H65V35H91V65H65V91H35V65H9V35H35Z'],
key:['M41 44A19 19 0 1 1 46 36L91 78L79 90L70 80L77 74L69 66L61 74L53 66L60 59Z'],
lock:['M20 40H80V88H20ZM32 40V26C32 3 68 3 68 26V40M50 57V70'],
envelope:['M8 23H92V79H8ZM8 23L50 57L92 23M8 79L36 46M92 79L64 46'],
cloud:['M25 75C0 75 2 38 24 42C21 11 65 9 68 36C96 26 103 75 79 75Z']
}
function sample(label,n){
 let c=document.createElement('canvas');c.width=c.height=100;c.className='thumb'
 let ctx=c.getContext('2d'),r=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296},seed=n
 ctx.lineJoin=ctx.lineCap='round';ctx.strokeStyle=ctx.fillStyle='#172a43'
 if(typeof label!=='string'){
 for(let line of label){ctx.beginPath();ctx.lineWidth=4;for(let p of line)ctx.lineTo(...p);ctx.stroke()}
 }else{
 let held=seed>100
 r();r();ctx.translate(50,50);ctx.rotate((r()-.5)*(held?.73:.32));ctx.transform(.76+r()*.23,(r()-.5)*.18,(r()-.5)*.24,.8+r()*.18,0,0)
 if(held)ctx.transform(.74+.45*r(),(r()-.5)*.35,(r()-.5)*.47,.76+.4*r(),0,0)
 if(label.length===1){
 ctx.font=(seed%2?'bold ':'')+'94px '+['Arial','Georgia','monospace','cursive','system-ui','serif'][seed%6]
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,0,4)
 }else{if(held&&['fish','boat','plane','car','key','leaf','moon'].includes(label)&&r()>.5)ctx.scale(-1,1);ctx.translate(-50,-50);ctx.lineWidth=2.7+r()*3;ctx.stroke(new Path2D(outlines[label][seed%outlines[label].length]))}
 }
 return c
}
function feature(c){
 let a=c.getContext('2d').getImageData(0,0,100,100).data,x=100,y=100,X=0,Y=0
 for(let i=0;i<10000;i++)if(a[4*i+3]>60){x=Math.min(x,i%100);X=Math.max(X,i%100);y=Math.min(y,i/100|0);Y=Math.max(Y,i/100|0)}
 let q=document.createElement('canvas');q.width=q.height=32
 let ctx=q.getContext('2d'),w=X-x+1,h=Y-y+1,k=28/Math.max(w,h,1)
 if(w>0)ctx.drawImage(c,x,y,w,h,16-w*k/2,16-h*k/2,w*k,h*k)
 let pixels=ctx.getImageData(0,0,32,32).data,v=new Float32Array(1024),pts=[]
 v.fill(9)
 for(let i=0;i<1024;i++)if(pixels[4*i+3]>60){pts.push(i);v[i]=0}
 for(let p of pts)for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
 let t=p+32*j+i;if(Math.abs(t%32-p%32)<=4)v[t]=Math.min(v[t],i*i+j*j)}
 return {v,pts}
}
const features=new Map()
function vector(l,n){
 if(typeof l!=='string')return feature(sample(l))
 let key=l+'_'+n;if(!features.has(key))features.set(key,feature(sample(l,n)))
 return features.get(key)
}
function learn(j){
 let set=[]
 for(let l of labels(j)){
 for(let i=0;i<(j.s>=2?4:2);i++)set.push([l,vector(l,i)])
 for(let drawing of j.ink[l]||[])set.push([l,vector(drawing)])
 }
 return set
}
function guess(set,f,h,names){
 let probs=h?.predict(embedding(f))
 let best=Infinity,choice='…'
 for(let [l,a] of set){
 let d=0,e=0;for(let p of f.pts)d+=a.v[p];for(let p of a.pts)e+=f.v[p]
 let score=d/f.pts.length+e/a.pts.length-(h?1.15*probs[names.indexOf(l)]:0)
 if(score<best){best=score;choice=l}
 }
 return choice
}
