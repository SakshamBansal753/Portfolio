import { useState, useRef, useEffect, useCallback } from "react";
import PixelSphere from "./PixelSphere";

const PROJECTS = [
  { title: "Poem Writing",   tag: "Literature",   color: "#7C3AED", accent: "#A78BFA", icon: "⬡", desc: "I used to write english and hindi poems published at school calender of year", tech: ["Hindi","English"],       year: "2019-Now" },
  { title: "Listening Songs", tag: "Music",  color: "#0891B2", accent: "#67E8F9", icon: "◈", desc: "Listening Hindi and English songs especially mind relaxing songs",           tech: ['Arijit Singh',"Shreya Ghoshal","A.R. Rehman"],       year: "" },
  { title: "Taekwondo",  tag: "Sports",   color: "#059669", accent: "#6EE7B7", icon: "◎", desc: "A martial art and combat sport used for self-defense and physical fitness.",             tech: ["Kicks","Punches"],   year: "2019-22" },
  { title: "Coding",    tag: "Tech",   color: "#D97706", accent: "#FCD34D", icon: "◇", desc: "Creating web applications and solving coding challenges.",                             tech: ['Python',"React"],        year: "2024-Now" },
  { title: "Space",     tag: "Science",  color: "#DC2626", accent: "#FCA5A5", icon: "⬟", desc: "Learn and research about modern space and galaxies.",                      tech: ["Astronomy","Physics"],         year: "2015-Now" },
  { title: "Drawing",    tag: "Art",  color: "#6D28D9", accent: "#C4B5FD", icon: "▲", desc: "Love to draw simple arts and landscapes.",                             tech: ["Canvas","Art"],     year: "" },
];

const N = PROJECTS.length;
const STEP = (2 * Math.PI) / N;

