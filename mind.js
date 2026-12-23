const send=(type,data)=>postMessage({type,...data}),note=msg=>send('note',{msg})
let runtime
async function load(){
 note('Loading assistant AI…')
 const id='LiquidAI/LFM2.5-350M-ONNX'
 const {AutoTokenizer,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js')
 env.allowLocalModels=false
 const tokenizer=await AutoTokenizer.from_pretrained(id)
 const ort=await import('https://cdn.jsdelivr.net/npm/onnxruntime-web@1.24.3/dist/ort.webgpu.min.mjs')
 ort.env.wasm.numThreads=1
 ort.env.wasm.wasmPaths='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.24.3/dist/'
 const name='model_q4f16.onnx',path=name+'_data'
 const cache=await self.caches?.open('garage-liquid-1').catch(()=>null)
 async function file(key,size){
 const url='https://huggingface.co/'+id+'/resolve/main/onnx/'+key
 const saved=await cache?.match(url),r=saved||await fetch(url)
 if(!r.ok)throw Error('assistant download failed '+r.status)
 const bytes=new Uint8Array(size),reader=r.body.getReader()
 let n=0,pc=-1
 while(true){
 const {done,value}=await reader.read()
 if(done)break
 bytes.set(value,n);n+=value.length
 const next=Math.floor(100*n/size)
 if(size>1e6&&pc!==next){pc=next;note((saved?'Reading':'Downloading')+' assistant · '+pc+'%')}
 }
 if(n!==size){await cache?.delete(url);throw Error('Incomplete download. Try again.')}
 if(!saved&&cache)await cache.put(url,new Response(bytes)).catch(()=>{})
 return bytes
 }
 const graph=await file(name,182827),data=await file(path,254965760)
 const adapter=await navigator.gpu?.requestAdapter().catch(()=>null)
 const create=executionProviders=>ort.InferenceSession.create(graph,{executionProviders,externalData:[{path,data}]})
 let session,engine='CPU'
 note('Starting assistant…')
 if(adapter?.features.has('shader-f16'))try{session=await create(['webgpu','wasm']);engine='WebGPU'}catch{}
 session??=await create(['wasm'])
 return {session,ort,tokenizer,engine}
}
async function answer({session,ort,tokenizer,engine},system,q,base){
 const prompt='<|startoftext|><|im_start|>system\n'+system+'<|im_end|>\n<|im_start|>user\n'+q+'<|im_end|>\n<|im_start|>assistant\n'
 let ids=tokenizer.encode(prompt,{add_special_tokens:false}),past,len=0,text='',reply=[],first
 const ints=a=>new ort.Tensor('int64',BigInt64Array.from(a,BigInt),[1,a.length])
 const release=o=>Object.values(o||{}).forEach(t=>t.dispose())
 try{
 for(let step=0;step<(system.startsWith("GRADE")?1:system.startsWith("FRAGMENT")?10:system.startsWith("TITLE")?12:50);step++){
 const feed={input_ids:ints(ids),attention_mask:ints(Array(len+ids.length).fill(1)),num_logits_to_keep:new ort.Tensor('int64',BigInt64Array.of(1n),[])}
 for(const name of session.inputNames.filter(n=>n.startsWith('past'))){
 const conv=name.startsWith('past_conv')
 feed[name]=past?past[name.replace('past_key_values','present').replace('past_conv','present_conv')]:new ort.Tensor('float16',new Uint16Array(conv?3072:0),conv?[1,1024,3]:[1,8,0,64])
 }
 const out=await session.run(feed)
 release(past);past=out;len+=ids.length
 const data=out.logits.data,bits=new Uint16Array(data.buffer,data.byteOffset,data.length)
 // IEEE half precision values sort by magnitude with reversed order for negatives.
 let best=0,max=-65536
 const allowed=system.startsWith('GRADE')?new Set([...('012345')].map(d=>tokenizer.encode(d,{add_special_tokens:false})[0])):null
 for(let i=0;i<bits.length;i++){
 if(allowed&&!allowed.has(i))continue
 const v=bits[i],score=v&32768?32768-v:v
 if(score>max){best=i;max=score}
 }
 if(best===7||best<=2)break
 reply.push(best);ids=[best]
 text=tokenizer.decode(reply,{skip_special_tokens:true}).trim()
 send('partial',{text});first??=performance.now()
 if(step)send('speed',{value:engine+' · '+(1000*step/(performance.now()-first)).toFixed(1)+' tokens/s'})
 if(system.startsWith("ONE WORD")&&/\s/.test(text.replace(/^(a|an|the) +/i,"")))break
 if(/[.!?]$/.test(text)&&text.length>12&&!/\d\.$/.test(text))break
 }
 return text||'…'
 }finally{release(past)}
}
onmessage=async({data:d})=>{
 try{
 runtime??=await load()
 const text=await answer(runtime,d.system,d.q,false)
 send('result',{text})
 }catch(e){send('error',{msg:String(e.message||e).slice(0,130)})}
}
