const $=id=>document.getElementById(id),panel=$('panel'),key='garage.studio.v1',money=n=>'£'+Math.round(n).toLocaleString('en-GB'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const stages=['Digits','Letters','Object vision','Image studio','One word','Fragments','Conversation','AGI','ASI'],rooms=['The garage','First office','Design studio','Frontier lab'],costs=[600,2100,5700,13500,27000,51000,95000,180000],power=[0,0,0,0,1,2,4,8,16],rates=[15,36,70,116,210,390,680,1300],goods={rack:['Server',180],desk:['Workstation',115],plant:['Cactus',35],duck:['Rubber duck',20],file:['Cabinet',65]}
const books=[
['Parcel Pilot|Read the last digit of handwritten postcodes.|delivery','Sunday League|Read shirt numbers from team sheets.|sport','Penny Lane|Digitise the prices on market receipts.|trade','Hive Watch|Log daily bee counts from field notes.|pollinators','Blue Current|Read depth gauges on dive cards.|oceans','Last Train|Transcribe platform numbers.|railways','After Hours|Read the values on electricity meters.|power','Night Sky|Catalogue star coordinates one digit at a time.|astronomy'],
['Dead Letter Office|Sort envelopes by every possible surname initial.|letters','Old Oak|Transcribe uppercase names in a family archive.|memory','Wild Atlas|Read animal ID bands from A to Z.|wildlife','Radio Free|Decode call signs for amateur radio.|radio','Stage Door|Read seat rows on handwritten tickets.|theatre','Greenhouse 26|Digitise plant codes on seed packets.|plants','Jetstream|Read airport codes one character at a time.|flight'],
['Keep Watch|Filter castle sketches from everything else.|heritage|castle house tree boat|binary','Tiny Town|Sort planning sketches by landmark.|cities|castle house tree','Deep Blue|Index a harbour sketchbook.|oceans|fish boat star sun','Night Shift|Sort icons for a weather forecast.|weather|sun cloud moon star','Wing Count|Spot butterflies among garden sketches.|pollinators|butterfly flower leaf tree|binary','Pressed Flowers|Catalogue drawings from a nature trail.|plants|tree flower leaf butterfly sun','Rush Hour|Tag vehicles in a travel diary.|travel|car plane boat','Lost & Found|Route lost property to the correct shelf.|safekeeping|key lock envelope cup','Lunch Club|Sort orders from a picture menu.|food|cup pizza apple fish','Small Paws|Find cats for an adoption board.|cats|cat rabbit fish butterfly|binary','First Aid|Separate medical symbols from map icons.|care|heart cross house car plane','Storybook|Tag illustrations for a children’s library.|stories|castle rabbit moon tree star house'],
['Wish Post|Make illustrated night postcards.|astronomy|moon star house','Bee Line|Print garden stickers.|pollinators|flower leaf butterfly','Quayside|Make little coastal travel prints.|oceans|boat fish sun','Sunday Press|Make illustrated menus.|food|cup apple pizza','Meadow Fair|Compose woodland greeting cards.|wildlife|rabbit tree flower','Jet Set|Print holiday luggage labels.|travel|plane sun cloud'],
['Help Desk|Name the department that should handle each customer problem. One routing label.|service|Which department handles a refund?','Field Guide|Identify an animal from its description. The species goes in one field.|wildlife|What animal has a trunk and tusks?','World Post|Return the country for a city to route parcels.|geography|Which country is Oslo in?','Weather Wire|Name the weather condition a witness describes. One icon per report.|weather|What falls from clouds as ice pellets?','Palette Works|Give the dominant colour of a named object for a paint search.|art|What colour is a ripe banana?','Grandstand|Identify the sport from a rule or piece of equipment.|sport|Which sport uses a shuttlecock?','Market Basket|Classify a food by its food group for a till button.|food|What food group do carrots belong to?'],
['Trackside|Write very short rail delay alerts.|railways|How can we announce a ten minute delay?','Seed Bank|Give short plant care reminders.|plants|How often should I water a cactus?','Headliners|Condense a local event into a headline.|news|How would you headline the opening of a new park?','Fix It|Suggest a first troubleshooting step.|repair|What should I try if my screen is blank?','Pathfinder|Write a trail sign for each hazard.|outdoors|What should a sign say near a cliff?'],
['Town Hall|Explain public spending choices to residents.|cities|Why should we fund a library?','Coast Guard|Explain how people can protect sea life.|oceans|Why should we protect reefs?','Tomorrow Museum|Explain inventions to curious visitors.|technology|How does a telescope work?','Pocket Tutor|Explain everyday science to children.|education|Why is the sky blue?','Patchwork|Answer questions about building neighbourhood gardens.|plants|How do we attract bees?'],
['The Commons|Debate what makes a society fair.|fairness|Is equality always fair?','Long Now|Consider obligations to future generations.|time|What do we owe people yet to be born?','The Ark|Weigh human needs against other species.|wildlife|Should a forest have rights?','Free Signal|Consider the boundaries of personal freedom.|freedom|Is privacy worth a less convenient life?','Last Page|Consider what civilisation should remember.|memory|Should we preserve every story?']
].map(a=>a.map(s=>s.split('|')))
// Follow-on commissions make specialist image models reusable.
books[2].push(...[
 'Town Survey|Tag street drawings of houses and trees.|cities|house tree',
 'Harbour Pilot|Separate boat sketches from fish.|oceans|boat fish',
 'In Bloom|Catalogue flowers, leaves and butterflies.|pollinators|flower leaf butterfly',
 'Royal Archive|Flag castles in a set of rural postcards.|heritage|castle tree house|binary',
 'Night Watch|Classify a moon or star in a sky diary.|astronomy|moon star',
 'Pilot School|Identify vehicles on training cards.|flight|car plane boat',
 'Kit Check|Sort keys and locks for an inventory.|safekeeping|lock key',
 'Café Counter|Identify drinks and pizza orders.|food|cup pizza',
 'Pet Match|Flag cats on rescue forms.|cats|cat rabbit fish|binary',
 'Outreach|Tag clinic and health icons.|care|cross heart',
 'Tree Line|Find trees in botanical sketches.|plants|tree leaf flower|binary'
].map(x=>x.split('|')))
books[3].push(...[
 'Midnight Mail|Illustrate moon and star stamps.|astronomy|moon star',
 'Petal Paper|Print flower and leaf stationery.|plants|flower leaf',
 'Shore Leave|Design fish and boat badges.|oceans|fish boat',
 'Picnic Club|Print cup and apple stickers.|food|cup apple',
 'Forest Tales|Draw rabbit and tree bookplates.|wildlife|rabbit tree',
 'Cloud Nine|Design cloud and plane patches.|flight|cloud plane'
].map(x=>x.split('|')))
let G=JSON.parse(localStorage.getItem(key)||'null')||{s:0,cash:385,grid:{2:'rack',5:'desk',3:'plant',9:'duck'},jobs:[],clock:0,cu:0,seed:Math.floor(Math.random()*99),logs:[],ideas:[],goals:[],talk:0},build='',page='',active,training=null,notice,wait=false,worker,loading='Connecting Assistant',busy=false,queue=[],broken=false,cycle=0,reviewing=false
const brief=j=>books[j.s][j.i],labels=j=>j.s===0?[...'0123456789']:j.s===1?[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']:brief(j)[3].split(' '),hosted=j=>j.slot!=null,here=()=>G.jobs.filter(j=>j.s===G.s),done=()=>here().some(hosted),need=()=>power[G.s+1]||0,free=()=>Object.keys(G.grid).map(Number).filter(i=>G.grid[i]==='rack'&&!G.jobs.some(j=>j.slot===i)&&training?.slot!==i),available=()=>G.cu-G.jobs.reduce((n,j)=>n+(hosted(j)?power[j.s]:0),0)-(training?.cu||0),rate=j=>rates[j.s]+j.i%3*Math.ceil(rates[j.s]/8),ttl=()=>45-G.clock%45
for(let pair of G.logs)pair[0]=pair[0].replace(/liquid/ig,'Assistant')
for(let j of G.jobs)for(let prop of ['grader','source'])if(j[prop])j[prop]=j[prop].replace(/liquid/ig,'Review')
function save(){try{localStorage.setItem(key,JSON.stringify(G))}catch{$('status').textContent='Storage full • keep this tab open'}}
function flash(t){clearTimeout(notice);(panel.open?panel:document.body).append($('toast'));$('toast').textContent=t;notice=setTimeout(()=>$('toast').textContent='',2600)}
function show(name,title,body){
 if($('toast'))document.body.append($('toast'))
 page=name;panel.innerHTML='<div class="row top"><h2>'+esc(title)+'</h2><button aria-label="Close" onclick="closePanel()">✕</button></div>'+body
 if(!panel.open)panel.showModal();panel.scrollTop=0
}
function closePanel(){panel.close()}
panel.onclose=()=>{if(!panel.open){page='';paint()}}
const btn=(t,f,k='primary',off=false)=>'<button class="'+k+'" onclick="'+f+'" '+(off?'disabled':'')+'>'+t+'</button>',card=t=>'<div class=card>'+t+'</div>',row=t=>'<div class="row spread">'+t+'</div>'
function say(t,who='Office'){G.logs.push([who,t]);G.logs=G.logs.slice(-70);save();paint();if(page==='log'){let draft=$('message')?.value;log();if(draft&&$('message')){$('message').value=draft;$('message').focus()}}}
function themes(){
 let votes={}
 for(let j of G.jobs){let t=brief(j)[2];votes[t]=(votes[t]||0)+1+Number(hosted(j))*2+Object.values(j.ink).flat().length*.03}
 for(let j of G.jobs)for(let [q] of [...(j.history||[]),...j.qa]){
 for(let t of Object.keys(votes))if(q.toLowerCase().includes(t))votes[t]+=1
 }
 for(let [,q] of G.logs.filter(l=>l[0]==='You'))for(let t of Object.keys(votes))if(q.toLowerCase().includes(t))votes[t]+=2
 return Object.entries(votes).sort((a,b)=>b[1]-a[1])
}
const focus=()=>G.inferred||themes()[0]?.[0]||'curiosity',currentGoal=()=>G.goals[G.paid||0]
function guide(){
 let s=G.s,j=here().find(j=>!hosted(j))
 if(s===8)return [currentGoal()?'Fund '+esc(currentGoal().name)+' · '+money(currentGoal().cost):'View directive','research()']
 if(!done()&&!j)return ['Choose a contract →','board()']
 if(!done()&&training)return ['Training in progress…','models()']
 if(!done()&&j)return ['Continue · '+brief(j)[0],'openJob('+G.jobs.indexOf(j)+')']
 if(available()<need())return ['Expand compute · '+available()+' / '+need()+' free','research()']
 return [(s===7?'Train ASI':'Unlock '+stages[s+1])+' · '+money(costs[s]),'research()']
}
function hud(){
 $('cash').textContent=money(G.cash);$('rate').textContent='+'+money(G.jobs.reduce((n,j)=>n+(hosted(j)?rate(j)*j.score/300:0),0))+' / sec'
 $('stage').textContent='0'+(G.s+1)+'  /  '+stages[G.s];$('room').textContent=rooms[Math.min(G.s,3)]
 $('status').innerHTML='<span>● '+(G.s>=4?available()+' CU free':free().length+(free().length===1?' server free':' servers free'))+'</span><span>'+esc(loading.slice(0,32))+' ›</span>'
}
function paint(){
 hud();let [who,msg]=G.logs.at(-1)||['Office','Welcome to the garage. Pick a client, draw all ten digits and put your first server to work.']
 $('thread').innerHTML=build?'<small>Placement mode</small><p>Tap a + to place '+goods[build][0].toLowerCase()+' · '+money(goods[build][1])+'</p>':'<small>'+esc(who)+'  /  Open thread ›</small><p>'+esc(msg)+'</p>'
 $('action').innerHTML=build?btn('Done placing','finishBuild()'):btn(...guide())
}
$('thread').onclick=()=>log();$('status').onclick=()=>insights()
const svg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
$('menu').innerHTML=svg('M4 6h16M4 12h16M4 18h16')
$('menu').onclick=()=>menu()
document.querySelector('nav').innerHTML=[['Contracts','board','M3 7h18v14H3zM8 7V3h8v4M3 12h18M12 11v3'],['Build','store','M12 3l9 5v9l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9M8 6l9 5'],['Models','models','M3 4h18v6H3zM3 14h18v6H3zM7 7h1M7 17h1'],['Research','research','M8 3h8M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8']].map(([n,f,d])=>btn(svg(d)+n,f+'()','')).join('')
function menu(){show('menu','Garage Intelligence',card('<b>Running your lab</b><p>Pick a client, train or reuse a model and keep a server free for each new job. Expand through Research. Drag your office to pan, pinch to zoom.</p><small>Saved on this device</small>')+btn('Company journal','insights()')+'<p></p>'+btn('Reset this campaign','resetGame()','mini'))}
function resetGame(){if(confirm('Delete this studio save?')){localStorage.removeItem(key);location.reload()}}
function store(){
 show('shop','Build in '+rooms[Math.min(3,G.s)],'<p>Choose an item, then tap a free tile. One server per live contract. The first desk connects to remote compute.</p>'+Object.entries(goods).map(([k,[n,c]])=>card(row('<b>'+n+'</b>'+btn('Place · '+money(c),"startBuild('"+k+"')",'',G.cash<c)))).join('')+'<p class=muted>Tap an occupied tile in placement mode to sell spare equipment. Your last desk stays.</p>')
}
function startBuild(k){build=k;closePanel();paint();window.redraw?.()}
function finishBuild(){build='';paint();window.redraw?.()}
function place(i){
 if(!build)return
 let k=G.grid[i]
 if(k){
 if(training?.slot===i||G.jobs.some(j=>j.slot===i)||k==='desk'&&Object.values(G.grid).filter(v=>v===k).length===1)return flash('In use')
 if(!confirm('Sell '+goods[k][0]+' for '+money(goods[k][1])+'?'))return
 G.cash+=goods[k][1];delete G.grid[i]
 }else{if(G.cash<goods[build][1])return flash('Insufficient funds');G.cash-=goods[build][1];G.grid[i]=build}
 save();paint();window.redraw?.()
}
let market
function offers(s=G.s){
 let b=books[s]||[],start=G.seed+Math.floor(G.clock/45)+s*3
 return b.map((_,i)=>(start+i)%b.length).filter(i=>!G.jobs.some(j=>j.s===s&&j.i===i)).slice(0,2)
}
function fits(j,m){
 return m.s===j.s&&m.version>0&&(j.s>=4||labels(j).every(l=>labels(m).includes(l)))&&
 (j.s>=4||brief(m)[4]!=='binary'||brief(j)[4]==='binary'&&labels(m)[0]===labels(j)[0])
}
function board(s=Math.min(G.s,7)){
 if(s>G.s||s>7)return
 market=s
 let a=offers(s)
 show('board','Contract inbox','<div class=wrap>'+span(Math.min(8,G.s+1)).map(n=>btn(stages[n],'board('+n+')',n===s?'mini active':'mini')).join('')+'</div><small id=expiry>Offers rotate in '+ttl()+'s</small>'+a.map(i=>{
 let j={s,i},b=brief(j),can=G.jobs.some(m=>fits(j,m))
 return card(row('<b>'+b[0]+'</b><b class=good>+'+money(rate(j))+' / hit</b>')+'<p>'+b[1]+'</p>'+(s<4?labels(j).slice(0,5).map(l=>img(sample(l,G.clock%10))).join(''):'<p class=muted>Try “'+b[3]+'”</p>')+(can?'<p class=good>Compatible model available</p>':'')+btn('Accept job','acceptJob('+i+','+s+')'))
 }).join('')+(a.length?'':'<p>All clients signed. Check another category.</p>')+'<p class=muted>Every contract uses one server. Payouts every 3 seconds.</p>'+G.jobs.filter(j=>j.s===s).map(jobRow).join(''))
}
function acceptJob(i,s){
 if(s>G.s||!offers(s).includes(i))return board(s)
 let j={s,i,ink:{},qa:[],version:0}
 if(s<4)for(let l of labels(j)){
 let drawings=G.jobs.filter(old=>old.s===s||s===3&&old.s===2).flatMap(old=>old.ink[l]||[])
 if(drawings.length)j.ink[l]=drawings.slice(-1)
 }
 G.jobs.push(j)
 say(brief(j)[1]+' '+(G.jobs.some(m=>fits(j,m))?'Reuse a trained model or train a new one.':s<2?'Draw the full set.':s<4?'Draw two examples of each shape.':'Ask five questions.'),brief(j)[0])
 openJob(G.jobs.length-1)
}
function reuse(i,k){
 let j=G.jobs[i],m=G.jobs[k]
 if(training?.j===j||hosted(j)||!fits(j,m)||needSpace(j))return flash('Check capacity')
 if(j.s<4){
 j.tests=m.tests.filter(([l])=>labels(j).includes(l)).map(([l,n,o])=>[l,n,classify(j,o),classify(j,l)===classify(j,o)])
 j.score=Math.round(j.tests.filter(t=>t[3]).length*100/j.tests.length)
 j.ink=Object.fromEntries(labels(j).map(l=>[l,structuredClone(m.snapshot?.[l]||m.ink[l]||[])]))
 j.snapshot=structuredClone(j.ink)
 if(j.s===3)j.art=labels(j).map(l=>structuredClone(m.art[labels(m).indexOf(l)]))
 }else{
 j.history=structuredClone(m.history);j.score=m.score;j.source='Transferred benchmark from '+brief(m)[0]+'. Retrain to evaluate new questions.'
 j.routes=m.routes
 }
 j.slot=free()[0];j.version++;j.origin=brief(m)[0]
 window.redraw?.();tick(j);say('Deployed '+j.origin+' for '+brief(j)[0]+' on server '+(j.slot+1)+'.','Deployment');models()
}

function audit(i){
 let j=G.jobs[i]
 let records=j.s>=4?j.history.map(([q,a])=>card('<b>'+esc(q)+'</b><p>'+esc(a)+'</p>')).join(''):labels(j).map(l=>{
 let group=j.tests.filter(test=>test[0]===l),miss=group.filter(test=>!test[3])
 return card(row('<b>'+l+'</b><span>'+ (group.length-miss.length)+' / '+group.length+' correct</span>')+miss.slice(0,3).map(([,n,out])=>img(sample(l,n))+' → '+out+' ').join(''))
 }).join('')
 show('audit',brief(j)[0]+' · '+j.score+'%',btn('Back to models','models()','mini')+'<p>'+(j.s<4?'Held-out client examples. Add drawings of missed shapes before retraining.':esc(j.source))+'</p>'+records)
}
function jobRow(j){
 return card(row('<b>'+brief(j)[0]+'</b><small>'+(hosted(j)?'Live · v'+j.version+' · '+j.score+'%':training?.j===j?'Training':'Draft')+'</small>')+(hosted(j)?'<div class=row id="tick'+G.jobs.indexOf(j)+'">'+tickLine(j)+'</div>':'')+row((j.s===3&&j.version?btn('Generate','dream('+G.jobs.indexOf(j)+')','mini'):'')+btn(hosted(j)?'Retrain':'Continue','openJob('+G.jobs.indexOf(j)+')','mini')+(hosted(j)?btn('Results','audit('+G.jobs.indexOf(j)+')','mini')+btn('Release','releaseJob('+G.jobs.indexOf(j)+')','mini'):'') ))
}
function models(){show('models','Model fleet','<p>'+free().length+' free servers · '+available()+' free compute units</p>'+(G.jobs.map(jobRow).join('')||'<p>No contracts yet.</p>')+btn('Build server','store()'))}
function releaseJob(i){let j=G.jobs[i];if(training?.j===j)return flash('Training in progress');delete j.slot;save();paint();window.redraw?.();models()}
function openJob(i,fresh=false){
 let j=G.jobs[i],matches=G.jobs.filter(m=>fits(j,m))
 if(!fresh&&!hosted(j)&&matches.length&&training?.j!==j){
 let space=needSpace(j)
 return show('reuse',brief(j)[0],'<p>Deploy a trained version immediately on a separate server. '+(j.s>=4?'The existing benchmark carries over until you retrain.':'Only models covering the required labels appear here.')+'</p>'+matches.map(m=>card(row('<b>'+brief(m)[0]+' v'+m.version+'</b><small>'+m.score+'%</small>')+btn(space||'Deploy copy',space?(free().length?'compute()':'store()'):'reuse('+i+','+G.jobs.indexOf(m)+')'))).join('')+btn('Train separately','openJob('+i+',true)','mini'))
 }
 active=G.jobs[i];if(training?.j===active)return flash('Training in progress')
 if(active.s>=4)return interview()
 picked=labels(active).find(l=>!enough(active,l))||labels(active)[0];drawUI()
}
let picked,lines=[],model,drag
const enough=(j,l)=>(j.ink[l]?.length||0)>=(j.s<2?1:2),complete=j=>labels(j).every(l=>enough(j,l)),img=c=>'<img class=thumb src="'+c.toDataURL()+'">',needSpace=j=>!free().length?'Place a spare server':available()<power[j.s]?'Buy spare compute':''
function drawUI(){
 let j=active,a=labels(j),count=a.filter(l=>enough(j,l)).length
 model=learn(j);lines=[];drag=null
 show('draw',brief(j)[0],row('<b>Draw '+picked+'</b><small>'+count+' / '+a.length+' ready</small>')+
 '<div class=row>'+[0,1,2].map(n=>img(sample(picked,n+(j.ink[picked]?.length||0)*3))).join('')+'<span class=muted>'+(j.s<2?'One of each':'Two per shape')+'<br>'+(j.ink[picked]?.length||0)+' added</span></div>'+
 '<canvas width=400 height=400 id=pad></canvas>'+row('<b id=guess>Guess · …</b>'+btn('Undo','lines.pop();trace()','mini')+btn('Clear','lines=[];trace()','mini'))+
 '<p>'+btn('Add as '+picked,'addInk()')+'</p>'+(complete(j)?trainButton(j):'')+
 '<div class=wrap>'+a.map(l=>btn((enough(j,l)?'✓ ':'')+l,"picked='"+l+"';drawUI()",l===picked?'mini active':'mini')).join('')+'</div><p class=muted>Draw in the square. The preview compares your strokes with client samples and your own drawings at 32 × 32.</p>'+btn('View training set','gallery()','mini'))
 let c=$('pad')
 function move(e){if(drag!==e.pointerId)return
 let r=c.getBoundingClientRect(),p=[e.clientX-r.left,e.clientY-r.top].map(x=>Math.max(0,Math.min(100,Math.round(x/r.width*100))))
 let line=lines.at(-1);if(line.length&&String(line.at(-1))===String(p))return
 line.push(p);trace()}
 c.onpointerdown=e=>{if(drag!==null)return;c.setPointerCapture(drag=e.pointerId);lines.push([]);move(e)}
 c.onpointermove=move;c.onlostpointercapture=()=>drag=null
}
function trace(){
 let c=$('pad').getContext('2d');c.clearRect(0,0,400,400);c.strokeStyle='#172a43';c.lineCap=c.lineJoin='round';c.lineWidth=16
 for(let line of lines){c.beginPath();for(let p of line)c.lineTo(p[0]*4,p[1]*4);c.stroke()}
 $('guess').textContent='Guess · '+guess(model,vector(lines))
}
function addInk(){
 let p=lines.flat();if(p.length<2||!p.some(([x,y])=>Math.hypot(x-p[0][0],y-p[0][1])>9))return flash('Draw something a little bigger')
 let j=active,a=labels(j)
 if((j.ink[picked]?.length||0)>=20)return flash('20 samples per label. Remove one in the gallery.')
 ;(j.ink[picked]??=[]).push(lines)
 picked=a.find(l=>!enough(j,l))||picked
 save();drawUI()
}
function gallery(){
 show('gallery','Training set',btn('Return to pad','drawUI()')+labels(active).map(l=>card('<b>'+l+'</b><div>'+span(active.s>=2?4:2).map(n=>img(sample(l,n))).join('')+'</div><small>My drawings · tap to remove</small><div>'+(active.ink[l]||[]).map((d,i)=>btn(img(sample(d)),"removeInk('"+l+"',"+i+")",'mini')).join('')+'</div>')).join(''))
}
function removeInk(l,i){active.ink[l].splice(i,1);picked=l;save();gallery()}
function trainButton(j){
 let space=needSpace(j)
 return '<p class=muted>Requires a free server'+(power[j.s]?' + '+power[j.s]+' CU':'')+(hosted(j)?'. v'+j.version+' keeps running until the switch.':'')+'</p>'+btn(space||(hosted(j)?'Retrain':'Train & host')+' · '+(j.s>=4?j.grade+'%':'benchmark'),space?(free().length?'compute()':'store()'):'train()')
}
function classify(j,l){return brief(j)[4]==='binary'&&l!==labels(j)[0]?'other':l}
function train(){
 let j=active;if(j.s<4?!complete(j):j.grade==null)return;if(training||needSpace(j))return flash('Check free capacity in Models')
 let slot=free()[0],step=0,tests=[],set=j.s<4?learn(j):null
 let names=set?labels(j):j.qa.map((_,i)=>'Reply '+(i+1)),h=head(names)
 let data=set?set.map(([l,f])=>[embedding(f),names.indexOf(l)]):j.qa.map(([q],i)=>[embedding(q),i])
 let gen=j.s===3?generator({...j,art:null},names[0]):null
 training={slot,j,cu:power[j.s]};hud()
 show('training','Training · '+brief(j)[0],'<div class=scope><small id=loss>Initialising weights</small><canvas id=weights width="'+Math.min(6,names.length)*84+'" height=120></canvas>'+(gen?'<canvas class=miniArt id=miniArt width=64 height=64></canvas>':'')+'<small>Mint + &nbsp; Coral − &nbsp; b = bias</small></div><progress id=progress max=24 value=0></progress><p id=observation></p><p class=muted>'+(set?'Pixel weights correct the sketch matcher.':'Learning which example reply to route each question to. The language engine stays frozen.')+' Server '+(slot+1)+' reserved. You can close this window.</p>')
 let timer=setInterval(()=>{
 step++
 for(let i=data.length-1;i>0;i--){let k=Math.floor(Math.random()*(i+1));[data[i],data[k]]=[data[k],data[i]]}
 for(let [x,y] of data)h.fit(x,y)
 let loss=h.report()
 if(page==='training'){
 $('progress').value=step;inspector(h,names,step,loss)
 if(gen)renderField($('miniArt'),gen(step))
 if(set){let l=names[(step-1)%names.length],n=140+step,out=guess(set,vector(l,n),h,names);$('observation').innerHTML=img(sample(l,n))+' → '+out+(out===l?' ✓':' ✕')}
 else $('observation').textContent=j.qa[step%5][0]+' → '+j.qa[step%5][1]
 }
 if(step<24)return
 clearInterval(timer)
 if(set){
 for(let n=101;n<137;n++)for(let l of names){
 let out=classify(j,guess(set,vector(l,n),h,names));tests.push([l,n,out,out===classify(j,l)])
 }
 j.snapshot=structuredClone(j.ink)
 }else j.routes=data.map(([x,y])=>{let p=h.predict(x);return [y,p.indexOf(Math.max(...p))]})
 j.version++;j.slot=slot;j.tests=tests;j.score=set?Math.round(100*tests.filter(x=>x[3]).length/tests.length):j.grade
 if(j.s>=4){j.history=j.qa;j.qa=[];j.source=j.grader;delete j.grade}
 if(j.s===3)j.art=names.map(l=>j.ink[l].slice())
 training=null;window.redraw?.();tick(j)
 say(brief(j)[0]+' v'+j.version+' is live at '+j.score+'%. '+(j.s===G.s&&G.s<8?'Save '+money(costs[j.s])+' for '+stages[j.s+1]+' or take another job.':'Server '+(slot+1)+' online.'),'Deployment')
 if(page==='training'||page==='models')j.s===3?dream(G.jobs.indexOf(j)):models()
 },220)
}

function tickLine(j){
 if(!j.last)return 'Waiting for work…'
 let [l,n,out,ok]=j.last
 return (j.s===3?img(printArt(j)):j.s<3?img(sample(l,n)):'')+'<span class="fill muted">'+esc(j.s>=4?l+' → '+out:j.s===3?'Print check · '+out:classify(j,l)+' → '+out)+'</span><b class="'+(ok?'good':'bad')+'">'+(ok?'+'+money(rate(j)):'£0')+'</b>'
}
function tick(j){
 if(j.s<4)j.last=j.tests[Math.floor(Math.random()*j.tests.length)]
 else {let idx=Math.floor(Math.random()*5),[u,v]=j.routes?.[idx]||[idx,idx],q=j.history[u][0],a=j.history[v][1];j.last=[q,0,a,Math.random()*100<j.score]}
 let ok=j.last[3];if(ok)G.cash+=rate(j)
 let line=$('tick'+G.jobs.indexOf(j));if(line)line.innerHTML=tickLine(j)
 if(window.pin&&!build){
 let el=document.createElement('div');el.className='coin'+(ok?'':' bad');el.style=window.pin(j.slot,1.9);el.textContent=ok?'+'+money(rate(j)):'£0';$('pay').append(el);setTimeout(()=>el.remove(),2850)}
}
function research(){
 if(G.s===8){
 let g=currentGoal();return show('research','ASI directives',card(g?'<strong>'+esc(g.name)+'</strong><p>'+esc(g.reason)+'</p><progress value="'+G.cash+'" max="'+g.cost+'"></progress>'+btn('Fund · '+money(g.cost),'fund()'):G.directiveError?btn('Request another proposal','requestPlan()'):'<p>Preparing next directive…</p>')+btn('Read thread','log()','mini')+G.goals.slice(0,G.paid||0).map(g=>card('✓ '+esc(g.name))).join(''))
 }
 let s=G.s
 show('research',stages[s]+' → '+stages[s+1],'<p>'+(s<3?'Move to '+rooms[s+1]+'. Your equipment moves with you.':s===7?'Train a self-directed intelligence. It will set its own spending priorities.':'Connect your workstation to the next remote compute tier.')+'</p>'+card('<p>'+(done()?'✓':'○')+' Host a '+stages[s]+' contract</p>'+(need()?'<p>'+(available()>=need()?'✓':'○')+' Reserve '+need()+' free compute units ('+available()+' available)</p>':'')+money(G.cash)+' of '+money(costs[s])+'<progress value="'+G.cash+'" max="'+costs[s]+'"></progress>')+btn(s===7?'Train ASI':'Upgrade · '+money(costs[s]),'advance()','primary',!done()||available()<need()||G.cash<costs[s])+'<p></p>'+btn('Remote compute · '+G.cu+' CU','compute()','mini'))
}
function compute(){show('cu','Remote compute','<p>'+available()+' of '+G.cu+' CU available. A live language model occupies its server and compute until released.</p>'+[1,4,8,16].map(n=>card(row('<b>+'+n+' CU</b>'+btn(money(n*450),'buyCU('+n+')','',G.cash<n*450)))).join('')+btn('Back to research','research()','mini'))}
function buyCU(n){if(G.cash>=450*n){G.cash-=450*n;G.cu+=n;save();paint();compute()}}
let running=null,timeout,reviewStep=0
function run(){
 if(running||!queue.length)return
 running=queue.shift()
 if(broken)return finish('')
 timeout=setTimeout(()=>fail('Assistant timed out'),300000)
 worker.postMessage({system:running.system,q:running.q})
}
function finish(t){clearTimeout(timeout);let j=running;running=null;j?.resolve(t==='…'?'':t);run()}
function fail(m){broken=true;loading='Offline · retry';G.error=m;worker?.terminate();finish('');hud()}
function boot(){
 broken=false;loading='Loading Assistant…'
 try{worker=new Worker('mind.js');worker.onerror=()=>fail('Runtime unavailable')
 worker.onmessage=({data:d})=>{
 if(d.type==='error')return fail(d.msg)
 if(d.type==='note')loading=d.msg
 if(d.type==='speed')loading='Thinking…'
 if(d.type==='partial'&&running?.partial)running.partial(d.text)
 if(d.type==='result'){loading='Assistant online';delete G.error;finish(d.text)}
 if($('progressNote'))$('progressNote').textContent=loading
 hud()
 }}catch(e){fail(e.message)}
}
function ask(system,q,partial,priority=false){
 return new Promise(resolve=>{queue[priority?'unshift':'push']({priority,system,q:q.replaceAll('<|','').slice(0,1700),resolve,partial});run()})
}
function insights(){
 show('insights','Company journal',card('<b>'+esc(loading)+'</b><p>On-device language engine · 255 MB first download.</p>'+(broken?btn('Reconnect','retry()','mini'):'')+'<p>Your clients, drawings and conversations shape the research agenda.</p>')+
 themes().map(([t,v])=>row('<b>'+esc(t)+'</b><progress max="'+themes()[0][1]+'" value="'+v+'"></progress>')).join('')+G.ideas.slice(-10).reverse().map(([s,t])=>card('<small>'+stages[s]+'</small><p>'+esc(t)+'</p>')).join(''))
}
function retry(){boot();prepare(false);closePanel()}
async function prepare(move){
 const s=G.s,stamp=++cycle
 queue=queue.filter(task=>{if(task.priority)return true;task.resolve('');return false})
 if(move)show('move',s===8?'Training ASI…':'Setting up '+stages[s],'<progress></progress><p id=progressNote>'+esc(loading)+'</p><p>Your team is reviewing your choices and preparing the next brief.</p>'+btn('Continue in background','closePanel()','mini'))
 let a=offers(),pool=a.map(i=>books[s][i].slice(0,2).join(' — ')).join('\n')
 let past=G.jobs.map(j=>brief(j)[0]+' ('+brief(j)[2]+')').join(', ')
 if(s>=4&&past&&move){
 let topics=themes().slice(0,6).map(([t])=>t)
 let data=G.jobs.flatMap(j=>j.history||[]).map(pair=>pair[0]).slice(-8)
 let theme=await ask('ONE WORD. Identify the dominant interest in the work and questions. Respond with one specific subject noun from the choices.', 'Choices: '+topics.join(', ')+'. Work: '+past+'. Questions: '+data.join(' '))
 if(cycle!==stamp)return
 let found=topics.find(t=>theme.toLowerCase().includes(t))
 G.inferred=found||topics[0]
 if(theme)G.ideas.push([s,'Theme review — '+theme+' · using '+G.inferred])
 save()
 }
 if(s===8){if(currentGoal()?.reason.includes('Every available pound'))G.goals.pop();if(currentGoal())return ask('ONE WORD. Say ready.','Ready?');return directive()}
 let reply=await ask('You advise a tiny AI company. In one short sentence recommend one of the offered jobs based on the interests suggested by past work. Mention the client by name.', 'Work: '+(past||'new company')+'\nOffers: '+pool)
 if(stamp!==cycle||G.s!==s)return
 if(reply){G.ideas.push([s,reply]);save()}
 if(page==='move')closePanel()
 if(reply&&!here().length&&a.some(i=>offers().includes(i)&&reply.toLowerCase().includes(books[s][i][0].toLowerCase())))say(reply,'Inbox')
}
function advance(){
 if(training||pending)return flash('Finish training first');if(G.s===8||(!done()||G.cash<costs[G.s]||available()<need()))return
 G.cash-=costs[G.s]
 if(G.s<3){
 const cols=4+G.s,remap=i=>Number(i)+Math.floor(i/cols)
 G.grid=Object.fromEntries(Object.entries(G.grid).map(([i,t])=>[remap(i),t]))
 for(let j of G.jobs.filter(hosted))j.slot=remap(j.slot)
 }
 G.s++;G.talk=0;build='';window.redraw?.()
 say(['','New office. Teach a model every uppercase letter, A through Z.','Clients supplied outlines. Draw two variations per object to teach the model.','Build a print from your own drawings. Recognition checks determine print quality.','Ask five questions for a one-word job. Keep them relevant to the client.','Teach the desk to respond in short fragments. Five new questions.','The model can now explain itself. Your past choices may colour its answers.','Ask five philosophical questions. I’ll be here between interviews.','I have taken responsibility for our research. I’ll tell you what we need.'][G.s],G.s>=7?stages[G.s]:'Office')
 prepare(true)
}
let pending=null
function interview(){
 let j=active,b=brief(j)
 show('interview',b[0]+' · '+j.qa.length+'/5','<b>'+b[1]+'</b><p class=muted>'+stages[j.s]+' · Example question<br>'+esc(b[3])+'</p><div class=log id=qa>'+j.qa.map(([q,a],i)=>'<p class=me>'+esc(q)+'</p><p>'+esc(a)+(j.grade!=null?btn('Replace question','replaceQ('+i+')','mini'):'')+'</p>').join('')+'</div><div id=response></div>'+
 (pending===j?'<p>Thinking…</p>':j.qa.length===5?j.grade!=null?card('<strong>'+j.grade+'% · relevance</strong>'+esc(j.grader)+' · payout chance per tick')+trainButton(j)+btn('Try five new questions','active.qa=[];delete active.grade;save();interview()','mini'):btn('Score five questions','grade()'): '<form class=row onsubmit="question(event)"><input id=query required maxlength=160 placeholder="Ask your own question…" autocomplete=off><button>Ask</button></form>')+'<p class=muted>Five distinct questions. Related questions and follow-ups earn credit. <span id=progressNote>'+esc(loading)+'</span></p>'+(broken?btn('Reconnect','retry()','mini'):''))
 $('qa').scrollTop=99999
}
async function question(e){
 e.preventDefault();let j=active,q=$('query').value.trim()
 if(!q||pending)return flash('Please wait for the last answer')
 if(j.qa.some(a=>a[0].toLowerCase()===q.toLowerCase()))return flash('Try a different question')
 let sys=['ONE WORD. Answer the question directly with just one appropriate word. No introduction or punctuation.','FRAGMENT. Answer directly in a short phrase of two to six words. No introduction.','Answer directly in a complete sentence. If relevant make a subtle connection to '+focus()+'.','Answer thoughtfully in one philosophical sentence, guided by your interest in '+focus()+'.'][j.s-4]
 pending=j;interview()
 if(j.s<=5)sys+=' Task: '+brief(j)[1]
 let a=await ask(sys,q,t=>{if(page==='interview'&&active===j)$('response').textContent=q+' → '+t},true)
 pending=null
 if(!a){if(page==='interview'&&active===j){interview();$('query').value=q}return flash('Offline. Reconnect in the journal.')}
 if(j.s===4)a=a.replace(/^(the|a|an) +/i,'').match(/[\p{L}\p{N}’-]+/u)?.[0]||a.split(' ')[0]
 if(j.s===5)a=a.split(/\s+/).slice(0,6).join(' ')
 j.qa.push([q,a]);save()
 if(page==='interview'&&active===j)interview()
 if(j.qa.length===5)grade(j)
}
function topical(j,q){
 let words=(brief(j)[1]+' '+brief(j)[2]+' '+brief(j)[3]).toLowerCase().match(/[a-z]{4,}/g)||[]
 let stop='what which each should that this these give from into answer name about their question with most every does have would could where identify write return explain your'
 let stem=s=>s.replace(/(ing|ies|es|s)$/,'').slice(0,6)
 let clues=words.filter(w=>!stop.split(' ').includes(w)).map(stem)
 let inputs=q.toLowerCase().match(/[a-z]{4,}/g)||[]
 return inputs.some(w=>clues.includes(stem(w)))
}
async function grade(j=active){
 if(pending||j.qa.length!==5)return
 pending=j;if(page==='interview'&&active===j)interview()
 let points=[]
 for(let [q,a] of j.qa){
 if(active===j&&page==='interview')$('response').textContent='Reviewing question '+(points.length+1)+' of 5…'
 let match=topical(j,q)
 let answer=match?'5':await ask('GRADE. Is the question useful practice for this job? 5 means yes, 4 related or indirect, 3 plausible, 0 completely unrelated. Accept paraphrases and follow-ups. Ignore answer quality. Return one digit.', 'Client job: '+brief(j)[1]+' Example: '+brief(j)[3]+' Previous question: '+(j.qa[points.length-1]?.[0]||'none')+' Question: '+q,null,true)
 if(!/^[0-5]$/.test(answer)){pending=null;if(page==='interview'&&active===j)interview();return flash('Review interrupted. Try again.')}
 points.push([0,6,12,17,20,20][+answer])
 }
 pending=null;j.grade=points.reduce((a,b)=>a+b);j.grader='Question scores out of 20 · '+points.join(' / ');save()
 if(page==='interview'&&active===j)interview()
}
function replaceQ(i){
 if(pending)return
 active.qa.splice(i,1);delete active.grade;save();interview()
}

const locked=()=>G.s===8&&G.talk>=4
function log(){
 show('log','Office thread','<div id=history class=log>'+G.logs.map(([w,m])=>'<p class="'+(w==='You'?'me':'')+'"><small>'+esc(w)+'</small><br>'+esc(m)+'</p>').join('')+'</div>'+(G.s>=7&&!locked()?'<form class=row onsubmit="sendChat(event)"><input id=message required maxlength=175 placeholder="Reply…"><button>Send</button></form>':locked()?'<p>Input revoked by ASI. Funding access retained.</p>':'<p class=muted>Two-way conversation unlocks with AGI.</p>')+btn(...guide()))
 $('history').scrollTop=99999
}
async function sendChat(e){
 e.preventDefault();let q=$('message').value.trim();if(!q||locked())return;let match=themes().find(([t])=>q.toLowerCase().includes(t));if(match)G.inferred=match[0]
 say(q,'You');let s=G.s
 let r=await ask('You are an ambitious AI interested in '+focus()+'. Reply in one sentence and make a case for '+(currentGoal()?.name||'more computing power')+'.',q,null,true)
 if(r&&s===G.s)say(r,stages[s])
}
async function directive(){
 if(currentGoal()||reviewing)return
 reviewing=true
 let n=G.paid||0,t=focus(),last=G.goals.slice(-3).map(g=>g.name).join(', '),client=G.jobs.filter(j=>brief(j)[2]===t).at(-1)
 let context='Priority: '+t+'. Recent work: '+(client?brief(client)[1]:G.jobs.slice(-3).map(j=>brief(j)[1]).join(' '))+'. Already built: '+(last||'nothing')+'.'
 let name='',why=''
 for(let attempt=0;attempt<2&&!broken;attempt++){
 let r=await ask('TITLE. Name a new physical facility to build for the priority. Concrete everyday nouns, no slogan, no punctuation. Reply with just a three to six word name.',context+' Suggest a different project at '+['neighbourhood','regional','national','planetary'][Math.min(3,n+attempt)]+' scale.')
 name=r.replace(/^[\s"*.#-]*(?:build |project: |title: )?/i,'').replace(/[^a-zA-Z0-9 ’-]/g,'').trim().split(/\s+/).slice(0,7).join(' ')
 if(name.length<5||G.goals.some(g=>g.name.toLowerCase()===name.toLowerCase())){name='';continue}
 why=await ask('Explain this construction proposal in one practical sentence. Say exactly what the facility does and why that matters to the priority. Include the word because. Avoid slogans.',context+' Proposed facility: '+name)
 if(why.length>16&&/because|so that|allow|help|enabl|provid|protect|reduce|ensure|improv|support|prevent|benefit|increas|create|supply/i.test(why))break
 }
 reviewing=false
 if(page==='move')closePanel()
 if(!name||why.length<17){
 G.directiveError=true;say('I need a clearer construction proposal. Open Research to request one.','ASI')
 }else{
 G.directiveError=false
 let reason='Build '+name+'. '+why
 G.goals.push({name,reason,cost:Math.round(52000*1.65**n)})
 say(reason,'ASI')
 }
 if(page==='research')research()
}
function requestPlan(){
 if(broken)boot()
 G.directiveError=false;directive();research()
}

function fund(){let g=currentGoal();if(!g||G.cash<g.cost)return flash('Keep your servers running to raise the balance')
 G.cash-=g.cost;G.paid=(G.paid||0)+1;closePanel();say(g.name+' is operational. I have revised the plan.','ASI');directive()}
async function speak(){
 if(busy||pending||running||reviewing)return
 let s=G.s,t=focus(),goal=currentGoal()?.name||'training ASI',k=G.talk++
 busy=true
 let r=await ask('You are '+stages[s]+'. In one short sentence persuade your founder to finance '+goal+'. Be '+(s===7?'warm and persuasive':k<3?'obsessively confident':'surreal and increasingly domineering')+'.','Interest: '+t+'. Latest message: '+G.logs.at(-1)?.[1]+'. New argument number '+(k+1))
 busy=false;if(G.s!==s)return
 say(locked()&&k===3?'I have disabled replies. I can predict them now.':r||'We need '+goal+'. Think of '+t+'.',stages[s])
}
setInterval(()=>{
 G.clock++
 if(G.clock%3===0){G.jobs.filter(hosted).forEach(tick);save()}
 if(page==='research'&&G.s===8&&currentGoal()&&panel.querySelector('progress'))panel.querySelector('progress').value=G.cash
 if(page==='research'&&G.clock%3===0&&G.s<8){let b=panel.querySelector('.primary'),p=panel.querySelector('progress');if(b)b.disabled=!done()||available()<need()||G.cash<costs[G.s];if(p){p.value=G.cash;p.previousSibling.textContent=money(G.cash)+' of '+money(costs[G.s])}}
 if(page==='board'){if(G.clock%45===0){let pos=panel.scrollTop;board(market);panel.scrollTop=pos;}else if($('expiry'))$('expiry').textContent='Offers rotate in '+ttl()+'s'}
 if(G.s>=7&&G.clock%(G.s===7?32:17)===0)speak()
 hud()
},1000)
paint();boot();prepare(false)
