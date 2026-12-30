(()=>{'use strict';
const $=id=>document.getElementById(id),canvas=$('board'),ctx=canvas.getContext('2d');
const colors={white:'#f4f0df',yellow:'#f4d35e',blue:'#76c7e8',pink:'#ef91b4'};
const chalkFont='"Kalam","Patrick Hand","Comic Sans MS","Segoe Print",cursive';
let lesson,playing=false,elapsed=0,last=0,raf=0,recorder=null,chunks=[],speechOn=false,lastSpokenScene=-1,speechDone=true,speechRun=0;
const speechSupported=!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
function stopSpeech(){speechRun++;if(speechSupported)window.speechSynthesis.cancel();lastSpokenScene=-1;speechDone=true;}
function narrationChunks(text){const sentences=String(text).match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[String(text)];const out=[];let part='';for(const sentence of sentences){const next=(part+' '+sentence).trim();if(next.length>165&&part){out.push(part.trim());part=sentence;}else part=next;}if(part.trim())out.push(part.trim());return out;}
function speakScene(scene,index){
 if(!speechOn||!speechSupported||!scene?.narration||lastSpokenScene===index)return;
 window.speechSynthesis.cancel();lastSpokenScene=index;speechDone=false;const run=++speechRun;
 const voices=window.speechSynthesis.getVoices(),preferred=voices.find(v=>/^en/i.test(v.lang)&&/natural|google|microsoft/i.test(v.name))||voices.find(v=>/^en/i.test(v.lang));
 const queue=narrationChunks(scene.narration);let position=0;
 const next=()=>{if(run!==speechRun||lastSpokenScene!==index)return;if(position>=queue.length){speechDone=true;if(playing&&scene.end>elapsed){elapsed=scene.end;ui();}return;}
  const utterance=new SpeechSynthesisUtterance(queue[position++]);utterance.rate=0.96;utterance.pitch=1;utterance.volume=1;if(preferred)utterance.voice=preferred;
  utterance.onend=next;utterance.onerror=()=>{if(run===speechRun){if(position<queue.length)next();else{speechDone=true;}}};
  window.speechSynthesis.speak(utterance);
 };
 next();
}
const demo={title:'How hash tables work',objective:'Understand how a key is converted into an index so a value can be found quickly.',duration:150,scenes:[
{title:'The lookup problem',start:0,end:22,narration:'Imagine you have a phone book with hundreds of names. You want Meera’s number. Scanning every name one by one takes time. What if we could jump close to the answer straight away?',elements:[{type:'text',text:"Where is Meera's number?",x:960,y:240,size:76,color:'white',align:'center',at:1},{type:'rect',x:510,y:360,w:900,h:190,color:'white',width:5,at:5},{type:'text',text:'Meera',x:960,y:435,size:76,color:'yellow',align:'center',at:8},{type:'underline',x:810,y:478,w:300,color:'yellow',width:5,at:9},{type:'text',text:'+91 98765 43210',x:960,y:510,size:48,color:'white',align:'center',at:12},{type:'highlight',x:790,y:475,w:340,h:72,color:'blue',width:4,at:14},{type:'text',text:'We need a fast way to find a value.',x:960,y:700,size:39,color:'blue',align:'center',at:17}]},
{title:'Key and value',start:22,end:43,narration:'A hash table stores information as key and value pairs. The key is what we search for, like Meera’s name. The value is the information we want, like her phone number.',elements:[{type:'text',text:'KEY',x:510,y:260,size:52,color:'yellow',at:1},{type:'text',text:'Meera',x:510,y:365,size:75,color:'white',at:4},{type:'arrow',x1:700,y1:350,x2:1110,y2:350,color:'blue',width:7,at:8},{type:'text',text:'VALUE',x:1330,y:260,size:52,color:'yellow',align:'center',at:11},{type:'text',text:'+91 98765 43210',x:1330,y:365,size:43,color:'white',align:'center',at:14},{type:'text',text:'A key points to the value we want.',x:960,y:700,size:39,color:'blue',align:'center',at:18}]},
{title:'The hash function',start:43,end:70,narration:'Here is the clever part. A hash function takes the key and converts it into a number. We use that number as an index in an array. In this example, Meera maps to index two.',elements:[{type:'node',label:'KEY',x:230,y:820,w:280,h:110,color:'yellow',size:38,at:2},{type:'connector',x1:510,y1:875,x2:690,y2:875,color:'blue',width:7,at:5},{type:'node',label:'HASH',x:700,y:820,w:300,h:110,color:'white',size:38,at:8},{type:'connector',x1:1000,y1:875,x2:1180,y2:875,color:'blue',width:7,at:11},{type:'node',label:'INDEX 2',x:1190,y:820,w:330,h:110,color:'yellow',size:38,at:14},{type:'text',text:'KEY',x:340,y:270,size:48,color:'yellow',align:'center',at:1},{type:'text',text:'Meera',x:340,y:365,size:68,color:'white',align:'center',at:4},{type:'arrow',x1:510,y1:350,x2:730,y2:350,color:'blue',width:7,at:7},{type:'rect',x:740,y:260,w:440,h:190,color:'blue',width:5,at:10},{type:'text',text:'HASH FUNCTION',x:960,y:365,size:43,color:'white',align:'center',at:13},{type:'arrow',x1:1190,y1:350,x2:1390,y2:350,color:'blue',width:7,at:17},{type:'text',text:'2',x:1510,y:370,size:100,color:'yellow',align:'center',at:20},{type:'text',text:'It converts a key into an array index.',x:960,y:700,size:39,color:'white',align:'center',at:23}]},
{title:'Store at an index',start:70,end:98,narration:'Our array has numbered slots. Since the hash function returned two, we store the key and its value in slot two. Later, we can hash the same key again and go directly to that location.',elements:[{type:'equation',text:'hash("Meera") = 2',x:960,y:245,size:62,color:'yellow',align:'center',at:3},{type:'equation',text:'array[2] = Meera → number',x:960,y:600,size:50,color:'white',align:'center',at:11},{type:'text',text:'INDEX',x:960,y:155,size:48,color:'yellow',align:'center',at:1},...[0,1,2,3,4].map((n,i)=>({type:'text',text:String(n),x:430+i*265,y:310,size:42,color:n===2?'yellow':'white',align:'center',at:4})),{type:'rect',x:300,y:355,w:1320,h:180,color:'white',width:5,at:7},...[564,828,1092,1356].map(x=>({type:'line',x1:x,y1:355,x2:x,y2:535,color:'white',width:4,at:8})),{type:'text',text:'Meera → number',x:960,y:465,size:36,color:'yellow',align:'center',at:13},{type:'text',text:'The hash tells us where to store it.',x:960,y:700,size:39,color:'blue',align:'center',at:20}]},
{title:'What about collisions?',start:98,end:128,narration:'But what if two different keys produce the same index? That is called a collision. Hash tables handle collisions with strategies such as chaining, where a slot holds a small collection, or probing, where we look for another available slot.',elements:[{type:'text',text:'A different key can land here too.',x:960,y:180,size:48,color:'white',align:'center',at:1},{type:'circle',x:960,y:460,r:125,color:'pink',width:7,at:5},{type:'text',text:'2',x:960,y:480,size:100,color:'yellow',align:'center',at:9},{type:'text',text:'COLLISION',x:960,y:690,size:56,color:'pink',align:'center',at:14},{type:'highlight',x:730,y:645,w:460,h:90,color:'pink',width:5,at:16},{type:'text',text:'Use a strategy such as chaining or probing.',x:960,y:820,size:34,color:'white',align:'center',at:20}]},
{title:'The big picture',start:128,end:150,narration:'So that is the big idea. We start with a key, pass it through a hash function, get an index, and use that index to find the value. Hash tables make lookups fast on average. The key takeaway: key, hash, index, value.',elements:[{type:'text',text:'KEY',x:300,y:390,size:65,color:'yellow',align:'center',at:1},{type:'arrow',x1:440,y1:375,x2:690,y2:375,color:'blue',width:7,at:4},{type:'text',text:'HASH',x:850,y:390,size:65,color:'white',align:'center',at:7},{type:'arrow',x1:1010,y1:375,x2:1260,y2:375,color:'blue',width:7,at:10},{type:'text',text:'VALUE',x:1490,y:390,size:65,color:'yellow',align:'center',at:13},{type:'text',text:'Key  →  Hash  →  Index  →  Value',x:960,y:650,size:50,color:'white',align:'center',at:16},{type:'text',text:'A hash table helps us find data by its key.',x:960,y:820,size:36,color:'blue',align:'center',at:19}]}
]};
function normalize(data){if(!data||!Array.isArray(data.scenes)||!data.scenes.length)throw Error('Lesson JSON needs a non-empty scenes array.');const duration=Number(data.duration)||Math.max(...data.scenes.map(s=>Number(s.end)||0));if(!(duration>0))throw Error('Lesson duration must be greater than zero.');let prev=0;for(const s of data.scenes){if(!Number.isFinite(+s.start)||!Number.isFinite(+s.end)||s.start<prev||s.end<=s.start||s.end>duration)throw Error('Scenes need ordered start/end times within the lesson duration.');if(!Array.isArray(s.elements))s.elements=[];if(s.narration!==undefined&&typeof s.narration!=='string')throw Error('Scene narration must be text.');prev=s.end;for(const e of s.elements){if(!['text','line','arrow','rect','circle','underline','highlight','erase','node','connector','equation'].includes(e.type))throw Error('Unsupported element type: '+e.type);if(!Number.isFinite(Number(e.at??0)))throw Error('Every element at value must be numeric.');}}return {...data,duration};}
function fitText(text,maxWidth,size){ctx.font='500 '+size+'px '+chalkFont;while(ctx.measureText(text).width>maxWidth&&size>18){size-=2;ctx.font='500 '+size+'px '+chalkFont;}return size;}
function strokePath(draw,color,width){
 const chalk=colors[color]||color||colors.white,base=width||5;
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 // Main chalk body: continuous and readable, with only a restrained soft edge.
 ctx.globalAlpha*=0.92;ctx.strokeStyle=chalk;ctx.lineWidth=base;ctx.shadowColor=chalk;ctx.shadowBlur=1.1;ctx.setLineDash([]);draw();
 // Fine broken grain along the centre, varied in spacing rather than a dotted outline.
 ctx.shadowBlur=0;ctx.globalAlpha*=0.34;ctx.strokeStyle='#fffdf0';ctx.lineWidth=Math.max(1,base*.34);ctx.setLineDash([13,3,2,5,7,4]);ctx.lineDashOffset=1.7;draw();
 // A tiny soft edge gives the stroke chalk body without looking neon.
 ctx.globalAlpha*=0.2;ctx.strokeStyle=chalk;ctx.lineWidth=base*1.65;ctx.setLineDash([]);ctx.shadowColor=chalk;ctx.shadowBlur=2.2;draw();
 ctx.restore();
}
function drawChalkHand(x,y,size,color,wristAngle=0,settle=0){
 // The chalk nib is anchored at (x,y); the illustrated hand sits behind it.
 const s=Math.max(0.82,Math.min(1.12,size/48));
 ctx.save();ctx.globalAlpha=1;ctx.translate(x,y);ctx.rotate(wristAngle);ctx.scale(s,s);
 ctx.globalAlpha=1;ctx.lineCap='round';ctx.lineJoin='round';
 // Chalk shaft, ending exactly at the current writing point.
 ctx.save();ctx.rotate(-0.38);
 const chalk=ctx.createLinearGradient(-36,-2,-2,2);
 chalk.addColorStop(0,'#aaa99f');chalk.addColorStop(.45,'#fffdf0');chalk.addColorStop(1,'#d7d2c5');
 ctx.fillStyle=chalk;ctx.strokeStyle='rgba(35,39,34,.8)';ctx.lineWidth=1.1;
 ctx.beginPath();ctx.moveTo(-37,-4);ctx.quadraticCurveTo(-35,-6,-31,-5);ctx.lineTo(-3,-2);ctx.lineTo(0,0);ctx.lineTo(-3,3);ctx.lineTo(-32,5);ctx.quadraticCurveTo(-37,4,-37,-4);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle=color;ctx.shadowColor=color;ctx.shadowBlur=2;ctx.beginPath();ctx.arc(0,0,1.8,0,Math.PI*2);ctx.fill();ctx.restore();
 // Cuff and sleeve, behind the palm.
 const sleeve=ctx.createLinearGradient(4,23,35,49);sleeve.addColorStop(0,'#627786');sleeve.addColorStop(1,'#263c4a');
 ctx.fillStyle=sleeve;ctx.strokeStyle='rgba(8,17,20,.85)';ctx.lineWidth=1.8;
 ctx.beginPath();ctx.moveTo(4,28);ctx.quadraticCurveTo(17,22,27,32);ctx.lineTo(45,48);ctx.quadraticCurveTo(49,53,44,58);ctx.lineTo(34,67);ctx.quadraticCurveTo(29,70,24,65);ctx.lineTo(3,46);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.strokeStyle='rgba(235,240,236,.48)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(19,31);ctx.quadraticCurveTo(28,37,36,47);ctx.stroke();
 // Palm and curled fingers. Opaque, crisp edges avoid the washed-out cursor look.
 const skin=ctx.createLinearGradient(-18,4,22,47);skin.addColorStop(0,'#f1c9a6');skin.addColorStop(.52,'#d5a17e');skin.addColorStop(1,'#a96f56');
 ctx.fillStyle=skin;ctx.strokeStyle='rgba(54,34,27,.9)';ctx.lineWidth=1.65;
 ctx.beginPath();ctx.moveTo(-22,23);ctx.quadraticCurveTo(-25,16,-18,12);ctx.quadraticCurveTo(-13,9,-8,15);ctx.lineTo(-10,4);ctx.quadraticCurveTo(-8,-3,-2,-2);ctx.quadraticCurveTo(4,-1,2,7);ctx.lineTo(4,15);ctx.lineTo(7,4);ctx.quadraticCurveTo(10,-2,15,1);ctx.quadraticCurveTo(20,4,16,11);ctx.lineTo(15,21);ctx.lineTo(20,14);ctx.quadraticCurveTo(25,10,29,15);ctx.quadraticCurveTo(32,19,27,26);ctx.lineTo(20,40);ctx.quadraticCurveTo(14,51,2,51);ctx.quadraticCurveTo(-8,50,-14,41);ctx.lineTo(-23,31);ctx.quadraticCurveTo(-27,27,-22,23);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.strokeStyle='rgba(92,53,39,.62)';ctx.lineWidth=1.25;ctx.beginPath();ctx.moveTo(-8,17);ctx.quadraticCurveTo(-3,14,1,18);ctx.moveTo(7,17);ctx.quadraticCurveTo(11,14,15,18);ctx.moveTo(-18,28);ctx.quadraticCurveTo(-13,25,-9,29);ctx.stroke();
 ctx.strokeStyle='rgba(255,239,220,.72)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-4,4);ctx.quadraticCurveTo(-2,2,0,6);ctx.moveTo(11,5);ctx.quadraticCurveTo(13,4,14,8);ctx.stroke();
 // Thumb crosses over the shaft to make the grip legible.
 ctx.fillStyle=skin;ctx.strokeStyle='rgba(54,34,27,.85)';ctx.lineWidth=1.3;
 ctx.beginPath();ctx.moveTo(-19,22);ctx.quadraticCurveTo(-11,14,-5,19);ctx.quadraticCurveTo(1,23,-4,29);ctx.quadraticCurveTo(-10,34,-18,29);ctx.quadraticCurveTo(-23,27,-19,22);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.restore();
}
function strokePoint(e,progress){
 const p=Math.max(0,Math.min(1,progress)),x=e.x||0,y=e.y||0;
 if(e.type==='line'||e.type==='arrow'||e.type==='connector')return {x:e.x1+(e.x2-e.x1)*p,y:e.y1+(e.y2-e.y1)*p,a:Math.atan2(e.y2-e.y1,e.x2-e.x1)};
 if(e.type==='underline')return {x:e.x+e.w*p,y:e.y,a:0};
 if(e.type==='circle'){const a=-Math.PI/2+Math.PI*2*p;return {x:e.x+Math.cos(a)*e.r,y:e.y+Math.sin(a)*e.r,a:a+Math.PI/2};}
 if(['rect','highlight','node'].includes(e.type)){
  const w=e.w||260,h=e.h||110,r=0;
  const seg=[Math.max(0,w-2*r),Math.PI*r/2,Math.max(0,h-2*r),Math.PI*r/2,Math.max(0,w-2*r),Math.PI*r/2,Math.max(0,h-2*r),Math.PI*r/2];
  const total=seg.reduce((a,b)=>a+b,0);let d=total*p;
  const straight=(len,x1,y1,x2,y2,a)=>{if(d<=len)return {x:x1+(x2-x1)*(len?d/len:0),y:y1+(y2-y1)*(len?d/len:0),a};d-=len;return null;};
  let q;
  q=straight(seg[0],e.x+r,e.y,e.x+w-r,e.y,0);if(q)return q;
  const corners=[[e.x+w-r,e.y+r,-Math.PI/2],[e.x+w-r,e.y+h-r,0],[e.x+r,e.y+h-r,Math.PI/2],[e.x+r,e.y+r,Math.PI]];
  for(let i=0;i<4;i++){
   const [cx,cy,start]=corners[i],len=Math.PI*r/2;
   if(d<=len){const a=start+d/(r||1);return {x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r,a:a+Math.PI/2};}d-=len;
   const ends=[[e.x+w,e.y+h-r,e.x+w,e.y+h-r,Math.PI/2],[e.x+r,e.y+h,e.x+r,e.y+h,Math.PI],[e.x,e.y+r,e.x,e.y+r,-Math.PI/2],[e.x+r,e.y,e.x+r,e.y,0]];
   if(i===0){q=straight(Math.max(0,h-2*r),e.x+w,e.y+r,e.x+w,e.y+h-r,Math.PI/2);if(q)return q;}
   if(i===1){q=straight(Math.max(0,w-2*r),e.x+w-r,e.y+h,e.x+r,e.y+h,Math.PI);if(q)return q;}
   if(i===2){q=straight(Math.max(0,h-2*r),e.x,e.y+h-r,e.x,e.y+r,-Math.PI/2);if(q)return q;}
   if(i===3){q=straight(Math.max(0,w-2*r),e.x+r,e.y,e.x+w-r,e.y,0);if(q)return q;}
  }
 }
 return {x,y,a:0};
}
function drawStrokeHand(e,progress,color){
 if(progress<=0||progress>=1)return;
 const q=strokePoint(e,progress);
 const fade=Math.min(1,progress/.12,(1-progress)/.10);
 ctx.save();ctx.globalAlpha=1;
 // Tiny deterministic powder flecks trail the nib; positions are tied to progress,
 // so pause, seek and recording show the same particles.
 for(let i=0;i<5;i++){const seed=(i*37+Math.floor(progress*1000)*11)%53,side=(i-2)*3.2;
  ctx.globalAlpha=0.38-(i*.045);ctx.fillStyle=color;ctx.beginPath();
  ctx.arc(q.x-Math.cos(q.a)*((i+1)*5)-Math.sin(q.a)*side,q.y-Math.sin(q.a)*((i+1)*5)+Math.cos(q.a)*side,0.7+(seed%3)*0.35,0,Math.PI*2);ctx.fill();
 }
 ctx.globalAlpha=1;drawChalkHand(q.x,q.y,48,color,q.a,progress*2.2);ctx.restore();
}
function drawProgressRect(e,progress){
 const w=e.w||0,h=e.h||0,p=Math.max(0,Math.min(1,progress)),distance=2*(w+h)*p;
 const segments=[[e.x,e.y,e.x+w,e.y],[e.x+w,e.y,e.x+w,e.y+h],[e.x+w,e.y+h,e.x,e.y+h],[e.x,e.y+h,e.x,e.y]];
 let remaining=distance;ctx.beginPath();ctx.moveTo(e.x,e.y);
 for(const [x1,y1,x2,y2] of segments){const len=Math.hypot(x2-x1,y2-y1),t=len?Math.min(1,remaining/len):0;ctx.lineTo(x1+(x2-x1)*t,y1+(y2-y1)*t);remaining-=len;if(remaining<=0)break;}
 ctx.stroke();
}
function drawElement(e,progress){const alpha=Math.max(0,Math.min(1,progress));if(!alpha)return;ctx.save();ctx.globalAlpha=alpha;const col=colors[e.color]||e.color||colors.white;
if(e.type==='text'||e.type==='equation'){
 const content=String(e.text||'');
 const size=fitText(content,1700,e.size||(e.type==='equation'?58:48));
 ctx.font='500 '+size+'px '+chalkFont;
 ctx.fillStyle=col;ctx.textAlign='left';ctx.textBaseline='middle';
 ctx.shadowColor=col;ctx.shadowBlur=2.2;ctx.lineWidth=1.05;ctx.strokeStyle=col;
 const count=Math.min(content.length,Math.max(0,Math.ceil(content.length*alpha)));
 const totalWidth=ctx.measureText(content).width;
 let cursor=e.x;
 if((e.align||'left')==='center')cursor-=totalWidth/2;
 else if((e.align||'left')==='right')cursor-=totalWidth;
 let tipX=cursor,tipY=e.y;
 for(let i=0;i<count;i++){
  const ch=content[i],w=ctx.measureText(ch).width;
  const seed=(ch.charCodeAt(0)*17+i*43)%101;
  const jitterY=((seed%7)-3)*0.72;
  const tilt=(((seed*7)%9)-4)*0.0025;
  ctx.save();ctx.translate(cursor+w/2,e.y+jitterY);ctx.rotate(tilt);
  ctx.globalAlpha=0.78+(seed%5)*0.045;
  ctx.shadowBlur=1.4+(seed%3)*0.6;
  ctx.strokeText(ch,-w/2,0);
  ctx.globalAlpha=0.88+(seed%4)*0.03;
  ctx.fillText(ch,-w/2,0);
  ctx.restore();
  if(ch!==' '&&i%3===1){
   ctx.save();ctx.globalAlpha=0.18;ctx.fillStyle=col;
   const dustX=cursor+w*(0.25+(seed%5)*0.1);
   ctx.beginPath();ctx.arc(dustX,e.y+jitterY+((seed%5)-2)*2,0.8+(seed%3)*0.45,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  cursor+=w;tipX=cursor;tipY=e.y+jitterY;
 }
 if(count>0&&count<content.length){
  ctx.save();ctx.globalAlpha=0.95;ctx.fillStyle=col;ctx.shadowColor=col;ctx.shadowBlur=3;
  ctx.beginPath();ctx.arc(tipX,tipY,Math.max(2,size*0.035),0,Math.PI*2);ctx.fill();
  for(let k=0;k<4;k++){
   const dx=((count*13+k*19)%17)-8,dy=((count*7+k*11)%15)-7;
   ctx.globalAlpha=0.2;ctx.beginPath();ctx.arc(tipX+dx,tipY+dy,1.1+(k%2)*0.7,0,Math.PI*2);ctx.fill();
  }
  const lastChar=content[Math.max(0,count-1)]||' ';
  const handSeed=(lastChar.charCodeAt(0)*13+count*29)%97;
  const wristAngle=Math.sin(count*0.31)*0.055+(((handSeed%7)-3)*0.006);
  const settle=lastChar===' '?count*0.5:count*0.22;
  drawChalkHand(tipX,tipY-(lastChar===' '?10:0),size,col,wristAngle,settle);
  ctx.restore();
 }
}
else if(e.type==='erase'){ctx.globalAlpha=alpha;ctx.fillStyle='#252e27';ctx.fillRect(e.x,e.y,e.w*alpha,e.h);}
else if(e.type==='node'){const w=e.w||260,h=e.h||110,r=Math.min(22,h/4);ctx.globalAlpha=alpha;ctx.fillStyle='rgba(244,240,223,0.055)';ctx.strokeStyle=col;ctx.lineWidth=e.width||5;ctx.shadowColor=col;ctx.shadowBlur=2;ctx.beginPath();ctx.roundRect(e.x,e.y,w,h,r);ctx.fill();ctx.save();ctx.beginPath();ctx.roundRect(e.x,e.y,w,h,r);ctx.clip();drawProgressRect(e,alpha);ctx.restore();ctx.shadowBlur=0;drawStrokeHand(e,alpha,col);if(alpha>.98){ctx.fillStyle=col;ctx.font='600 '+fitText(e.label||'',w-24,e.size||38)+'px '+chalkFont;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(e.label||'',e.x+w/2,e.y+h/2);}}
else if(e.type==='connector'){strokePath(()=>{const x2=e.x1+(e.x2-e.x1)*alpha,y2=e.y1+(e.y2-e.y1)*alpha;ctx.beginPath();ctx.moveTo(e.x1,e.y1);ctx.lineTo(x2,y2);ctx.stroke();if(alpha>.85){const a=Math.atan2(e.y2-e.y1,e.x2-e.x1);ctx.beginPath();ctx.moveTo(e.x2,y2);ctx.lineTo(e.x2-24*Math.cos(a-.5),y2-24*Math.sin(a-.5));ctx.moveTo(e.x2,y2);ctx.lineTo(e.x2-24*Math.cos(a+.5),y2-24*Math.sin(a+.5));ctx.stroke();}},e.color,e.width);drawStrokeHand(e,alpha,col);}
else if(e.type==='underline'){strokePath(()=>{ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+e.w*alpha,e.y);ctx.stroke();},e.color,e.width);drawStrokeHand(e,alpha,col);}
else{strokePath(()=>{if(e.type==='rect'||e.type==='highlight'){ctx.shadowColor=col;ctx.shadowBlur=e.type==='highlight'?12:2;drawProgressRect(e,alpha);}if(e.type==='circle'){ctx.beginPath();ctx.arc(e.x,e.y,e.r,-Math.PI/2,-Math.PI/2+Math.PI*2*alpha);ctx.stroke();}if(e.type==='line'||e.type==='arrow'){const x2=e.x1+(e.x2-e.x1)*alpha,y2=e.y1+(e.y2-e.y1)*alpha;ctx.beginPath();ctx.moveTo(e.x1,e.y1);ctx.lineTo(x2,y2);ctx.stroke();if(e.type==='arrow'&&alpha>.85){const a=Math.atan2(e.y2-e.y1,e.x2-e.x1);ctx.beginPath();ctx.moveTo(e.x2,y2);ctx.lineTo(e.x2-25*Math.cos(a-.5),y2-25*Math.sin(a-.5));ctx.moveTo(e.x2,y2);ctx.lineTo(e.x2-25*Math.cos(a+.5),y2-25*Math.sin(a+.5));ctx.stroke();}}},e.color,e.width);drawStrokeHand(e,alpha,col);}ctx.restore();}
function draw(t){ctx.clearRect(0,0,1920,1080);ctx.fillStyle='#252e27';ctx.fillRect(0,0,1920,1080);ctx.save();for(let i=0;i<190;i++){const x=((i*7919)%1910)+5,y=((i*3571)%1070)+5,r=0.45+(i%4)*0.28;ctx.globalAlpha=0.025+(i%3)*0.009;ctx.fillStyle=i%5===0?'#d8dfd0':'#aeb9a8';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}ctx.restore();ctx.strokeStyle='#354036';ctx.lineWidth=12;ctx.strokeRect(24,24,1872,1032);const scene=lesson.scenes.find(s=>t>=s.start&&t<s.end)||lesson.scenes[lesson.scenes.length-1];const local=t-scene.start;scene.elements.forEach(e=>{const writeDuration=(e.type==='text'||e.type==='equation')?Math.min(3.8,Math.max(0.55,String(e.text||'').length*0.045)):0.58;drawElement(e,Math.max(0,Math.min(1,(local-(e.at||0))/writeDuration)));});const idx=lesson.scenes.indexOf(scene);if(playing&&idx!==lastSpokenScene)speakScene(scene,idx);$('sceneNo').textContent='SCENE '+(idx+1)+' / '+lesson.scenes.length;$('scenes').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('active',i===idx));}
function time(s){s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function ui(){draw(elapsed);$('seek').value=elapsed;$('clock').textContent=time(elapsed)+' / '+time(lesson.duration);}
function tick(now,recording=false){if(!playing)return;if(!last)last=now;const delta=Math.min(0.05,Math.max(0,(now-last)/1000));last=now;const scene=lesson.scenes.find(s=>elapsed>=s.start&&elapsed<s.end)||lesson.scenes[lesson.scenes.length-1];const idx=lesson.scenes.indexOf(scene);if(speechOn&&speechSupported&&scene.narration&&lastSpokenScene===idx&&!speechDone&&elapsed+delta>=scene.end){elapsed=Math.max(elapsed,scene.end-0.01);ui();raf=requestAnimationFrame(t=>tick(t,recording));return;}elapsed=Math.min(lesson.duration,elapsed+delta);ui();if(elapsed>=lesson.duration){playing=false;stopSpeech();if(recording&&recorder?.state==='recording')recorder.stop();else $('play').textContent='▶ Play';last=0;return;}raf=requestAnimationFrame(t=>tick(t,recording));}
function frame(now){tick(now,false);}
function play(){if(playing){playing=false;cancelAnimationFrame(raf);last=0;stopSpeech();$('play').textContent='▶ Play';return;}if(elapsed>=lesson.duration)elapsed=0;playing=true;last=0;lastSpokenScene=-1;speechDone=true;$('play').textContent='Ⅱ Pause';raf=requestAnimationFrame(frame);}
function load(data){lesson=normalize(data);elapsed=0;playing=false;cancelAnimationFrame(raf);stopSpeech();$('play').textContent='▶ Play';$('title').textContent=lesson.title||'Untitled lesson';$('objective').textContent=lesson.objective||'Follow the lesson, one chalk mark at a time.';$('scenes').innerHTML='';lesson.scenes.forEach((s,i)=>{const li=document.createElement('li'),b=document.createElement('button'),n=document.createElement('b'),span=document.createElement('span');n.textContent=String(i+1).padStart(2,'0');span.textContent=s.title||'Scene '+(i+1);b.append(n,span);b.addEventListener('click',()=>{elapsed=s.start;stopSpeech();ui();});li.append(b);$('scenes').append(li);});$('seek').max=lesson.duration;$('clock').textContent='0:00 / '+time(lesson.duration);$('status').textContent='Loaded: '+lesson.title;ui();}
$('play').addEventListener('click',play);$('speak').addEventListener('click',()=>{if(!speechSupported){$('status').textContent='Speech is not supported in this browser. Try the latest Chrome or Edge.';return;}speechOn=!speechOn;$('speak').setAttribute('aria-pressed',String(speechOn));$('speak').textContent=speechOn?'🔊 Speak: On':'🔊 Speak: Off';if(!speechOn)stopSpeech();else if(playing){lastSpokenScene=-1;draw(elapsed);$('status').textContent='Narration enabled.';}else{$('status').textContent='Narration enabled — press Play to hear the lesson.';}});$('restart').addEventListener('click',()=>{elapsed=0;playing=false;cancelAnimationFrame(raf);$('play').textContent='▶ Play';ui();});$('seek').addEventListener('input',e=>{if(playing)stopSpeech();elapsed=+e.target.value;ui();});$('fullscreen').addEventListener('click',()=>document.querySelector('.frame').requestFullscreen?.());$('file').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{load(JSON.parse(await f.text()));}catch(err){$('status').textContent='Could not load lesson: '+err.message;}e.target.value='';});
$('record').addEventListener('click',async()=>{
if(recorder?.state==='recording'){recorder.stop();return;}
if(!canvas.captureStream||!window.MediaRecorder){$('status').textContent='This browser does not support WebM recording.';return;}
let tabCapture=null,stream=null;
try{
  if(speechOn){
    if(!navigator.mediaDevices?.getDisplayMedia)throw Error('This browser cannot capture tab audio. Try desktop Chrome or Edge.');
    $('status').textContent='Choose this browser tab and enable “Share tab audio” to include the narration.';
    tabCapture=await navigator.mediaDevices.getDisplayMedia({video:true,audio:true});
    if(!tabCapture.getAudioTracks().length){tabCapture.getTracks().forEach(t=>t.stop());throw Error('No tab audio was shared. Select this tab and enable “Share tab audio”, then try again.');}
  }
  elapsed=0;stopSpeech();ui();stream=canvas.captureStream(30);
  if(tabCapture)tabCapture.getAudioTracks().forEach(t=>stream.addTrack(t));
  chunks=[];
  const mp4Types=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4'];
  const webmTypes=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
  const mime=[...mp4Types,...webmTypes].find(type=>MediaRecorder.isTypeSupported(type));
  if(!mime)throw Error('This browser cannot record MP4 or WebM with MediaRecorder. Try an updated Chrome, Edge, or Safari.');
  const outputFormat=mime.startsWith('video/mp4')?'MP4':'WebM';
  recorder=new MediaRecorder(stream,{mimeType:mime});
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  recorder.onstop=()=>{
    playing=false;stopSpeech();cancelAnimationFrame(raf);
    $('record').textContent='● Record Video';$('record').classList.remove('active');
    const actualType=recorder.mimeType||mime,blob=new Blob(chunks,{type:actualType}),url=URL.createObjectURL(blob),a=document.createElement('a');
    const extension=actualType.startsWith('video/mp4')?'mp4':'webm';
    a.href=url;a.download=(lesson.title||'chalkteach-lesson').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.'+extension;a.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    stream?.getTracks().forEach(t=>t.stop());tabCapture?.getTracks().forEach(t=>t.stop());
    $('status').textContent='Saved '+extension.toUpperCase()+(speechOn?' with captured tab audio. Play the file to verify sound.':'.');
  };
  recorder.onerror=e=>{$('status').textContent='Recording error: '+(e.error?.message||'unknown error');};
  recorder.start();$('record').textContent='■ Stop & save';$('record').classList.add('active');
  $('status').textContent='Recording '+outputFormat+(speechOn?' with tab audio. Keep this tab open and do not stop sharing.':' without narration.');
  playing=true;last=0;lastSpokenScene=-1;
  function recordFrame(now){if(!playing||recorder.state!=='recording')return;tick(now,true);}
  raf=requestAnimationFrame(recordFrame);
}catch(e){
  tabCapture?.getTracks().forEach(t=>t.stop());stream?.getTracks().forEach(t=>t.stop());
  $('status').textContent='Could not start recording: '+e.message;
}
});
load(demo);
})();