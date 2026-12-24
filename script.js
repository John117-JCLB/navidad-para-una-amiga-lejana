const audio=document.getElementById('music');const intro=document.getElementById('intro');const experience=document.getElementById('experience');const canvas=document.getElementById('sky');const ctx=canvas.getContext('2d');let w,h,dpr,stars=[],flakes=[],started=false,starX=.5,starY=.5,starAlpha=0,snowOn=false,snowOpacity=0;const $=id=>document.getElementById(id);
function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);stars=Array.from({length:125},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.4+.25,a:Math.random()*.55+.12,p:Math.random()*6}));flakes=Array.from({length:125},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.5,v:Math.random()*.8+.4,dx:(Math.random()-.5)*.45,a:Math.random()*.55+.2}));}
function draw(){ctx.clearRect(0,0,w,h);let t=performance.now()/1000;stars.forEach(s=>{ctx.fillStyle=`rgba(255,245,220,${s.a*(.55+.45*Math.sin(t+s.p))})`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()});if(started&&starAlpha>.01){let x=starX*w,y=starY*h;let g=ctx.createRadialGradient(x,y,0,x,y,65);g.addColorStop(0,`rgba(255,244,210,${starAlpha})`);g.addColorStop(.12,`rgba(255,229,170,${starAlpha*.55})`);g.addColorStop(1,'rgba(255,225,170,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,65,0,Math.PI*2);ctx.fill();ctx.fillStyle=`rgba(255,250,230,${starAlpha})`;ctx.beginPath();ctx.arc(x,y,2.5,0,Math.PI*2);ctx.fill();ctx.strokeStyle=`rgba(255,246,220,${starAlpha*.75})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-10,y);ctx.lineTo(x+10,y);ctx.moveTo(x,y-10);ctx.lineTo(x,y+10);ctx.stroke();$('preview').style.setProperty('--sx',(starX*100)+'%');$('preview').style.setProperty('--sy',(starY*100)+'%');}
if(snowOn && snowOpacity>0){flakes.forEach(f=>{f.y+=f.v;f.x+=f.dx+Math.sin(t+f.y*.01)*.18;if(f.y>h+4){f.y=-5;f.x=Math.random()*w}if(f.x>w+4)f.x=-4;if(f.x< -4)f.x=w+4;ctx.fillStyle=`rgba(255,255,255,${f.a*snowOpacity})`;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill()})}requestAnimationFrame(draw)}
let currentScene='';
function scene(key){if(currentScene===key)return;currentScene=key;
  ['bgTree','bgForest','bgStarfield'].forEach(id=>$(id).classList.toggle('show', key==='tree'||key==='apology'?id==='bgTree':key==='forest'?id==='bgForest':key==='wish'?id==='bgStarfield':false));
  ['apology','thanks','wish'].forEach(id=>$(id).classList.toggle('show',key===id || (id==='thanks' && key==='forest')));
  $('preview').style.opacity=key==='preview'?.95:0;
}
function setTime(t){if(!started)return;
if(t<10){scene('dark');starAlpha=Math.min(1,t/10);starX=.5;starY=.48;snowOn=false;snowOpacity=0;}
else if(t<28){scene('preview');starAlpha=1;let q=(t-10)/18;starX=.5+.39*Math.sin(q*10.5)+.08*Math.sin(q*23);starY=.5+.31*Math.cos(q*8.2)+.06*Math.sin(q*19);starX=Math.max(.06,Math.min(.94,starX));starY=Math.max(.1,Math.min(.9,starY));snowOn=false;snowOpacity=0;}
else if(t<45){scene('dark');starAlpha=t<33?Math.max(0,1-(t-28)/5):0;snowOn=false;snowOpacity=0;}
else if(t<54){scene('tree');starAlpha=0;snowOn=true;snowOpacity=Math.min(1,(t-45)/9);}
else if(t<75){scene('apology');snowOn=true;starAlpha=0;snowOpacity=1;}
else if(t<78){scene('dark');starAlpha=0;snowOn=true;snowOpacity=Math.max(0,1-(t-75)/3);}
else if(t<82){scene('dark');starAlpha=0;snowOn=false;snowOpacity=0;}
else if(t<110){scene('forest');snowOn=true;starAlpha=0;snowOpacity=1;}
else if(t<113){scene('dark');starAlpha=0;snowOn=true;snowOpacity=Math.max(0,1-(t-110)/3);}
else if(t<149){scene('wish');snowOn=true;snowOpacity=1;starAlpha=.9;let q=(t-113)/36;starX=.12+.76*(.5+.5*Math.sin(q*9));starY=.2+.58*(.5+.5*Math.sin(q*13+1));}
else{scene('ending');snowOn=false;snowOpacity=0;starAlpha=1;starX=.5;starY=.48;$('lastWords').classList.add('show');$('replayHint').classList.add('show');}
}
function tick(){if(started){setTime(audio.currentTime);if(!audio.ended)requestAnimationFrame(tick)}}
$('start').addEventListener('click',async()=>{if(started)return;started=true;intro.classList.add('out');experience.classList.remove('hidden');try{await audio.play()}catch(e){alert('No se pudo reproducir el audio. Comprueba que el archivo ellie-remembers.mp3 esté en la misma carpeta.')}requestAnimationFrame(tick)});
function returnToBeginning(){audio.pause();audio.currentTime=0;started=false;currentScene='';snowOn=false;snowOpacity=0;starAlpha=0;starX=.5;starY=.48;$('lastWords').classList.remove('show');$('replayHint').classList.remove('show');['apology','thanks','wish'].forEach(id=>$(id).classList.remove('show'));['bgTree','bgForest','bgStarfield'].forEach(id=>$(id).classList.remove('show'));$('preview').style.opacity=0;experience.classList.add('hidden');intro.classList.remove('out');}
$('replayHint').addEventListener('click',returnToBeginning);$('lastWords').addEventListener('click',returnToBeginning);
window.addEventListener('resize',resize);window.addEventListener('orientationchange',resize);resize();draw();