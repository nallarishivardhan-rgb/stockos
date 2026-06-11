import { useState, useEffect, useRef, useCallback } from "react";

// ── CSS-in-JS via a style tag ──────────────────────────────────────────────
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#07111f;--bg1:#0b1a2e;--bg2:#0f2040;--bg3:#162840;
  --surface:rgba(15,32,64,0.6);--surface2:rgba(11,26,46,0.8);
  --cyan:#00c8f0;--cyan-soft:rgba(0,200,240,0.1);--cyan-mid:rgba(0,200,240,0.2);
  --cyan-border:rgba(0,200,240,0.18);--amber:#f0a500;--amber-soft:rgba(240,165,0,0.12);
  --green:#18d97a;--green-soft:rgba(24,217,122,0.1);--red:#f04060;
  --red-soft:rgba(240,64,96,0.1);--text1:#eef2ff;--text2:#7a9acc;--text3:#3a5070;
  --border1:rgba(255,255,255,0.055);--border2:rgba(0,200,240,0.14);
  --r-sm:6px;--r-md:10px;--r-lg:16px;--r-xl:22px;
}
html{scroll-behavior:smooth}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:var(--bg3);border-radius:3px}
body{font-family:'Inter',sans-serif;background:var(--bg);color:var(--text1);overflow-x:hidden;-webkit-font-smoothing:antialiased}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.2}}
@keyframes orbFloat{0%,100%{transform:translate(-50%,-60%) scale(1)}50%{transform:translate(-50%,-58%) scale(1.08)}}
@keyframes cellPulse{0%,100%{background:var(--red);opacity:.9}50%{opacity:.2}}
.reveal{opacity:0;transform:translateY(24px);transition:opacity 0.7s ease,transform 0.7s ease}
.reveal.on{opacity:1;transform:translateY(0)}
`;

// ── Helpers ──────────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { e.target.classList.add("on"); obs.unobserve(e.target); } },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return ref;
}

const ArrowUp = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M5 8V2M2 5l3-3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ── Nav ───────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <nav style={{
      position:"fixed",top:0,left:0,right:0,zIndex:200,height:64,
      display:"flex",alignItems:"center",
      padding:"0 clamp(20px,5vw,80px)",justifyContent:"space-between",
      background: scrolled ? "rgba(7,17,31,0.97)" : "rgba(7,17,31,0.82)",
      backdropFilter:"blur(20px)",
      borderBottom:"1px solid var(--border1)",transition:"background 0.3s"
    }}>
      <a href="#" style={{display:"flex",alignItems:"center",gap:10,fontFamily:"'Space Grotesk',sans-serif",fontSize:"1.15rem",fontWeight:700,letterSpacing:"-0.02em",color:"var(--text1)",textDecoration:"none"}}>
        <div style={{width:30,height:30,borderRadius:7,background:"var(--cyan)",display:"grid",placeItems:"center",flexShrink:0}}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="5" height="5" rx="1" fill="#07111f"/>
            <rect x="9" y="2" width="5" height="5" rx="1" fill="#07111f"/>
            <rect x="2" y="9" width="5" height="5" rx="1" fill="#07111f"/>
            <rect x="9" y="9" width="5" height="5" rx="1" fill="#07111f" opacity="0.4"/>
          </svg>
        </div>
        StockOS
      </a>
      <div style={{display:"flex",alignItems:"center",gap:6}}>
        {["Features","Platform","Integrations","Pricing"].map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{fontSize:"0.83rem",color:"var(--text2)",textDecoration:"none",padding:"6px 14px",borderRadius:"var(--r-md)",transition:"color 0.2s,background 0.2s",fontWeight:400}}
            onMouseEnter={e=>{e.target.style.color="var(--text1)";e.target.style.background="rgba(255,255,255,0.04)"}}
            onMouseLeave={e=>{e.target.style.color="var(--text2)";e.target.style.background="transparent"}}>{l}</a>
        ))}
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <a href="#" style={{fontSize:"0.83rem",color:"var(--text2)",textDecoration:"none",padding:"7px 16px",border:"1px solid var(--border1)",borderRadius:"var(--r-md)",fontWeight:500,transition:"all 0.2s"}}>Sign in</a>
        <a href="#pricing" style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.83rem",fontWeight:600,color:"var(--bg)",background:"var(--cyan)",textDecoration:"none",padding:"8px 18px",borderRadius:"var(--r-md)",border:"none",cursor:"pointer",transition:"all 0.2s",whiteSpace:"nowrap"}}>Get started →</a>
      </div>
    </nav>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"100px clamp(20px,5vw,80px) 60px",position:"relative",overflow:"hidden",textAlign:"center"}}>
      {/* Background */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(0,200,240,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,240,0.035) 1px,transparent 1px)",backgroundSize:"56px 56px",maskImage:"radial-gradient(ellipse 90% 70% at 50% 30%,black 20%,transparent 80%)"}}/>
        <div style={{position:"absolute",width:700,height:700,top:"50%",left:"50%",transform:"translate(-50%,-60%)",background:"radial-gradient(circle,rgba(0,200,240,0.06) 0%,transparent 65%)",borderRadius:"50%",animation:"orbFloat 8s ease-in-out infinite"}}/>
        <div style={{position:"absolute",width:400,height:400,top:"20%",right:-100,background:"radial-gradient(circle,rgba(0,200,240,0.04) 0%,transparent 65%)",borderRadius:"50%",animation:"orbFloat 10s ease-in-out infinite reverse"}}/>
        <div style={{position:"absolute",width:300,height:300,bottom:"10%",left:-50,background:"radial-gradient(circle,rgba(240,165,0,0.04) 0%,transparent 65%)",borderRadius:"50%",animation:"orbFloat 12s ease-in-out infinite"}}/>
      </div>

      <div style={{display:"inline-flex",alignItems:"center",gap:8,fontFamily:"'JetBrains Mono',monospace",fontSize:"0.68rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:28,padding:"6px 14px",border:"1px solid var(--cyan-border)",borderRadius:40,background:"var(--cyan-soft)"}}>
        <span style={{width:5,height:5,borderRadius:"50%",background:"var(--cyan)",animation:"blink 1.8s infinite",flexShrink:0,display:"inline-block"}}/>
        AI-Powered Warehouse OS
      </div>

      <h1 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(3rem,6.5vw,5.6rem)",fontWeight:700,lineHeight:1.0,letterSpacing:"-0.04em",maxWidth:860,margin:"0 auto 6px"}}>
        Every shelf, every order,<br/>
        <span style={{display:"block",background:"linear-gradient(90deg,var(--cyan) 0%,#80e8ff 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>always in sync</span>
      </h1>

      <p style={{fontSize:"clamp(0.95rem,1.4vw,1.1rem)",color:"var(--text2)",maxWidth:520,margin:"22px auto 40px",lineHeight:1.75,fontWeight:400}}>
        StockOS brings real-time inventory visibility, predictive restocking, and intelligent automation to warehouses that can't afford to miss a beat.
      </p>

      <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap",marginBottom:64}}>
        <a href="#pricing" style={{display:"inline-flex",alignItems:"center",gap:8,fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.9rem",fontWeight:600,color:"var(--bg)",background:"var(--cyan)",padding:"13px 28px",borderRadius:"var(--r-lg)",border:"none",cursor:"pointer",textDecoration:"none",transition:"all 0.25s",letterSpacing:"-0.01em"}}>
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 1v13M1 7.5h13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          Start free trial
        </a>
        <a href="#platform" style={{display:"inline-flex",alignItems:"center",gap:8,fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.9rem",fontWeight:500,color:"var(--text1)",padding:"13px 28px",borderRadius:"var(--r-lg)",border:"1px solid var(--border2)",background:"transparent",cursor:"pointer",textDecoration:"none",transition:"all 0.25s"}}>
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M5.5 3.5L10 7.5L5.5 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
          See the platform
        </a>
      </div>

      <div style={{width:"100%",maxWidth:780,display:"flex",flexDirection:"column",alignItems:"center",gap:20}}>
        <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.64rem",letterSpacing:"0.16em",textTransform:"uppercase",color:"var(--text3)"}}>Trusted by operations teams at</div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"clamp(20px,3vw,48px)",flexWrap:"wrap"}}>
          {["Maersk Logistics","Reliance Retail","IndiaMart","BigBasket","Shadowfax"].map(n => (
            <span key={n} style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.82rem",fontWeight:600,letterSpacing:"-0.01em",color:"var(--text3)",whiteSpace:"nowrap"}}>{n}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Stats Band ─────────────────────────────────────────────────────────────
function StatsBand({ orders }) {
  return (
    <div style={{background:"var(--bg1)",borderTop:"1px solid var(--border1)",borderBottom:"1px solid var(--border1)",padding:"0 clamp(20px,5vw,80px)"}}>
      <div style={{maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)"}}>
        {[
          { dot:"var(--green)", label:"Active SKUs", val:"48,291", delta:"up", note:"3.2% this week" },
          { dot:"var(--green)", label:"Orders today", val: orders.toLocaleString(), delta:"up", note:"12% vs yesterday" },
          { dot:"var(--amber)", label:"Low stock alerts", val:"14", valColor:"var(--amber)", delta:"warn", note:"Action needed" },
          { dot:"var(--green)", label:"Fill rate", val:"98.7%", valColor:"var(--green)", delta:"up", note:"+0.4pp this month" },
        ].map((s,i) => (
          <div key={i} style={{padding:"32px 24px",borderRight: i<3 ? "1px solid var(--border1)" : "none"}}>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.14em",textTransform:"uppercase",color:"var(--text3)",marginBottom:10,display:"flex",alignItems:"center",gap:7}}>
              <span style={{width:6,height:6,borderRadius:"50%",background:s.dot,flexShrink:0,animation:"blink 2s infinite",display:"inline-block"}}/>
              {s.label}
            </div>
            <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"2.2rem",fontWeight:700,lineHeight:1,letterSpacing:"-0.03em",color:s.valColor||"var(--text1)",marginBottom:6}}>{s.val}</div>
            <div style={{fontSize:"0.74rem",fontWeight:500,display:"flex",alignItems:"center",gap:4,color:s.delta==="up"?"var(--green)":s.delta==="warn"?"var(--amber)":"var(--red)"}}>
              {s.delta==="up" && <ArrowUp/>}
              {s.delta==="warn" && <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 2v4M5 8v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>}
              {s.note}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Warehouse Grid ─────────────────────────────────────────────────────────
const COLS=14, ROWS=7, TOTAL=COLS*ROWS;
const TYPES = ['wfull','whigh','wmid','wlow','wempty','walert','wblock'];
function genCells() {
  return Array.from({length:TOTAL},()=>{
    const r=Math.random();
    if(r<0.30)return 'wfull';
    if(r<0.55)return 'whigh';
    if(r<0.70)return 'wmid';
    if(r<0.78)return 'wlow';
    if(r<0.82)return 'walert';
    if(r<0.90)return 'wblock';
    return 'wempty';
  });
}
function cellStyle(t) {
  if(t==='wfull') return {background:"var(--cyan)",opacity:0.85};
  if(t==='whigh') return {background:"var(--cyan)",opacity:0.45};
  if(t==='wmid')  return {background:"var(--amber)",opacity:0.75};
  if(t==='wlow')  return {background:"var(--red)",opacity:0.85};
  if(t==='walert') return {animation:"cellPulse 1.2s infinite"};
  if(t==='wempty') return {background:"rgba(255,255,255,0.05)"};
  return {background:"rgba(255,255,255,0.02)"};
}

function WarehouseSection() {
  const [cells, setCells] = useState(genCells);
  const [mode, setMode] = useState("all");
  const rev = useReveal();
  const rev2 = useReveal();

  useEffect(() => {
    const t = setInterval(() => {
      setCells(prev => {
        const next = [...prev];
        const n = Math.floor(Math.random()*3)+1;
        for(let k=0;k<n;k++){
          const idx = Math.floor(Math.random()*TOTAL);
          next[idx] = TYPES[Math.floor(Math.random()*6)];
        }
        return next;
      });
    }, 2200);
    return () => clearInterval(t);
  }, []);

  const displayCell = (t) => {
    if(mode==="alerts") return (t==="wlow"||t==="walert") ? t : "wblock";
    if(mode==="fast")   return (t==="wfull"||t==="whigh") ? t : "wblock";
    if(mode==="empty")  return t==="wempty" ? t : "wblock";
    return t;
  };

  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)"}} id="features">
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1.8fr",gap:"clamp(32px,5vw,72px)",alignItems:"start"}}>
          <div ref={rev} className="reveal">
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:14,display:"flex",alignItems:"center",gap:8}}>
              <span style={{opacity:0.4}}>//</span> Live floor view
            </div>
            <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2rem,3.8vw,3rem)",fontWeight:700,letterSpacing:"-0.035em",lineHeight:1.08,color:"var(--text1)"}}>
              Your warehouse,<br/><span style={{color:"var(--cyan)"}}>rendered live</span>
            </h2>
            <p style={{fontSize:"0.97rem",color:"var(--text2)",lineHeight:1.8,maxWidth:480,marginTop:14,fontWeight:400}}>Every bay, every zone — updated the instant goods move. Spot critical shortages and overstock at a glance, from any device.</p>
            <div style={{display:"flex",flexDirection:"column",gap:24,marginTop:8}}>
              {[
                {label:"Zone utilization",val:"78%",color:"var(--cyan)",pct:78,barClass:"cyan"},
                {label:"Restock pending",val:"22%",color:"var(--amber)",pct:22,barClass:"amber"},
                {label:"Critical low stock",val:"8%",color:"var(--red)",pct:8,barClass:"red"},
              ].map(m => (
                <div key={m.label} style={{display:"flex",flexDirection:"column",gap:8}}>
                  <div style={{display:"flex",justifyContent:"space-between",fontSize:"0.75rem",color:"var(--text2)"}}>
                    <span>{m.label}</span>
                    <span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.72rem",color:m.color}}>{m.val}</span>
                  </div>
                  <div style={{height:4,background:"rgba(255,255,255,0.07)",borderRadius:2,overflow:"hidden"}}>
                    <div style={{height:"100%",borderRadius:2,transition:"width 1s ease",width:`${m.pct}%`,background:m.color}}/>
                  </div>
                </div>
              ))}
              <div style={{marginTop:8,display:"flex",flexDirection:"column",gap:10}}>
                {[["Total bays monitored","2,184","var(--text1)",""],["Active RFID readers","142","var(--text1)",""],["Last full scan","2 min ago","var(--green)","'JetBrains Mono',monospace"]].map(([l,v,c,f])=>(
                  <div key={l} style={{display:"flex",justifyContent:"space-between",fontSize:"0.75rem"}}>
                    <span style={{color:"var(--text2)"}}>{l}</span>
                    <span style={{color:c,fontFamily:f||"'Space Grotesk',sans-serif",fontWeight:f?"400":"600",fontSize:f?"0.7rem":"inherit"}}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div ref={rev2} className="reveal" style={{background:"var(--surface2)",border:"1px solid var(--border1)",borderRadius:"var(--r-xl)",overflow:"hidden"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 20px",borderBottom:"1px solid var(--border1)",background:"rgba(7,17,31,0.4)"}}>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.68rem",letterSpacing:"0.12em",textTransform:"uppercase",color:"var(--text2)",display:"flex",alignItems:"center",gap:8}}>
                <span style={{width:6,height:6,borderRadius:"50%",background:"var(--green)",animation:"blink 1.6s infinite",display:"inline-block"}}/>
                Floor A — Live
              </div>
              <div style={{display:"flex",gap:6}}>
                {[["all","All"],["alerts","Alerts"],["fast","Hot"],["empty","Empty"]].map(([m,l])=>(
                  <button key={m} onClick={()=>setMode(m)} style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.62rem",letterSpacing:"0.08em",textTransform:"uppercase",padding:"5px 10px",borderRadius:5,cursor:"pointer",transition:"all 0.18s",border:"1px solid",borderColor: mode===m ? "var(--cyan-border)" : "var(--border1)",background: mode===m ? "var(--cyan-soft)" : "transparent",color: mode===m ? "var(--cyan)" : "var(--text3)"}}>{l}</button>
                ))}
              </div>
            </div>
            <div style={{padding:16}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(14,1fr)",gap:3}}>
                {cells.map((t,i)=>{
                  const d=displayCell(t);
                  return <div key={i} title={`Row ${Math.floor(i/COLS)+1}, Bay ${i%COLS+1}: ${t.replace('w','')}`} style={{aspectRatio:"1",borderRadius:2,transition:"background 0.6s,opacity 0.6s,transform 0.15s",cursor:"default",...cellStyle(d)}}/>;
                })}
              </div>
            </div>
            <div style={{display:"flex",gap:16,flexWrap:"wrap",padding:"12px 16px 14px",borderTop:"1px solid var(--border1)"}}>
              {[["var(--cyan)","0.85","Full"],["var(--cyan)","0.4","Stocked"],["var(--amber)","1","Low"],["var(--red)","1","Critical"],["rgba(255,255,255,0.05)","1","Empty"]].map(([bg,op,lbl])=>(
                <div key={lbl} style={{display:"flex",alignItems:"center",gap:6,fontSize:"0.7rem",color:"var(--text3)"}}>
                  <div style={{width:8,height:8,borderRadius:2,background:bg,opacity:op}}/>
                  {lbl}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Features ───────────────────────────────────────────────────────────────
const FEATURES = [
  {n:"01",icon:"📡",name:"Real-time inventory sync",desc:"Barcode, RFID, and IoT sensor data merge into a single live source of truth. Stock counts update the moment goods move — no batch jobs, no lag.",chip:"Under 200ms"},
  {n:"02",icon:"🧠",name:"AI demand forecasting",desc:"ML models trained on your sales history, seasonality, and supplier lead times predict spikes before they hit and trigger purchase orders automatically.",chip:"93% accuracy"},
  {n:"03",icon:"🗺️",name:"Smart slotting engine",desc:"Continuously re-evaluates which SKUs belong where based on velocity, weight, and pick adjacency. Cut pick-path distance by up to 40%.",chip:"Patented algo"},
  {n:"04",icon:"🔔",name:"Threshold-based alerting",desc:"Custom rules fire Slack, email, or SMS the instant stock dips below your reorder point, a shipment is delayed, or a discrepancy is detected.",chip:"Multi-channel"},
  {n:"05",icon:"🏭",name:"Multi-site network",desc:"Manage dozens of warehouses, dark stores, and 3PL sites from one interface. Transfer orders, rebalance stock, and consolidate into one view.",chip:"Unlimited sites"},
  {n:"06",icon:"🔗",name:"360° ERP integration",desc:"Native two-way connectors for SAP, Oracle NetSuite, Shopify, WooCommerce, and 80+ more platforms keep every system in lock-step.",chip:"80+ connectors"},
];
function FeaturesSection() {
  const rev = useReveal();
  const rev2 = useReveal();
  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)",background:"var(--bg1)"}} id="capabilities">
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div ref={rev} className="reveal" style={{textAlign:"center",maxWidth:600,marginLeft:"auto",marginRight:"auto",marginBottom:"clamp(40px,6vw,64px)"}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:14,display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
            <span style={{opacity:0.4}}>//</span> Core capabilities
          </div>
          <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2rem,3.8vw,3rem)",fontWeight:700,letterSpacing:"-0.035em",lineHeight:1.08,color:"var(--text1)",textAlign:"center"}}>
            Built for warehouses<br/>that move fast
          </h2>
        </div>
        <div ref={rev2} className="reveal" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:1,background:"var(--border1)",border:"1px solid var(--border1)",borderRadius:"var(--r-xl)",overflow:"hidden"}}>
          {FEATURES.map(f => (
            <div key={f.n} style={{background:"var(--bg)",padding:"36px 32px",position:"relative",transition:"background 0.25s",overflow:"hidden"}}
              onMouseEnter={e=>e.currentTarget.style.background="var(--bg1)"}
              onMouseLeave={e=>e.currentTarget.style.background="var(--bg)"}>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.62rem",color:"var(--text3)",letterSpacing:"0.1em",marginBottom:20}}>{f.n}</div>
              <div style={{width:40,height:40,borderRadius:"var(--r-md)",background:"var(--cyan-soft)",border:"1px solid var(--cyan-border)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:18,fontSize:18}}>{f.icon}</div>
              <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"1rem",fontWeight:600,color:"var(--text1)",marginBottom:10,letterSpacing:"-0.01em"}}>{f.name}</div>
              <p style={{fontSize:"0.84rem",color:"var(--text2)",lineHeight:1.72}}>{f.desc}</p>
              <span style={{display:"inline-block",marginTop:16,fontFamily:"'JetBrains Mono',monospace",fontSize:"0.6rem",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--cyan)",background:"var(--cyan-soft)",padding:"3px 9px",borderRadius:4,border:"1px solid var(--cyan-border)"}}>{f.chip}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Bar Chart (SVG) ────────────────────────────────────────────────────────
function BarChart() {
  const data=[1340,1680,1220,1890,1540,1760,2100];
  const labels=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const W=340,H=80,pad=4,bw=Math.floor((W-pad*2)/data.length)-6;
  const mx=Math.max(...data);
  return (
    <svg viewBox={`0 0 ${W} ${H+14}`} height="94" style={{display:"block",width:"100%",overflow:"visible"}}>
      {data.map((v,i)=>{
        const bh=Math.round((v/mx)*H*0.88);
        const x=pad+i*((W-pad*2)/data.length);
        const y=H-bh;
        const isLast=i===data.length-1;
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={bh} rx="2" fill={isLast?"#00c8f0":"rgba(0,200,240,0.35)"}/>
            <text x={x+bw/2} y={H+10} textAnchor="middle" fill={isLast?"#eef2ff":"#3a5070"} fontSize="8" fontFamily="JetBrains Mono,monospace">{labels[i]}</text>
            {isLast && <text x={x+bw/2} y={y-5} textAnchor="middle" fill="#00c8f0" fontSize="8.5" fontFamily="Space Grotesk,sans-serif" fontWeight="600">{(v/1000).toFixed(1)}k</text>}
          </g>
        );
      })}
    </svg>
  );
}

// ── Donut Chart (SVG) ──────────────────────────────────────────────────────
function DonutChart() {
  const data=[{v:72,c:"#00c8f0",l:"Stocked"},{v:19,c:"#f0a500",l:"Low"},{v:9,c:"#f04060",l:"Critical"}];
  const cx=70,cy=46,r=34,ir=22;
  let startAngle=-Math.PI/2;
  const total=data.reduce((a,d)=>a+d.v,0);
  const paths=data.map(d=>{
    const angle=(d.v/total)*Math.PI*2;
    const x1=cx+r*Math.cos(startAngle),y1=cy+r*Math.sin(startAngle);
    const x2=cx+r*Math.cos(startAngle+angle),y2=cy+r*Math.sin(startAngle+angle);
    const ix1=cx+ir*Math.cos(startAngle),iy1=cy+ir*Math.sin(startAngle);
    const ix2=cx+ir*Math.cos(startAngle+angle),iy2=cy+ir*Math.sin(startAngle+angle);
    const large=angle>Math.PI?1:0;
    const path=`M${ix1},${iy1} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} L${ix2},${iy2} A${ir},${ir} 0 ${large},0 ${ix1},${iy1}`;
    startAngle+=angle;
    return {path,c:d.c,l:d.l};
  });
  let ly=12;
  return (
    <svg viewBox="0 0 200 92" height="92" style={{display:"block",width:"100%"}}>
      {paths.map((p,i)=><path key={i} d={p.path} fill={p.c} opacity="0.85"/>)}
      <text x={cx} y={cy-4} textAnchor="middle" fill="#eef2ff" fontSize="13" fontFamily="Space Grotesk,sans-serif" fontWeight="700">72%</text>
      <text x={cx} y={cy+11} textAnchor="middle" fill="#7a9acc" fontSize="7.5" fontFamily="JetBrains Mono,monospace">healthy</text>
      {paths.map((p,i)=>{
        const y=12+i*18;
        return (
          <g key={i}>
            <rect x="130" y={y-7} width="7" height="7" rx="1.5" fill={p.c} opacity="0.85"/>
            <text x="141" y={y} fill="#7a9acc" fontSize="8" fontFamily="JetBrains Mono,monospace">{p.l}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── Platform Preview ───────────────────────────────────────────────────────
function PlatformSection({ orders }) {
  const rev = useReveal();
  const rev2 = useReveal();
  const [clock, setClock] = useState("");
  useEffect(()=>{
    const tick=()=>{
      const now=new Date();
      const months=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
      const hh=String(now.getHours()).padStart(2,"0");
      const mm=String(now.getMinutes()).padStart(2,"0");
      setClock(`${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()} · ${hh}:${mm} IST`);
    };
    tick();
    const t=setInterval(tick,30000);
    return ()=>clearInterval(t);
  },[]);

  const navItems = [
    {section:"Operations",items:[
      {label:"Dashboard",badge:null,active:true},
      {label:"Inventory",badge:null},
      {label:"Inbound",badge:"3"},
      {label:"Outbound",badge:null},
    ]},
    {section:"Management",items:[
      {label:"Warehouses",badge:null},
      {label:"Suppliers",badge:null},
      {label:"Purchase Orders",badge:null},
      {label:"Alerts",badge:"14"},
    ]},
    {section:"Analytics",items:[
      {label:"Reports",badge:null},
      {label:"Forecasting",badge:"AI",badgeAmber:true},
    ]},
  ];

  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)"}} id="platform">
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div ref={rev} className="reveal" style={{maxWidth:560,marginBottom:"clamp(40px,6vw,64px)"}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:14,display:"flex",alignItems:"center",gap:8}}>
            <span style={{opacity:0.4}}>//</span> Platform
          </div>
          <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2rem,3.8vw,3rem)",fontWeight:700,letterSpacing:"-0.035em",lineHeight:1.08,color:"var(--text1)"}}>
            A command center,<br/>not a <span style={{color:"var(--cyan)"}}>spreadsheet</span>
          </h2>
          <p style={{fontSize:"0.97rem",color:"var(--text2)",lineHeight:1.8,maxWidth:480,marginTop:14}}>One dashboard. Every warehouse, every order, every SKU — visible and actionable in a single pane of glass.</p>
        </div>

        <div ref={rev2} className="reveal" style={{background:"var(--surface2)",border:"1px solid var(--border1)",borderRadius:"var(--r-xl)",overflow:"hidden",boxShadow:"0 40px 80px rgba(0,0,0,0.4)"}}>
          {/* Chrome bar */}
          <div style={{background:"rgba(7,17,31,0.8)",borderBottom:"1px solid var(--border1)",padding:"14px 20px",display:"flex",alignItems:"center",gap:14}}>
            <div style={{display:"flex",gap:5}}>
              {["#ff5f56","#ffbd2e","#27c93f"].map(c=><div key={c} style={{width:10,height:10,borderRadius:"50%",background:c}}/>)}
            </div>
            <div style={{flex:1,background:"rgba(255,255,255,0.04)",border:"1px solid var(--border1)",borderRadius:6,padding:"5px 12px",fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",color:"var(--text3)"}}>app.stockos.io/dashboard</div>
          </div>

          {/* Body */}
          <div style={{display:"grid",gridTemplateColumns:"200px 1fr",minHeight:540}}>
            {/* Sidebar */}
            <div style={{background:"rgba(7,17,31,0.5)",borderRight:"1px solid var(--border1)",padding:"20px 0"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,padding:"0 18px 20px",borderBottom:"1px solid var(--border1)",fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.88rem",fontWeight:700,color:"var(--text1)"}}>
                <div style={{width:22,height:22,background:"var(--cyan)",borderRadius:5,flexShrink:0}}/>
                StockOS
              </div>
              {navItems.map(sec=>(
                <div key={sec.section} style={{padding:"16px 0 4px"}}>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.56rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--text3)",padding:"0 18px",marginBottom:4}}>{sec.section}</div>
                  {sec.items.map(item=>(
                    <div key={item.label} style={{display:"flex",alignItems:"center",gap:9,padding:"8px 18px",fontSize:"0.78rem",color: item.active ? "var(--cyan)" : "var(--text2)",cursor:"pointer",transition:"all 0.15s",borderLeft:`2px solid ${item.active?"var(--cyan)":"transparent"}`,background: item.active ? "var(--cyan-soft)" : "transparent"}}>
                      {item.label}
                      {item.badge && <span style={{marginLeft:"auto",background: item.badgeAmber ? "var(--amber-soft)" : "rgba(240,64,96,0.15)",color: item.badgeAmber ? "var(--amber)" : "var(--red)",fontSize:"0.58rem",fontWeight:700,padding:"1px 6px",borderRadius:10,fontFamily:"'JetBrains Mono',monospace"}}>{item.badge}</span>}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Main */}
            <div style={{padding:24,overflow:"hidden"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:22}}>
                <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"1.05rem",fontWeight:700,color:"var(--text1)",letterSpacing:"-0.02em"}}>Inventory Overview</div>
                <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.62rem",color:"var(--text3)"}}>{clock}</div>
              </div>

              {/* KPIs */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:18}}>
                {[
                  {lbl:"Total SKUs",num:"48,291",sub:"3.2%",color:"var(--green)"},
                  {lbl:"Stock value",num:"$4.2M",sub:"1.8%",color:"var(--green)"},
                  {lbl:"Low alerts",num:"14",numColor:"var(--amber)",sub:"↯ Restock needed",color:"var(--amber)"},
                  {lbl:"Orders today",num:orders.toLocaleString(),sub:"12%",color:"var(--green)"},
                ].map(k=>(
                  <div key={k.lbl} style={{background:"rgba(255,255,255,0.025)",border:"1px solid var(--border1)",borderRadius:"var(--r-md)",padding:"12px 14px"}}>
                    <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.58rem",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text3)",marginBottom:7}}>{k.lbl}</div>
                    <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"1.25rem",fontWeight:700,color:k.numColor||"var(--text1)",letterSpacing:"-0.02em",lineHeight:1}}>{k.num}</div>
                    <div style={{fontSize:"0.65rem",marginTop:5,display:"flex",alignItems:"center",gap:3,color:k.color}}>{k.sub}</div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div style={{display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:10}}>
                <div style={{background:"rgba(255,255,255,0.025)",border:"1px solid var(--border1)",borderRadius:"var(--r-md)",padding:14,overflow:"hidden"}}>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.58rem",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text3)",marginBottom:12}}>Order volume — last 7 days</div>
                  <BarChart/>
                </div>
                <div style={{background:"rgba(255,255,255,0.025)",border:"1px solid var(--border1)",borderRadius:"var(--r-md)",padding:14,overflow:"hidden"}}>
                  <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.58rem",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text3)",marginBottom:12}}>Stock health breakdown</div>
                  <DonutChart/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Alerts Table ───────────────────────────────────────────────────────────
const ALERTS = [
  {sku:"SKU-00381",name:"USB-C Hub 7-Port",loc:"Zone A · Bay 12",onHand:3,reorder:50,status:"Critical",statusType:"red",action:"Raise PO →"},
  {sku:"SKU-01148",name:"Wireless Mouse Pro X",loc:"Zone B · Bay 3",onHand:18,reorder:40,status:"Low stock",statusType:"amber",action:"Raise PO →"},
  {sku:"SKU-00577",name:"Mechanical Keyboard MK2",loc:"Zone A · Bay 7",onHand:0,reorder:30,status:"Out of stock",statusType:"red",action:"Urgent PO →"},
  {sku:"SKU-02240",name:'27″ 4K Monitor',loc:"Zone D · Bay 1",onHand:22,reorder:35,status:"Low stock",statusType:"amber",action:"Raise PO →"},
  {sku:"SKU-03019",name:"Laptop Stand Aluminium",loc:"Zone C · Bay 9",onHand:210,reorder:50,status:"Healthy",statusType:"green",action:"—"},
];
const QTY_COLOR = {3:"var(--red)",18:"var(--amber)",0:"var(--red)",22:"var(--amber)",210:"var(--green)"};
const BADGE_STYLE = {red:{bg:"var(--red-soft)",c:"var(--red)"},amber:{bg:"var(--amber-soft)",c:"var(--amber)"},green:{bg:"var(--green-soft)",c:"var(--green)"}};

function AlertsSection() {
  const [q,setQ] = useState("");
  const rev = useReveal();
  const rev2 = useReveal();
  const filtered = ALERTS.filter(r=>!q||r.sku.toLowerCase().includes(q.toLowerCase())||r.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)",background:"var(--bg1)"}} id="alerts">
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div ref={rev} className="reveal" style={{marginBottom:"clamp(40px,6vw,64px)"}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:14,display:"flex",alignItems:"center",gap:8}}>
            <span style={{opacity:0.4}}>//</span> Smart alerts
          </div>
          <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2rem,3.8vw,3rem)",fontWeight:700,letterSpacing:"-0.035em",lineHeight:1.08,color:"var(--text1)"}}>
            Nothing slips<br/><span style={{color:"var(--cyan)"}}>through the cracks</span>
          </h2>
        </div>
        <div ref={rev2} className="reveal" style={{background:"var(--surface2)",border:"1px solid var(--border1)",borderRadius:"var(--r-xl)",overflow:"hidden",marginTop:"clamp(32px,5vw,52px)"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 24px",borderBottom:"1px solid var(--border1)",flexWrap:"wrap",gap:12}}>
            <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.88rem",fontWeight:600,color:"var(--text1)",display:"flex",alignItems:"center",gap:10}}>
              Active stock alerts
              <span style={{background:"rgba(240,64,96,0.12)",color:"var(--red)",fontFamily:"'JetBrains Mono',monospace",fontSize:"0.6rem",fontWeight:700,padding:"2px 8px",borderRadius:20}}>14 alerts</span>
            </div>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search SKU, name…" style={{background:"rgba(255,255,255,0.04)",border:"1px solid var(--border1)",borderRadius:"var(--r-md)",color:"var(--text2)",padding:"7px 14px",fontFamily:"'JetBrains Mono',monospace",fontSize:"0.72rem",outline:"none",width:180,transition:"border-color 0.2s"}}/>
          </div>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead>
              <tr>
                {["SKU","Product","Location","On hand","Reorder at","Status",""].map(h=>(
                  <th key={h} style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.6rem",letterSpacing:"0.14em",textTransform:"uppercase",color:"var(--text3)",textAlign:"left",padding:"10px 22px",borderBottom:"1px solid var(--border1)",fontWeight:400}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(row=>{
                const bs=BADGE_STYLE[row.statusType];
                return (
                  <tr key={row.sku} style={{transition:"background 0.15s"}}
                    onMouseEnter={e=>e.currentTarget.querySelectorAll("td").forEach(td=>td.style.background="rgba(0,200,240,0.025)")}
                    onMouseLeave={e=>e.currentTarget.querySelectorAll("td").forEach(td=>td.style.background="")}>
                    <td style={{padding:"12px 22px",fontSize:"0.8rem",color:"var(--text3)",borderBottom:"1px solid rgba(255,255,255,0.028)",fontFamily:"'JetBrains Mono',monospace",fontSize:"0.68rem"}}>{row.sku}</td>
                    <td style={{padding:"12px 22px",color:"var(--text1)",fontWeight:500,fontSize:"0.82rem",borderBottom:"1px solid rgba(255,255,255,0.028)"}}>{row.name}</td>
                    <td style={{padding:"12px 22px",fontSize:"0.74rem",color:"var(--text2)",borderBottom:"1px solid rgba(255,255,255,0.028)"}}>{row.loc}</td>
                    <td style={{padding:"12px 22px",fontFamily:"'Space Grotesk',sans-serif",fontWeight:600,fontSize:"0.85rem",color:QTY_COLOR[row.onHand]||"var(--text1)",borderBottom:"1px solid rgba(255,255,255,0.028)"}}>{row.onHand}</td>
                    <td style={{padding:"12px 22px",fontFamily:"'Space Grotesk',sans-serif",fontWeight:600,fontSize:"0.85rem",color:"var(--text3)",borderBottom:"1px solid rgba(255,255,255,0.028)"}}>{row.reorder}</td>
                    <td style={{padding:"12px 22px",borderBottom:"1px solid rgba(255,255,255,0.028)"}}>
                      <span style={{display:"inline-flex",alignItems:"center",gap:5,fontFamily:"'JetBrains Mono',monospace",fontSize:"0.6rem",fontWeight:500,letterSpacing:"0.06em",textTransform:"uppercase",padding:"3px 9px",borderRadius:5,background:bs.bg,color:bs.c,whiteSpace:"nowrap"}}>
                        <span style={{width:5,height:5,borderRadius:"50%",background:"currentColor",display:"inline-block"}}/>
                        {row.status}
                      </span>
                    </td>
                    <td style={{padding:"12px 22px",fontFamily:"'JetBrains Mono',monospace",fontSize:"0.68rem",color: row.action==="—" ? "var(--text3)" : "var(--cyan)",cursor: row.action==="—" ? "default" : "pointer",letterSpacing:"0.04em",whiteSpace:"nowrap",borderBottom:"1px solid rgba(255,255,255,0.028)"}}>{row.action}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// ── Metrics ────────────────────────────────────────────────────────────────
function MetricsSection() {
  const rev = useReveal();
  const rev2 = useReveal();
  const items = [
    {big:"40",unit:"%",label:"Reduction in pick-path distance after slotting optimization",sub:"Avg. across 200+ implementations"},
    {big:"93",unit:"%",label:"Forecast accuracy on demand prediction models",sub:"Measured over 12-month rolling window"},
    {big:"3×",label:"Faster physical inventory cycle counts vs manual",sub:"Using RFID + StockOS scan workflows"},
    {big:"<1h",label:"Time to go live after connecting first integration",sub:"No consultants. No implementation fees."},
  ];
  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)"}} id="metrics">
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div ref={rev} className="reveal" style={{textAlign:"center",maxWidth:560,marginLeft:"auto",marginRight:"auto",marginBottom:"clamp(40px,6vw,64px)"}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:14,display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
            <span style={{opacity:0.4}}>//</span> By the numbers
          </div>
          <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2rem,3.8vw,3rem)",fontWeight:700,letterSpacing:"-0.035em",lineHeight:1.08,color:"var(--text1)",textAlign:"center"}}>
            Results teams<br/><span style={{color:"var(--cyan)"}}>actually measure</span>
          </h2>
        </div>
        <div ref={rev2} className="reveal" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:1,background:"var(--border1)",border:"1px solid var(--border1)",borderRadius:"var(--r-xl)",overflow:"hidden",marginTop:"clamp(40px,6vw,64px)"}}>
          {items.map((m,i)=>(
            <div key={i} style={{background:"var(--bg)",padding:"40px 32px",transition:"background 0.25s"}}
              onMouseEnter={e=>e.currentTarget.style.background="var(--bg1)"}
              onMouseLeave={e=>e.currentTarget.style.background="var(--bg)"}>
              <div style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"2.8rem",fontWeight:700,letterSpacing:"-0.04em",color:"var(--text1)",lineHeight:1,marginBottom:10}}>
                <span style={{color:"var(--cyan)"}}>{m.big}</span>{m.unit||""}
              </div>
              <div style={{fontSize:"0.82rem",color:"var(--text2)",lineHeight:1.6}}>{m.label}</div>
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.62rem",color:"var(--text3)",marginTop:12,letterSpacing:"0.06em"}}>{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Integrations ───────────────────────────────────────────────────────────
const INTEGRATIONS = [
  {icon:"🛒",name:"Shopify"},{icon:"🏢",name:"SAP ERP"},{icon:"📊",name:"Oracle NetSuite"},
  {icon:"📦",name:"WooCommerce"},{icon:"✈️",name:"FedEx"},{icon:"📬",name:"UPS"},
  {icon:"🚚",name:"DHL Express"},{icon:"💼",name:"QuickBooks"},{icon:"📋",name:"Xero"},
  {icon:"🔵",name:"MS Dynamics"},{icon:"🟡",name:"Amazon FBA"},{icon:"📡",name:"Zebra RFID"},
  {icon:"🔶",name:"Flipkart Ads"},{icon:"🟠",name:"Delhivery"},
];
function IntegrationsSection() {
  const rev1=useReveal(),rev2=useReveal(),rev3=useReveal(),rev4=useReveal();
  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)",background:"var(--bg1)"}} id="integrations">
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center"}}>
          <div ref={rev1} className="reveal" style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:14,display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
            <span style={{opacity:0.4}}>//</span> Integrations
          </div>
          <h2 ref={rev2} className="reveal" style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2rem,3.8vw,3rem)",fontWeight:700,letterSpacing:"-0.035em",lineHeight:1.08,color:"var(--text1)",textAlign:"center"}}>
            Plugs into your<br/><span style={{color:"var(--cyan)"}}>entire stack</span>
          </h2>
          <p ref={rev3} className="reveal" style={{fontSize:"0.97rem",color:"var(--text2)",lineHeight:1.8,maxWidth:460,margin:"12px auto 0",textAlign:"center"}}>Native two-way sync for every major ERP, eCommerce platform, carrier, and accounting system — live in minutes.</p>
        </div>
        <div ref={rev4} className="reveal" style={{display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center",marginTop:"clamp(36px,5vw,52px)"}}>
          {INTEGRATIONS.map(p=>(
            <div key={p.name} style={{display:"flex",alignItems:"center",gap:9,background:"var(--surface2)",border:"1px solid var(--border1)",padding:"10px 18px",borderRadius:40,fontSize:"0.8rem",color:"var(--text2)",transition:"all 0.2s",cursor:"default"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--border2)";e.currentTarget.style.color="var(--text1)";e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.background="rgba(0,200,240,0.06)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border1)";e.currentTarget.style.color="var(--text2)";e.currentTarget.style.transform="none";e.currentTarget.style.background="var(--surface2)"}}>
              <span style={{fontSize:"1rem",flexShrink:0}}>{p.icon}</span>{p.name}
            </div>
          ))}
          <div style={{display:"flex",alignItems:"center",gap:9,background:"var(--surface2)",border:"1px dashed var(--border1)",padding:"10px 18px",borderRadius:40,fontSize:"0.8rem",color:"var(--text3)",cursor:"default"}}>+ 68 more</div>
        </div>
      </div>
    </section>
  );
}

// ── Testimonials ───────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {quote:"We cut our inventory discrepancy rate from 4.2% to under 0.3% in the first 60 days. The live floor view alone justified the switch.",initials:"RS",name:"Rohan Sharma",role:"VP Operations, Reliance Retail",av:"cyan"},
  {quote:"The AI forecasting models predicted our Diwali demand surge 3 weeks out. We pre-stocked exactly right and had zero stockouts during peak.",initials:"PK",name:"Priya Krishnan",role:"Head of Supply Chain, BigBasket",av:"amber"},
  {quote:"Setup to go-live in 47 minutes. Our ERP was connected, zones mapped, and the first RFID scan logged before lunch on day one.",initials:"AM",name:"Aditya Mehta",role:"Warehouse Director, Shadowfax",av:"green"},
];
const AV_STYLE={cyan:{bg:"var(--cyan-soft)",c:"var(--cyan)",border:"1px solid var(--cyan-border)"},amber:{bg:"var(--amber-soft)",c:"var(--amber)",border:"1px solid rgba(240,165,0,0.2)"},green:{bg:"var(--green-soft)",c:"var(--green)",border:"1px solid rgba(24,217,122,0.2)"}};
function TestimonialsSection() {
  const rev=useReveal(),rev2=useReveal();
  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)"}}>
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div ref={rev} className="reveal" style={{textAlign:"center",maxWidth:560,marginLeft:"auto",marginRight:"auto",marginBottom:"clamp(40px,6vw,64px)"}}>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:14,display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
            <span style={{opacity:0.4}}>//</span> Customer stories
          </div>
          <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2rem,3.8vw,3rem)",fontWeight:700,letterSpacing:"-0.035em",lineHeight:1.08,color:"var(--text1)",textAlign:"center"}}>
            Heard from<br/><span style={{color:"var(--cyan)"}}>real operators</span>
          </h2>
        </div>
        <div ref={rev2} className="reveal" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
          {TESTIMONIALS.map(t=>{
            const av=AV_STYLE[t.av];
            return (
              <div key={t.name} style={{background:"var(--surface2)",border:"1px solid var(--border1)",borderRadius:"var(--r-xl)",padding:28,transition:"border-color 0.25s"}}
                onMouseEnter={e=>e.currentTarget.style.borderColor="var(--border2)"}
                onMouseLeave={e=>e.currentTarget.style.borderColor="var(--border1)"}>
                <p style={{fontSize:"0.88rem",color:"var(--text2)",lineHeight:1.8,marginBottom:22,fontStyle:"italic"}}>
                  <span style={{color:"var(--cyan)",fontSize:"1.4rem",lineHeight:0,verticalAlign:"-0.3em",marginRight:3}}>"</span>
                  {t.quote}
                </p>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:36,height:36,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.8rem",fontWeight:700,flexShrink:0,...av}}>{t.initials}</div>
                  <div>
                    <div style={{fontSize:"0.8rem",fontWeight:600,color:"var(--text1)"}}>{t.name}</div>
                    <div style={{fontSize:"0.72rem",color:"var(--text3)",marginTop:1}}>{t.role}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ────────────────────────────────────────────────────────────────
const PLANS = [
  {tier:"Starter",price:"149",period:"per month · single warehouse",features:["Up to 10,000 SKUs","1 warehouse location","Real-time inventory sync","Standard alerts & reports","Email & chat support"],cta:"Start free trial",ctaStyle:"line"},
  {tier:"Growth",price:"499",period:"per month · up to 5 warehouses",features:["Unlimited SKUs","Up to 5 warehouse locations","AI demand forecasting","Smart slotting engine","All 80+ integrations","Priority 24/7 support"],cta:"Start free trial",ctaStyle:"fill",featured:true},
  {tier:"Enterprise",price:"Custom",period:"tailored to your network size",features:["Unlimited warehouses","Dedicated infrastructure","Custom AI model training","White-label options","Dedicated success team","On-site implementation"],cta:"Contact sales",ctaStyle:"line"},
];
function PricingSection() {
  const rev1=useReveal(),rev2=useReveal(),rev3=useReveal();
  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)",background:"var(--bg1)"}} id="pricing">
      <div style={{maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center"}}>
          <div ref={rev1} className="reveal" style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:14,display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
            <span style={{opacity:0.4}}>//</span> Pricing
          </div>
          <h2 ref={rev2} className="reveal" style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2rem,3.8vw,3rem)",fontWeight:700,letterSpacing:"-0.035em",lineHeight:1.08,color:"var(--text1)",textAlign:"center"}}>
            Simple pricing,<br/><span style={{color:"var(--cyan)"}}>serious scale</span>
          </h2>
        </div>
        <div ref={rev3} className="reveal" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16,marginTop:"clamp(40px,5vw,60px)",maxWidth:1000,marginLeft:"auto",marginRight:"auto"}}>
          {PLANS.map(p=>(
            <div key={p.tier} style={{background:"var(--surface2)",border:`1px solid ${p.featured?"var(--cyan-border)":"var(--border1)"}`,borderRadius:"var(--r-xl)",padding:"36px 30px",position:"relative",transition:"all 0.3s",...(p.featured?{background:"linear-gradient(160deg,rgba(0,200,240,0.06) 0%,var(--surface2) 40%)"}:{})}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--border2)";e.currentTarget.style.transform="translateY(-3px)"}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=p.featured?"var(--cyan-border)":"var(--border1)";e.currentTarget.style.transform="none"}}>
              {p.featured && <div style={{position:"absolute",top:-11,left:"50%",transform:"translateX(-50%)",background:"var(--cyan)",color:"var(--bg)",fontFamily:"'JetBrains Mono',monospace",fontSize:"0.58rem",fontWeight:700,letterSpacing:"0.12em",textTransform:"uppercase",padding:"4px 14px",borderRadius:20,whiteSpace:"nowrap"}}>Most popular</div>}
              <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.64rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--text3)",marginBottom:14}}>{p.tier}</div>
              <div style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,letterSpacing:"-0.04em",color:"var(--text1)",lineHeight:1,marginBottom:6,fontSize: p.price==="Custom" ? "2rem" : "2.6rem"}}>
                {p.price!=="Custom" && <sup style={{fontSize:"1.2rem",verticalAlign:"super",color:"var(--text2)",fontWeight:400}}>$</sup>}
                {p.price}
              </div>
              <div style={{fontSize:"0.75rem",color:"var(--text3)",marginBottom:22}}>{p.period}</div>
              <div style={{height:1,background:"var(--border1)",margin:"22px 0"}}/>
              <ul style={{listStyle:"none",marginBottom:28}}>
                {p.features.map(f=>(
                  <li key={f} style={{display:"flex",alignItems:"flex-start",gap:9,fontSize:"0.8rem",color:"var(--text2)",padding:"6px 0",borderBottom:"1px solid rgba(255,255,255,0.03)",lineHeight:1.4}}>
                    <span style={{width:14,height:14,borderRadius:"50%",background:"var(--green-soft)",border:"1px solid rgba(24,217,122,0.3)",flexShrink:0,marginTop:1,display:"inline-flex",alignItems:"center",justifyContent:"center"}}>
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M1 3L3 5L7 1" stroke="#18d97a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button style={{width:"100%",padding:12,borderRadius:"var(--r-md)",fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.85rem",fontWeight:600,cursor:"pointer",transition:"all 0.22s",letterSpacing:"-0.01em",background: p.ctaStyle==="fill" ? "var(--cyan)" : "transparent",color: p.ctaStyle==="fill" ? "var(--bg)" : "var(--text1)",border: p.ctaStyle==="fill" ? "none" : "1px solid var(--border2)"}}>
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Final CTA ──────────────────────────────────────────────────────────────
function FinalCTA() {
  const rev=useReveal();
  return (
    <section style={{padding:"clamp(70px,10vw,120px) clamp(20px,5vw,80px)",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,pointerEvents:"none",background:"radial-gradient(ellipse 60% 50% at 50% 60%,rgba(0,200,240,0.07) 0%,transparent 70%)"}}/>
      <div ref={rev} className="reveal" style={{position:"relative",maxWidth:700,margin:"0 auto"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,fontFamily:"'JetBrains Mono',monospace",fontSize:"0.68rem",letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--cyan)",marginBottom:28,padding:"6px 14px",border:"1px solid var(--cyan-border)",borderRadius:40,background:"var(--cyan-soft)"}}>
          <span style={{width:5,height:5,borderRadius:"50%",background:"var(--cyan)",animation:"blink 1.8s infinite",flexShrink:0,display:"inline-block"}}/>
          14-day free trial · no credit card
        </div>
        <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontSize:"clamp(2.2rem,5vw,3.8rem)",fontWeight:700,letterSpacing:"-0.04em",lineHeight:1.05,marginBottom:18}}>
          Take control of <span style={{color:"var(--cyan)"}}>every unit, every bay, every order</span>
        </h2>
        <p style={{fontSize:"0.97rem",color:"var(--text2)",lineHeight:1.8,marginBottom:36}}>Join 1,200+ operations teams running smarter with StockOS. Connect your ERP, map your zones, and go live before end of day.</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <a href="#pricing" style={{display:"inline-flex",alignItems:"center",gap:8,fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.9rem",fontWeight:600,color:"var(--bg)",background:"var(--cyan)",padding:"13px 28px",borderRadius:"var(--r-lg)",border:"none",cursor:"pointer",textDecoration:"none"}}>Start free trial →</a>
          <a href="#platform" style={{display:"inline-flex",alignItems:"center",gap:8,fontFamily:"'Space Grotesk',sans-serif",fontSize:"0.9rem",fontWeight:500,color:"var(--text1)",padding:"13px 28px",borderRadius:"var(--r-lg)",border:"1px solid var(--border2)",background:"transparent",cursor:"pointer",textDecoration:"none"}}>View demo</a>
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    {title:"Product",links:["Features","Integrations","Pricing","Changelog","Roadmap"]},
    {title:"Company",links:["About","Customers","Blog","Careers","Press kit"]},
    {title:"Support",links:["Documentation","API reference","Status","Contact","Security"]},
  ];
  return (
    <footer style={{background:"var(--bg)",borderTop:"1px solid var(--border1)",padding:"clamp(48px,7vw,80px) clamp(20px,5vw,80px) 32px"}}>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:"clamp(20px,4vw,56px)",marginBottom:48}}>
        <div>
          <div style={{display:"flex",alignItems:"center",gap:10,fontFamily:"'Space Grotesk',sans-serif",fontSize:"1.05rem",fontWeight:700,color:"var(--text1)",marginBottom:14}}>
            <div style={{width:26,height:26,background:"var(--cyan)",borderRadius:6,flexShrink:0}}/>
            StockOS
          </div>
          <p style={{fontSize:"0.8rem",color:"var(--text3)",lineHeight:1.7,maxWidth:240}}>The intelligent warehouse management platform for high-velocity operations. Built for the people on the floor, not just the board room.</p>
        </div>
        {cols.map(col=>(
          <div key={col.title}>
            <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.6rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--text3)",marginBottom:16}}>{col.title}</div>
            <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:9}}>
              {col.links.map(l=>(
                <li key={l}><a href="#" style={{fontSize:"0.8rem",color:"var(--text2)",textDecoration:"none",transition:"color 0.2s"}}
                  onMouseEnter={e=>e.target.style.color="var(--cyan)"}
                  onMouseLeave={e=>e.target.style.color="var(--text2)"}>{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{borderTop:"1px solid var(--border1)",paddingTop:22,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
        <span style={{fontSize:"0.72rem",color:"var(--text3)"}}>© 2026 StockOS Technologies Inc. All rights reserved.</span>
        <div style={{display:"flex",gap:18}}>
          {["Privacy","Terms","Cookies"].map(l=>(
            <a key={l} href="#" style={{fontSize:"0.72rem",color:"var(--text3)",textDecoration:"none"}}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ── Root ───────────────────────────────────────────────────────────────────
export default function App() {
  const [orders, setOrders] = useState(1847);
  useEffect(() => {
    const t = setInterval(() => setOrders(o => o + Math.floor(Math.random()*3)), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div style={{background:"var(--bg)",minHeight:"100vh",color:"var(--text1)"}}>
        <Nav/>
        <Hero/>
        <StatsBand orders={orders}/>
        <WarehouseSection/>
        <FeaturesSection/>
        <PlatformSection orders={orders}/>
        <AlertsSection/>
        <MetricsSection/>
        <IntegrationsSection/>
        <TestimonialsSection/>
        <PricingSection/>
        <FinalCTA/>
        <Footer/>
      </div>
    </>
  );
}
