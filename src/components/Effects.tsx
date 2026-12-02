'use client';
import {useEffect,useRef,useState} from 'react';
import {motion,useInView,useReducedMotion} from 'motion/react';
export function HeroLight(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const light=ref.current, area=light?.parentElement;
  if(!light||!area)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarse=window.matchMedia('(pointer: coarse)');
  if(reduced.matches||coarse.matches)return;
  let targetX=area.clientWidth*.68,targetY=area.clientHeight*.43;
  let x=targetX,y=targetY,frame=0;
  const tick=()=>{
   x+=(targetX-x)*.105;y+=(targetY-y)*.105;
   light.style.setProperty('--glow-x',`${x}px`);
   light.style.setProperty('--glow-y',`${y}px`);
   if(Math.abs(targetX-x)>.2||Math.abs(targetY-y)>.2)frame=requestAnimationFrame(tick);
   else frame=0;
  };
  const move=(event:PointerEvent)=>{
   const bounds=area.getBoundingClientRect();
   targetX=event.clientX-bounds.left;targetY=event.clientY-bounds.top;
   light.dataset.active='true';
   if(!frame)frame=requestAnimationFrame(tick);
  };
  const leave=()=>{light.dataset.active='false'};
  area.addEventListener('pointerenter',move);
  area.addEventListener('pointermove',move);
  area.addEventListener('pointerleave',leave);
  return()=>{area.removeEventListener('pointerenter',move);area.removeEventListener('pointermove',move);area.removeEventListener('pointerleave',leave);cancelAnimationFrame(frame)};
 },[]);
 return <div ref={ref} className="hero-light" data-active="false" aria-hidden="true"/>
}
type RevealKind='rise'|'soft'|'image'|'line'|'mask'|'focus';
export function Reveal({children,className='',kind='rise',delay=0}:{children:React.ReactNode;className?:string;kind?:RevealKind;delay?:number}){
 const reduce=useReducedMotion();
 const ref=useRef<HTMLDivElement>(null);
 const visible=useInView(ref,{once:true,amount:.08,margin:'0px 0px -36px 0px'});
 const [ready,setReady]=useState(false);
 const [focused,setFocused]=useState(false);
 useEffect(()=>setReady(true),[]);
 const show=!ready||reduce||visible||focused;
 const transition={duration:focused?0:kind==='image'?.85:.65,delay:focused?0:Math.min(delay,.28),ease:[.22,1,.36,1] as const};
 if(kind==='mask')return <div ref={ref} onFocusCapture={()=>setFocused(true)} className={`${className} motion-mask`}><motion.div initial={false} animate={show?{opacity:1,y:0}:{opacity:0,y:26}} transition={transition}>{children}</motion.div></div>;
 const hidden={rise:{opacity:0,y:24},soft:{opacity:0,y:12},image:{opacity:0,scale:1.035},line:{opacity:0,x:12},focus:{opacity:0,y:10,filter:'blur(5px)'}}[kind];
 const shown={opacity:1,y:0,x:0,scale:1,...(kind==='focus'?{filter:'blur(0px)'}:{})};
 return <motion.div ref={ref} onFocusCapture={()=>setFocused(true)} className={`${className} motion-${kind}`} initial={false} animate={show?shown:hidden} transition={transition}>{children}</motion.div>
}
