// Rooms on the web address, where there is no Claude to connect two phones.
// They find each other by room number through public MQTT servers, then talk directly when they can (same Wi-Fi), which is much quicker.
// Only what happens in the fight is sent. Same shape as the room service the game uses inside Claude: join(name) -> {presence, onPeers, leave}.
{
const SERVERS=['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt','wss://test.mosquitto.org:8081'];
const rid=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(b=>(b%36).toString(36)).join(''),now=()=>performance.now();
const lib=()=>window.mqtt?Promise.resolve():new Promise((ok,no)=>{const e=document.createElement('script');e.src='mqtt.min.js';e.onload=ok;e.onerror=()=>{e.remove();no(new Error('load'))};document.head.append(e)});
const room=async name=>{
 const id=rid(),topic='golem-fighter/v1/'+name,P=new Map(),heard=[],fast=[],L=[];let mine={},seq=0,sent=0,allAt=-1e9,timer=0,closed=false,ready,last=new Map(),queued=false;
 const first=new Promise(r=>ready=r),other=()=>P.values().next().value;
 const peers=()=>[{peer:id,sameTab:true,isMe:true,kind:'viewer',presence:mine},...[...P.values()].map(p=>({peer:p.peer,sameTab:false,isMe:false,kind:'viewer',presence:p.presence}))];
 const fire=()=>{queued=false;if(closed)return;const cur=new Map(peers().map(p=>[p.peer,p])),ch={peers:[...cur.values()],joined:[...cur.values()].filter(p=>!last.has(p.peer)),left:[...last.values()].filter(p=>!cur.has(p.peer)),updated:[...cur.values()]};last=cur;for(const f of[...L])f(ch)};
 const soon=()=>{if(!queued){queued=true;setTimeout(fire,0)}};
 // ---- the direct line
 let pc=null,dc=null,dcAt=-1e9,tries=0,pcAt=0;
 const direct=()=>dc&&dc.readyState==='open'&&now()-dcAt<2500;
 const drop=()=>{if(pc){try{pc.close()}catch(e){}}pc=dc=null};
 const wire=c=>{dc=c;c.onopen=()=>{dcAt=now();flush()};c.onmessage=e=>{if(typeof e.data==='string'){dcAt=now();take(e.data,-1)}}};
 const gathered=q=>new Promise(r=>{if(q.iceGatheringState==='complete')return r();q.addEventListener('icegatheringstatechange',()=>{if(q.iceGatheringState==='complete')r()});setTimeout(r,1500)});
 const call=async to=>{if(!window.RTCPeerConnection||tries>=4)return;tries++;pcAt=now();drop();try{const q=pc=new RTCPeerConnection();wire(q.createDataChannel('g',{ordered:false,maxRetransmits:0}));await q.setLocalDescription(await q.createOffer());await gathered(q);if(pc===q)post({i:id,to,sd:q.localDescription.toJSON()},true)}catch(e){drop()}};
 const signal=async m=>{if(m.to!==id||!P.has(m.i)||!window.RTCPeerConnection||typeof m.sd.sdp!=='string')return;try{if(m.sd.type==='offer'&&m.i<id){drop();const q=pc=new RTCPeerConnection();q.ondatachannel=e=>{if(pc===q)wire(e.channel)};await q.setRemoteDescription({type:'offer',sdp:m.sd.sdp});await q.setLocalDescription(await q.createAnswer());await gathered(q);if(pc===q)post({i:id,to:m.i,sd:q.localDescription.toJSON()},true)}else if(m.sd.type==='answer'&&pc&&pc.signalingState==='have-local-offer')await pc.setRemoteDescription({type:'answer',sdp:m.sd.sdp})}catch(e){drop()}};
 // ---- reading and sending
 const take=(t,from)=>{if(closed||t.length>8000)return;let m;try{m=JSON.parse(t)}catch(e){return}if(!m||typeof m.i!=='string'||m.i===id||m.i.length>16)return;
  if(m.sd&&typeof m.sd==='object'){signal(m);return}if(m.bye){if(P.delete(m.i))soon();return}if(!m.p||typeof m.p!=='object'||!Number.isFinite(m.s))return;if(from>=0)heard[from]=now();
  const o=P.get(m.i);if(o&&m.s<=o.s)return;if(m.a&&from>=0)for(let i=0;i<SERVERS.length;i++)fast[i]=(fast[i]||0)*.8+(i===from?1:0);if(!o&&P.size>5)return;P.set(m.i,{peer:m.i,s:m.s,at:now(),presence:m.p});soon();if(!o&&P.size===1&&id<m.i)call(m.i)};
 const C=SERVERS.map((u,i)=>{const c=mqtt.connect(u,{clientId:'gf'+rid(),clean:true,reconnectPeriod:2000,connectTimeout:7000});c.on('connect',()=>c.subscribe(topic,{qos:0},e=>{if(!e){c.ok=true;ready(true);flush()}}));c.on('close',()=>{c.ok=false});c.on('error',()=>{});c.on('message',(t,b)=>take(b.toString(),i));return c});
 // to the server that brings the other phone's news first; once a second to all of them
 const post=(o,all)=>{const s=JSON.stringify(o);let l=C.filter(c=>c.ok);if(!all){let k=-1;C.forEach((c,i)=>{if(c.ok&&now()-(heard[i]??-1e9)<3000&&(k<0||(fast[i]||0)>(fast[k]||0)))k=i});if(k>=0)l=[C[k]]}for(const c of l)try{c.publish(topic,s,{qos:0})}catch(e){}};
 const flush=()=>{clearTimeout(timer);timer=0;if(closed)return;sent=now();const all=sent-allAt>1000,m={i:id,s:++seq,p:mine};if(all)m.a=1;let went=false;if(dc&&dc.readyState==='open')try{if(dc.bufferedAmount<20000)dc.send(JSON.stringify(m));went=direct()}catch(e){}if(all){allAt=sent;post(m,true)}else if(!went)post(m)};
 const beat=setInterval(()=>{for(const[k,p]of P)if(now()-p.at>12000){P.delete(k);soon()}if(now()-sent>900)flush();const o=other();if(o&&P.size===1&&id<o.peer&&!direct()&&now()-pcAt>8000)call(o.peer)},1000);
 const end=()=>{closed=true;clearInterval(beat);clearTimeout(timer);drop();for(const c of C)try{c.end(true)}catch(e){}};
 if(!await Promise.race([first,new Promise(r=>setTimeout(r,9000,false))])){end();throw{code:'unavailable'}}
 return{name,get direct(){return!!direct()},presence:async q=>{if(closed)return;const o={...mine};for(const k in q)if(q[k]===null)delete o[k];else o[k]=q[k];mine=o;const gap=direct()?30:66,w=gap-(now()-sent);if(w<=0)flush();else if(!timer)timer=setTimeout(flush,w)},
  onPeers:f=>{L.push(f);soon();return()=>{const i=L.indexOf(f);if(i>=0)L.splice(i,1)}},leave:async()=>{if(closed)return;const b={i:id,bye:1};if(dc&&dc.readyState==='open')try{dc.send(JSON.stringify(b))}catch(e){}post(b,true);closed=true;setTimeout(end,250)}}};
window.golemRelay=async()=>{try{await lib()}catch(e){return null}return{join:room}};
}