export default function RoundTableCarousel() {
  const [angle, setAngle] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [viewportW, setViewportW] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  const angleRef = useRef(0);
  const rafRef = useRef(null);
  const drag = useRef({ startX: 0, startY: 0, lastX: 0, lastTime: 0, vel: 0, axis: null });

  useEffect(() => {
    const onResize = () => setViewportW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = viewportW < 640;
  const isTablet = viewportW >= 640 && viewportW < 1024;
  const radius = isMobile
    ? Math.max(125, Math.min(180, viewportW * 0.4))
    : isTablet
      ? Math.max(210, Math.min(280, viewportW * 0.34))
      : 340;
  const cardW = isMobile ? Math.max(168, Math.min(198, viewportW * 0.5)) : isTablet ? 205 : 220;
  const cardH = isMobile ? Math.max(248, Math.round(cardW * 1.32)) : isTablet ? 268 : 280;
  const sphereSize = isMobile
    ? Math.max(230, Math.min(310, viewportW * 0.72))
    : isTablet
      ? Math.max(360, Math.min(440, viewportW * 0.56))
      : 540;
  const stageW = isMobile
    ? Math.min(viewportW - 16, 440)
    : Math.min(760, viewportW - 140);
  const stageH = isMobile ? Math.max(310, cardH + 60) : 430;

  const animateTo = useCallback((target, dur=650) => {
    const start = angleRef.current, diff = target-start, t0 = performance.now();
    if(rafRef.current) cancelAnimationFrame(rafRef.current);
    const tick = (now) => {
      const p = Math.min((now-t0)/dur, 1);
      angleRef.current = start + diff*(1-Math.pow(1-p,4));
      setAngle(angleRef.current);
      if(p<1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const goTo = useCallback((i) => {
    const norm = ((angleRef.current%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
    let diff = ((N-i)%N)*STEP - norm;
    if(diff>Math.PI) diff-=2*Math.PI;
    if(diff<-Math.PI) diff+=2*Math.PI;
    setActiveIdx(i);
    animateTo(angleRef.current+diff, 650);
  }, [animateTo]);

  const shift = useCallback((dir) => {
    const norm = ((angleRef.current%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
    const cur = Math.round(norm/STEP)%N;
    const next = (cur+dir+N)%N;
    let diff = next*STEP - norm;
    if(diff>Math.PI) diff-=2*Math.PI;
    if(diff<-Math.PI) diff+=2*Math.PI;
    setActiveIdx((N-next)%N);
    animateTo(angleRef.current+diff, 600);
  }, [animateTo]);

  useEffect(() => {
    const kd = (e) => { if(e.key==="ArrowLeft") shift(-1); if(e.key==="ArrowRight") shift(1); };
    window.addEventListener("keydown", kd);
    return () => { window.removeEventListener("keydown", kd); if(rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [shift]);

  const onDown = (cx, cy = 0) => {
    if(rafRef.current) cancelAnimationFrame(rafRef.current);
    drag.current = { startX: cx, startY: cy, lastX: cx, lastTime: performance.now(), vel: 0, axis: null };
    setIsDragging(false);
  };
  const onMove = (cx) => {
    const {lastX,lastTime,startX} = drag.current;
    const dx=cx-lastX, dt=performance.now()-lastTime;
    drag.current.vel = dt>0 ? dx/dt : 0;
    drag.current.lastX = cx; drag.current.lastTime = performance.now();
    if(Math.abs(cx-startX)>5) setIsDragging(true);
    angleRef.current += (dx/radius)*0.9;
    setAngle(angleRef.current);
  };
  const onUp = () => {
    const proj = angleRef.current + drag.current.vel*0.7*8;
    const norm = ((proj%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
    const idx = Math.round(norm/STEP)%N;
    const fullRots = Math.round(angleRef.current/(2*Math.PI));
    setActiveIdx((N-idx)%N);
    animateTo(fullRots*2*Math.PI + idx*STEP, 700);
    setTimeout(()=>setIsDragging(false), 60);
  };

  const getT = (i) => {
    const a = -i*STEP+angle, x=Math.sin(a)*radius, z=Math.cos(a)*radius;
    const norm=(z+radius)/(2*radius);
    return { x, z, rotY:-a*(180/Math.PI), scale:0.46+0.54*norm, opacity:0.25+0.75*norm, front:z>radius*0.55 };
  };

  const sorted = PROJECTS.map((_,i)=>({i,...getT(i)})).sort((a,b)=>a.z-b.z);
  const norm2 = ((angle%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
  const frontIdx = (N-Math.round(norm2/STEP)%N)%N;
  const frontColor = PROJECTS[frontIdx].accent;

  const arrowStyle = { width:44, height:44, borderRadius:"50%", background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.1)", color:"rgba(255,255,255,.6)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0, zIndex:20, transition:"all .25s" };

  return (
    <div
      className="min-h-[540px] sm:min-h-[75vh] lg:min-h-screen w-full"
      style={{ background:"#000", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", overflow:"hidden", userSelect:"none", position:"relative", fontFamily:"'Space Grotesk',monospace" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=DM+Mono:wght@400;500&display=swap');
        @keyframes galaxySpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes glowP{0%,100%{opacity:.5}50%{opacity:1}}
      `}</style>

      <div style={{ position:"absolute", width:"min(500px, 85vw)", height:"min(500px, 85vw)", borderRadius:"50%", filter:"blur(130px)", top:"50%", left:"50%", transform:"translate(-50%,-50%)", pointerEvents:"none", opacity:0.1, transition:"background 1.2s, opacity 0.8s", zIndex:1 }} />

      <div style={{ position:"relative", zIndex:2, display:"flex", flexDirection:"column", alignItems:"center", width:"100%" }}>

        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", width:"100%" }}>
          {!isMobile && (
            <button style={arrowStyle} onClick={()=>shift(-1)} onMouseOver={e=>Object.assign(e.currentTarget.style,{background:"rgba(255,255,255,.1)",borderColor:"rgba(255,255,255,.25)",color:"#fff"})} onMouseOut={e=>Object.assign(e.currentTarget.style,{background:"rgba(255,255,255,.04)",borderColor:"rgba(255,255,255,.1)",color:"rgba(255,255,255,.6)"})} aria-label="Previous">&#8592;</button>
          )}

          <div
            style={{ width:stageW, height:stageH, position:"relative", perspective:isMobile?820:1100, cursor:isDragging?"grabbing":"grab", flexShrink:0, touchAction:"pan-y" }}
            onMouseDown={e=>{ onDown(e.clientX, e.clientY); const mm=ev=>onMove(ev.clientX); const mu=()=>{window.removeEventListener("mousemove",mm);window.removeEventListener("mouseup",mu);onUp();}; window.addEventListener("mousemove",mm); window.addEventListener("mouseup",mu); }}
            onTouchStart={e=>{
              const touch = e.touches[0];
              if (!touch) return;
              onDown(touch.clientX, touch.clientY);
              const tm = ev => {
                const t = ev.touches[0];
                if (!t) return;
                if (drag.current.axis === null) {
                  const dx = Math.abs(t.clientX - drag.current.startX);
                  const dy = Math.abs(t.clientY - drag.current.startY);
                  if (dx < 5 && dy < 5) return;
                  drag.current.axis = dx >= dy ? "x" : "y";
                }
                if (drag.current.axis === "y") return;
                ev.preventDefault();
                onMove(t.clientX);
              };
              const tu = () => {
                window.removeEventListener("touchmove", tm);
                window.removeEventListener("touchend", tu);
                window.removeEventListener("touchcancel", tu);
                if (drag.current.axis === "x") onUp();
                drag.current.axis = null;
              };
              window.addEventListener("touchmove", tm, { passive: false });
              window.addEventListener("touchend", tu);
              window.addEventListener("touchcancel", tu);
            }}
          >
            <div style={{ width:"100%", height:"100%", position:"relative", transformStyle:"preserve-3d" }}>
              {/* Galaxy */}
              <div style={{ position:"absolute", width:sphereSize, height:sphereSize, left:"50%", top:"50%", transform:"translate(-50%,-50%)", borderRadius:"50%", overflow:"hidden", zIndex:Math.floor(N/2), pointerEvents:"none", border:"1px solid rgba(255,255,255,.08)", boxShadow:"0 0 40px rgba(100,80,255,.15)" }}>
                <div style={{ position:"absolute", inset:-20, borderRadius:"50%", background:"radial-gradient(ellipse,rgba(80,60,200,.18) 0%,transparent 70%)", animation:"glowP 4s ease-in-out infinite" }} />
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PixelSphere width={520} height={520} />
                </div>
              </div>

              {sorted.map(({i,x,z,rotY,scale,opacity,front})=>{
                const p=PROJECTS[i];
                return (
                  <div key={i} onClick={()=>!isDragging&&goTo(i)} style={{ position:"absolute", width:cardW, height:cardH, left:`calc(50% - ${cardW/2}px)`, top:`calc(50% - ${cardH/2}px)`, borderRadius:18, padding:isMobile?"14px 13px":"20px 18px 18px", display:"flex", flexDirection:"column", gap:isMobile?6:9, willChange:"transform,opacity", transform:`translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`, opacity, zIndex:Math.round((z+radius)*10), cursor:front?"default":"pointer", background:`linear-gradient(145deg,${p.color}1E 0%,#060608 70%)`, border:`1px solid ${front?p.accent+"35":"rgba(255,255,255,0.04)"}`, boxShadow:front?"0 0 60px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.1)":"none", transition:"box-shadow 0.4s" }}>
                    <span style={{ fontFamily:"'DM Mono',monospace", fontSize:8.5, letterSpacing:"0.1em", position:"absolute", top:isMobile?14:16, right:isMobile?12:14, color:p.accent+"70" }}>{p.year}</span>
                    <span style={{ fontFamily:"'DM Mono',monospace", fontSize:8.5, fontWeight:500, letterSpacing:"0.15em", textTransform:"uppercase", padding:"3px 8px", borderRadius:999, width:"fit-content", background:p.color+"25", color:p.accent, border:`1px solid ${p.color}40` }}>{p.tag}</span>
                    <span style={{ fontSize:isMobile?22:26, color:p.accent }}>{p.icon}</span>
                    <h2 style={{ fontSize:isMobile?16:18, fontWeight:700, letterSpacing:"-0.03em", color:"rgba(255,255,255,.92)", lineHeight:1.15 }}>{p.title}</h2>
                    <p style={{ fontSize:isMobile?10.5:11, lineHeight:1.5, flex:1, color:"rgba(255,255,255,.45)" }}>{p.desc}</p>
                    <div style={{ display:"flex", flexWrap:"wrap", gap:4, marginTop:"auto" }}>
                      {p.tech.map(t=><span key={t} style={{ fontFamily:"'DM Mono',monospace", fontSize:8.5, padding:"2px 6px", borderRadius:5, border:`1px solid ${p.color}40`, color:p.accent+"CC", background:p.color+"18" }}>{t}</span>)}
                    </div>
                  </div>
                );
              })}

              <div style={{ position:"absolute", bottom:-20, left:"50%", transform:"translateX(-50%)", width:"min(800px, 95vw)", height:50, background:"radial-gradient(ellipse at center,rgba(255,255,255,.03) 0%,transparent 70%)", borderTop:"1px solid rgba(255,255,255,.04)", borderRadius:"50%", pointerEvents:"none" }} />
            </div>
          </div>

          {!isMobile && (
            <button style={arrowStyle} onClick={()=>shift(1)} onMouseOver={e=>Object.assign(e.currentTarget.style,{background:"rgba(255,255,255,.1)",borderColor:"rgba(255,255,255,.25)",color:"#fff"})} onMouseOut={e=>Object.assign(e.currentTarget.style,{background:"rgba(255,255,255,.04)",borderColor:"rgba(255,255,255,.1)",color:"rgba(255,255,255,.6)"})} aria-label="Next">&#8594;</button>
          )}
        </div>

        <div style={{ display:"flex", gap:isMobile?16:6, marginTop:isMobile?18:22, alignItems:"center" }}>
          {isMobile && (
            <button style={arrowStyle} onClick={()=>shift(-1)} aria-label="Previous">&#8592;</button>
          )}
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            {PROJECTS.map((_,i)=>(
              <button key={i} onClick={()=>goTo(i)} aria-label={`Hobby ${i+1}`} style={{ width:activeIdx===i?20:6, height:6, borderRadius:activeIdx===i?3:"50%", background:activeIdx===i?frontColor:"rgba(255,255,255,.16)", border:"none", padding:0, cursor:"pointer", transition:"all .3s" }} />
            ))}
          </div>
          {isMobile && (
            <button style={arrowStyle} onClick={()=>shift(1)} aria-label="Next">&#8594;</button>
          )}
        </div>

        <p style={{ fontFamily:"'DM Mono',monospace", fontSize:9.5, letterSpacing:"0.12em", color:"rgba(255,255,255,.25)", textTransform:"uppercase", marginTop:14, display:"flex", alignItems:"center", gap:8, textAlign:"center" }}>
          <span style={{ display:"block", width:20, height:1, background:"rgba(255,255,255,.08)" }} />
          {isMobile ? "swipe or tap arrows" : "drag or use arrows to rotate"}
          <span style={{ display:"block", width:20, height:1, background:"rgba(255,255,255,.08)" }} />
        </p>
      </div>
    </div>
  );
}