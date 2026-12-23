// Additional silhouettes. These are also available to the client test stream.
const variants={
 castle:['M8 90V40H16V49H24V40H32V65H40V26L50 7L60 26V65H68V40H76V49H84V40H92V90ZM44 90V76A6 6 0 0 1 56 76V90M50 8V2H64','M13 88V30L24 14L35 30V47H43V36H57V47H65V30L76 14L87 30V88ZM22 45V53M76 45V53M44 88V63H56V88'],
 house:['M9 46L36 18L65 46H57V84H15V46ZM57 84H90V52L57 42M23 84V59H39V84','M10 85L52 10L91 85ZM39 85V61H62V85M48 42H55'],
 tree:['M50 92V16M50 43L25 25M50 64L82 36M50 79L17 52M50 34L69 13','M45 90V47H25L50 8L75 47H55V90ZM21 61L50 26L79 61ZM13 75L50 40L87 75Z'],
 fish:['M14 46Q43 7 69 50L92 34L85 51L91 68L69 53Q44 86 14 46ZM31 45H32M40 29L52 13L60 37M40 66L53 76L57 62'],
 boat:['M6 59H92L81 78Q50 90 22 78ZM17 58V44H78V58M30 44V31H66V44M52 30V13M26 50H30M45 50H49M64 50H68'],
 star:['M50 7L56 34L82 18L66 43L95 50L66 56L82 82L56 66L50 95L44 66L18 82L34 56L5 50L34 43L18 18L44 34Z'],
 moon:['M74 15C14 -7 -11 90 61 89L80 81Q18 52 74 15ZM34 31H36M26 52H28M44 70H46'],
 sun:['M50 10L61 25L80 20L76 39L94 50L76 60L80 80L60 76L50 94L40 76L20 80L24 60L6 50L24 40L20 20L40 25ZM50 30A20 20 0 1 1 49 30Z','M50 19A31 31 0 1 1 49 19ZM50 4V12M50 88V96M4 50H12M88 50H96M34 42H36M64 42H66M35 59Q50 76 65 59'],
 flower:['M49 92Q43 67 49 47M49 43Q14 54 29 32Q5 9 42 19Q52 -6 60 20Q96 13 72 35Q82 63 49 43ZM50 72Q89 47 83 64Q74 76 50 72'],
 leaf:['M51 93L50 31M50 77L12 50L30 47L16 24L41 37L50 6L61 38L84 25L70 47L89 51L50 77Z'],
 butterfly:['M45 37L32 11M55 37L68 11M44 39Q-2 -14 15 53L34 55Q1 85 40 85L47 64ZM56 39Q102 -14 85 53L66 55Q99 85 60 85L53 64ZM50 31V77','M50 36C28 9 3 3 11 41L29 54C-4 89 43 97 50 61C57 97 104 89 71 54L89 41C97 3 72 9 50 36ZM50 36L39 14M50 36L61 14M26 31H29M71 31H74'],
 car:['M9 67V30H57L78 48H91V67H79A10 10 0 1 1 59 67H40A10 10 0 1 1 20 67ZM9 48H78M36 30V48'],
 plane:['M6 61L25 59L40 42L14 23L23 16L55 32Q93 4 90 21L65 46L79 78L70 85L51 60L31 75L30 92Z'],
 cup:['M17 27H83Q76 75 50 75Q24 75 17 27ZM82 33Q104 33 75 56M12 82H88M39 18L36 7M60 18L57 7'],
 apple:['M48 32Q14 10 14 52Q23 92 47 82Q79 98 86 51Q85 13 48 32ZM49 30Q52 10 30 9Q29 26 49 30ZM29 40Q23 48 26 56'],
 pizza:['M14 18L86 44L29 87Q4 59 14 18ZM27 24Q18 48 39 78M44 34A7 7 0 1 1 43 34ZM53 51A5 5 0 1 1 52 51Z'],
 cat:['M15 11L35 25H65L85 11V56C85 97 15 97 15 56ZM26 44L38 48M74 44L62 48M45 55H55L50 63ZM50 63Q42 75 37 65M50 63Q58 75 63 65M25 63H6M75 63H94'],
 rabbit:['M31 45Q0 0 25 7L45 40H57L76 7Q100 0 71 45C111 101 -13 101 31 45ZM40 52V57M60 52V57M46 64H54L50 69ZM50 69V76'],
 heart:['M50 86Q9 50 9 32C9 7 40 7 50 28C60 7 91 7 91 32Q91 50 50 86ZM24 32Q24 24 32 24'],
 cross:['M26 8H74V30H94V70H74V92H26V70H6V30H26ZM50 25V75M25 50H75'],
 key:['M41 46A20 20 0 1 1 41 56H91V75H80V64H68V73H56V56H41ZM20 46A6 6 0 1 1 19 46Z'],
 lock:['M12 42H88V83H12ZM24 42Q24 -11 76 19V31M50 53A6 6 0 1 1 49 53ZM50 65V73'],
 envelope:['M10 38L50 9L90 38V85H10ZM10 38L50 66L90 38M10 85L38 58M90 85L62 58'],
 cloud:['M9 65Q1 46 20 46Q10 22 38 29Q57 2 73 37Q103 30 91 65ZM28 76L23 87M52 76L47 87M76 76L71 87']
}
for(let l in variants)outlines[l].push(...variants[l])
// A compact softmax head learns a residual correction to template matching.
// Text jobs fit a separate example router, never the foundation model.
const span=n=>Array.from({length:n},(_,i)=>i)
function embedding(f){
 let a=new Float32Array(256)
 if(typeof f==='string'){
 for(let w of f.toLowerCase().match(/[a-z]+/g)||[]){
 let h=7;for(let c of w)h=(h*31+c.charCodeAt(0))&255
 a[h]++
 }
 }else for(let p of f.pts)a[(p>>6)*16+((p%32)>>1)]+=.25
 return a
}
function head(names){
 let w=names.map(()=>new Float32Array(256)),b=new Float32Array(w.length),loss=0,count=0
 function predict(x){
 let z=w.map((a,i)=>a.reduce((s,v,k)=>s+x[k]*v,b[i])),max=Math.max(...z),p=z.map(t=>Math.exp(t-max)),sum=p.reduce((a,b)=>a+b)
 return p.map(t=>t/sum)
 }
 return {w,b,predict,fit(x,y){
 let p=predict(x);loss-=Math.log(p[y]+1e-9);count++
 p.forEach((v,i)=>{let d=.055*((i===y?1:0)-v);b[i]+=d;for(let k=0;k<256;k++)w[i][k]+=d*x[k]})
 },report(){let r=loss/count;loss=count=0;return r}}
}
function inspector(h,names,step,loss){
 let c=$('weights'),ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height)
 let cols=Math.min(names.length,6),base=(Math.floor((step-1)/6)*6)%names.length
 for(let i=0;i<cols;i++){
 let k=(base+i)%names.length,x=i*84
 h.w[k].forEach((v,p)=>{let f=Math.min(1,Math.abs(v)*10);ctx.fillStyle='hsl('+(v>0?166:352)+' 78% '+(16+f*54)+'%)';ctx.fillRect(x+5*(p%16),5*(p>>4),5,5)})
 ctx.fillStyle='#f5faff';ctx.font='13px monospace';ctx.fillText(names[k].slice(0,10),x,98)
 ctx.fillStyle=h.b[k]<0?'#ff8b98':'#64f2ce';ctx.fillText('b '+h.b[k].toFixed(3),x,116)
 }
 $('loss').textContent='Epoch '+step+' / 24   ·   loss '+loss.toFixed(3)
}
// Empirical denoising at 64×64. Each step recomputes the posterior over
// deformed examples of the requested class using the current noisy field.
function pixels(c){
 let a=document.createElement('canvas');a.width=a.height=64
 let g=a.getContext('2d');g.drawImage(c,0,0,64,64)
 let p=g.getImageData(0,0,64,64).data
 return Float32Array.from({length:4096},(_,i)=>p[4*i+3]/255)
}
function renderField(c,x){
 let ctx=c.getContext('2d'),p=ctx.createImageData(64,64)
 for(let i=0;i<x.length;i++){
 let t=Math.max(0,Math.min(1,x[i]))
 p.data.set([250-226*t,248-205*t,233-155*t,255],4*i)
 }
 ctx.putImageData(p,0,0)
}
function generator(j,l){
 let idx=labels(j).indexOf(l),ink=j.art?.[idx]||j.ink[l]||[]
 let bank=[...span(6).map(i=>sample(l,i)),...ink,...ink].map(c=>pixels(c instanceof HTMLCanvasElement?c:sample(c)))
 let phase=Math.random()*6.28,tilt=Math.random()*.24-.12
 bank=bank.map(a=>Float32Array.from(a,(_,i)=>{
 let u=i%64,v=i>>6,x=Math.round(u+Math.sin(v*.16+phase)*1.5+(v-32)*tilt),y=Math.round(v+1.3*Math.cos(u*.13+phase))
 return x<0||x>63||y<0||y>63?0:a[x+y*64]
 }))
 let noise=()=>Math.random()+Math.random()+Math.random()-1.5,x=Float32Array.from({length:4096},()=>noise()),prior=bank.map(()=>Math.random()*8)
 return step=>{
 let t=step/24
 let score=bank.map((a,k)=>a.reduce((s,v,i)=>s+v*(x[i]-.5*v),0)/Math.sqrt(1+a.reduce((s,v)=>s+v*v,0))+prior[k])
 let best=Math.max(...score),p=score.map(v=>Math.exp((v-best)*(.4+t*2))),sum=p.reduce((a,b)=>a+b)
 for(let i=0;i<x.length;i++){
 let target=0;for(let k=0;k<bank.length;k++)target+=bank[k][i]*p[k]/sum
 x[i]=x[i]*.36+.64*target+noise()*(1-t)*.95
 }
 return x
 }
}
function printArt(j,l=j.last?.[0]||labels(j)[0]){
 let c=document.createElement('canvas');c.width=c.height=64
 let run=generator(j,l),x;for(let n=1;n<=24;n++)x=run(n)
 renderField(c,x);return c
}
function dream(i,k=0){
 let j=G.jobs[i],l=labels(j)[k],run=generator(j,l),n=0
 show('dream',brief(j)[0],'<small id=iteration>Noise field</small><canvas class=print width=64 height=64 id=print></canvas><div class=wrap>'+labels(j).map((a,r)=>btn(a,'dream('+i+','+r+')',k===r?'mini active':'mini')).join('')+'</div><p>'+btn('Generate another '+l,'dream('+i+','+k+')')+'</p>'+btn('Back to models','models()','mini'))
 let c=$('print'),timer=setInterval(()=>{
 if(c!==$('print')||page!=='dream')return clearInterval(timer)
 renderField(c,run(++n));$('iteration').textContent=l+' · refinement '+n+' / 24'
 if(n===24)clearInterval(timer)
 },110)
}
