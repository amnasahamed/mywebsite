import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
export const MODES = [
  {name:'Education', label:'01 / LEARNING', subtitle:'Making learning work better.', products:'Claps Learn · TeachUp · ClapsBoard', category:'Education', color:[135,155,255]},
  {name:'Digital experiences', label:'02 / EXPERIENCES', subtitle:'Designing moments that matter.', products:'InviteStory · CloseList', category:'Digital experiences', color:[255,133,184]},
  {name:'Business systems', label:'03 / SYSTEMS', subtitle:'Making the complex simpler.', products:'Base of Stars · NeatCV Studio', category:'Business tools', color:[106,230,190]},
] as const;
type Mode = 0|1|2;
type Point = {x:number,y:number,z:number};
const count=1150;
const TAU=Math.PI*2;
const points:Point[][]=[[],[],[]];
for(let i=0;i<count;i++){
  // Golden-angle sphere, an intertwined pair of helices, and a structured field.
  const v=(i+.5)/count, y=1-2*v, radius=Math.sqrt(1-y*y), a=i*Math.PI*(3-Math.sqrt(5));
  points[0].push({x:Math.cos(a)*radius,y,z:Math.sin(a)*radius});
  const k= i%2 ? 1 : -1, h=v*2-1, angle=h*TAU*.95+(k===1?0:Math.PI), ring=(i%5)*.022;
  points[1].push({x:Math.cos(angle)*(.62+ring),y:h,z:Math.sin(angle)*(.62+ring)});
  const n=11, side=i%6,q=Math.floor(i/6), xx=(q%n)/(n-1)*2-1, yy=(Math.floor(q/n)%n)/(n-1)*2-1;
  const cube=side===0?{x:1,y:xx,z:yy}:side===1?{x:-1,y:xx,z:yy}:side===2?{x:xx,y:1,z:yy}:side===3?{x:xx,y:-1,z:yy}:side===4?{x:xx,y:yy,z:1}:{x:xx,y:yy,z:-1};
  points[2].push({x:cube.x*.65,y:cube.y*.65,z:cube.z*.65});
}
function OrbitCanvas({mode,running}:{mode:Mode,running:boolean}){
 const ref=useRef<HTMLCanvasElement>(null), target=useRef<Mode>(mode), play=useRef(running), redraw=useRef<(()=>void)|null>(null);
 useEffect(()=>{target.current=mode;redraw.current?.()},[mode]);
 useEffect(()=>{play.current=running;redraw.current?.()},[running]);
 useEffect(()=>{
  const c=ref.current,ctx=c?.getContext('2d',{alpha:true});if(!c||!ctx)return;
  let raf=0,visible=true,w=0,h=0,dpr=1,last=0,elapsed=0,angleX=.18,angleY=.58,px=0,py=0;
  let blend=[1,0,0], color=[...MODES[0].color] as number[];
  let drawCount=0;
  const resize=()=>{const bounds=c.getBoundingClientRect();w=bounds.width;h=bounds.height;dpr=Math.min(devicePixelRatio||1,1.6);c.width=Math.max(1,Math.floor(w*dpr));c.height=Math.max(1,Math.floor(h*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);paint(0)};
  const rotate=(p:Point):Point=>{
   const co=Math.cos(angleY),si=Math.sin(angleY),cx=Math.cos(angleX),sx=Math.sin(angleX);
   const x=p.x*co+p.z*si,z=-p.x*si+p.z*co;
   return{x,y:p.y*cx-z*sx,z:p.y*sx+z*cx};
  };
  const project=(p:Point)=>{const r=rotate(p),scale=Math.min(w,h)*.36/(1-r.z*.2);return{x:w*.5+r.x*scale,y:h*.5+r.y*scale,z:r.z}};
  function paint(t:number){
   if(!w||!h)return;
   const active=play.current;
   const dt=t&&last?Math.min((t-last)/1000,.05):0;last=t||last;
   const s=active?Math.min(1,dt*4.4):1;
   if(active){elapsed+=dt;angleY+=dt*.26;angleX+=(.20+py*.35-angleX)*dt*3;angleY+=px*dt*.2}
   for(let j=0;j<3;j++){blend[j]+=((j===target.current?1:0)-blend[j])*s;color[j]+=(MODES[target.current].color[j]-color[j])*s}
   ctx.clearRect(0,0,w,h);
   const cx=w/2,cy=h/2,r=Math.min(w,h)*.43;
   const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,r*1.5);
   glow.addColorStop(0,'rgba('+color.map(Math.round).join(',')+',0.09)');glow.addColorStop(1,'rgba(0,0,0,0)');
   ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
   ctx.strokeStyle='rgba(160,180,255,.17)';ctx.lineWidth=.65;
   for(let ring=0;ring<3;ring++){
    ctx.beginPath();
    for(let j=0;j<=96;j++){const a=j/96*TAU, rr=1.13+ring*.11, p=project({x:Math.cos(a)*rr,y:Math.sin(a)*Math.sin(.42+ring*.34)*rr,z:Math.sin(a)*Math.cos(.42+ring*.34)*rr});if(j)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y)}
    ctx.stroke();
   }
   const rgb=color.map(Math.round).join(',');
   // Depth buckets preserve the sense of a real rotating volume without many draw calls.
   const buckets:Array<Array<{x:number,y:number,r:number}>>=Array.from({length:9},()=>[]);
   for(let i=0;i<count;i++){
    const p={x:0,y:0,z:0};
    for(let j=0;j<3;j++){p.x+=points[j][i].x*blend[j];p.y+=points[j][i].y*blend[j];p.z+=points[j][i].z*blend[j]}
    if(active){const wave=.025*Math.sin(i*.47+elapsed*2);p.x*=1+wave;p.y*=1+wave;p.z*=1+wave}
    const pr=project(p),b=Math.max(0,Math.min(8,Math.floor((pr.z+1)*4.5)));
    buckets[b].push({x:pr.x,y:pr.y,r:(.75+b*.12)*(w<400?.85:1)})
   }
   buckets.forEach((bucket,j)=>{ctx.beginPath();for(const p of bucket){ctx.moveTo(p.x+p.r,p.y);ctx.arc(p.x,p.y,p.r,0,TAU)}ctx.fillStyle='rgba('+rgb+','+(.15+j*.095)+')';ctx.fill()});
   for(let i=0;i<3;i++){const a=elapsed*.36+i*TAU/3;const p=project({x:Math.cos(a)*1.16,y:Math.sin(a)*.65,z:Math.sin(a)*.84});ctx.fillStyle='rgba('+rgb+',.85)';ctx.beginPath();ctx.arc(p.x,p.y,3,0,TAU);ctx.fill()}
   drawCount++;c.dataset.frames=String(drawCount);
  }
  const frame=(t:number)=>{if(!visible||document.hidden||!play.current){raf=0;return}if(w>=480||!last||t-last>=32)paint(t);raf=requestAnimationFrame(frame)};
  const sync=()=>{if(raf)cancelAnimationFrame(raf);raf=0;last=0;if(!visible||document.hidden)return;if(play.current){paint(performance.now());raf=requestAnimationFrame(frame)}else{paint(0)}};
  redraw.current=sync;
  const ro=new ResizeObserver(resize);ro.observe(c);resize();
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:0});io.observe(c);
  const pointer=(e:PointerEvent)=>{const b=c.getBoundingClientRect();px=(e.clientX-b.left)/b.width*2-1;py=(e.clientY-b.top)/b.height*2-1};
  const leave=()=>{px=0;py=0};
  c.addEventListener('pointermove',pointer,{passive:true});c.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',sync);sync();
  return()=>{if(raf)cancelAnimationFrame(raf);ro.disconnect();io.disconnect();redraw.current=null;c.removeEventListener('pointermove',pointer);c.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',sync);};
 },[]);
 return <canvas ref={ref} className="fm-canvas" aria-hidden="true"/>;
}
export default function OrbitStage({onExplore}:{onExplore:(category:string)=>void}){
 const [mode,setMode]=useState<Mode>(0);
 const [running,setRunning]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{const mq=window.matchMedia('(prefers-reduced-motion: reduce)');const change=()=>{if(mq.matches)setRunning(false)};mq.addEventListener('change',change);return()=>mq.removeEventListener('change',change)},[]);
 const m=MODES[mode];
 return <div className="fm-stage" style={{'--orb':m.color.join(',')} as React.CSSProperties}>
   <div className="fm-stage-grid" aria-hidden="true"/>
   <div className="fm-stage-head"><div><span className="fm-signal"/> WORLD OF WORK <span className="fm-ghost">/ INTERACTIVE</span></div><button type="button" className="fm-pause" aria-label={running?'Pause motion':'Play motion'} aria-pressed={!running} onClick={()=>setRunning(!running)}>{running?<Pause size={15}/>:<Play size={15}/>}</button></div>
   <div className="fm-canvas-box"><div className="fm-axis-x"/><div className="fm-axis-y"/><OrbitCanvas mode={mode} running={running}/><span className="fm-axis-label top">Y</span><span className="fm-axis-label right">X</span><div className="fm-orbit-note">{m.label}</div></div>
   <div className="fm-stage-info" aria-live="polite"><span>{m.label}</span><strong>{m.subtitle}</strong><p>{m.products}</p></div>
   <div className="fm-mode-row" aria-label="Explore work areas">{MODES.map((x,i)=><button key={x.name} type="button" aria-pressed={i===mode} onClick={()=>setMode(i as Mode)}><span>{String(i+1).padStart(2,'0')}</span>{x.name}</button>)}</div>
   <button type="button" className="fm-stage-link" onClick={()=>onExplore(m.category)}>Explore this area <ArrowUpRight size={16}/></button>
 </div>
}
