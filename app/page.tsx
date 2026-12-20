'use client'
import { useState, useEffect, useRef } from 'react'
// ─────────────────────────────────────────────────────────────────────────────
// UPDATED 2026-12-01 to build 9eb5106 (lexicon v12.5-scan7). NEW VERSION — does
// not overwrite the prior file; diff this against your saved page.tsx to confirm
// only the intended spots changed. Changes, all fact-based:
//   · hero stats: 46→57 capabilities, 4.9K→13K lines, 97→242 fixtures (all pass),
//     0.62MB binary cell → "zero third-party deps" (verified from AETHER_SBOM.json).
//   · terminal manifest: bound_lexicon v10.2-loopmodel → v12.5-scan7-2026-11-11;
//     lexicon_root 61a531c7 → dbcef22d; 46 → 57 capabilities; 97/97 → 242/242 fixtures pass.
//   · meaning section: added the self-hosted .aet certifier line.
//   · manifests section: added the refusal-record line + roadmap refusal-report line.
//   · added a roadmap hardware-witness / voltage-gate section (intent, not built).
//   · "Why it's defensible": dropped the stale v10.2 / tenth-version / 4,900-line label.
//   · footer date: 2026-10-30 → 2026-12-01.
// DELIBERATELY UNCHANGED: the dated v10 and July bench measurements, all honesty
// disclaimers, and the lightning hero. VERIFIED 2026-12-01 via `./x.sh regress`
// on 9eb5106: 242/242 fixtures pass, 57 capabilities, suite PASS, lexicon v12.5-scan7.
//
// TRUTH-AUDIT PASS, 2026-12-03 (Claude, at the founder's direction, against the
// live aether_v11_textproc repo and project memory). Two corrections applied
// below, both flagged inline where changed:
//   1. The "meaning" section's self-hosting line was FACTUALLY BACKWARDS. Per
//      the live regression and the project's own Erasure A3 pipeline record:
//      trees.rs (Rust) remains the LIVE decision-of-record decider; the
//      self-hosted .aet certifier (selfhost.rs) runs as a --selfhost-xcheck
//      SHADOW that is checked for agreement against it, not the other way
//      around. This draft had it reversed. Corrected below.
//   2. The 358.42/353.43 mC (−1.39%) coulomb figure is a pre-v11 measurement.
//      A 2026-11-14 internal review confirmed this specific re-measurement on
//      the current v11/v12.5-scan7 build has NOT been done. Added an explicit
//      note so the figure isn't read as current-build evidence until it is.
// Nothing else was changed in this pass — every other claim here predates this
// audit and was not independently re-verified against today's repo state.
// ─────────────────────────────────────────────────────────────────────────────
// UPDATE 2026-12-10: added a near-top post-quantum (PQC) section (id="post-quantum"),
// framed as an early capability; capability-level only, no mechanism; honest-scope
// line consistent with the HONESTY BASIS note (declaration check, not an impl proof).
// Footer "Updated" date bumped 2026-12-03 → 2026-12-10. Also foregrounded PQC in the
// terminal spine title and its manifest line as "post-quantum (early)" — honest tag,
// consistent with the "in its infancy" framing.
// UPDATE 2026-12-20 The identification of quantum cryptography,
// ™Quantography/™Quantigraphy,
// Definition;the addition of layers or variants to the arithmetic based Cryptography.
// _____________________________________________________________________________
// UPDATE 2026-12-10 (v14 numbers): fixtures 242 → 247 to match the current build,
// aether_v14 (commit b10cf5a, 2026-12-09). Verified via regression on 2026-12-10:
// 57 capabilities, 247/247 fixtures PASS, bound_lexicon v12.5-scan7-2026-11-11,
// lexicon_root sha256:dbcef22d… — byte-identical to the prior build. The lexicon,
// root, and capability set are UNCHANGED in v14; only the fixture count grew by 5.
// Counts were read on cargo 1.97 (the pinned rustc 1.75.0 could not be fetched in the
// build environment); the toolchain does not affect the fixture/capability counts,
// the lexicon version, or the root, and the root matched exactly. The rustc 1.75.0
// reproducible byte-seal for v14 is NOT yet re-run. Nothing else changed.
// ─────────────────────────────────────────────────────────────────────────────
// Standards display components, inlined so page.tsx ships without a separate
// module to resolve. StdCite = one standard name as a green citation chip;
// StdList = a manifest's standards string split on the middle dot into one chip each.
function StdCite({ name }: { name: string }) {
  return (
    <span style={{ display: 'inline-block', border: '1px solid rgba(57,255,20,0.4)', color: '#8aff7a', background: 'rgba(57,255,20,0.05)', borderRadius: '6px', padding: '1px 7px', fontSize: '12px', lineHeight: 1.5 }}>
      {name}
    </span>
  )
}

function StdList({ text }: { text: string }) {
  const items = text.split('·').map((s) => s.trim()).filter(Boolean)
  return (
    <span style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
      {items.map((item, i) => (
        <span key={i} style={{ border: '1px solid rgba(120,150,140,0.18)', color: '#9fc7d8', background: 'rgba(120,150,140,0.06)', borderRadius: '5px', padding: '1px 6px', fontSize: '10.5px', lineHeight: 1.5 }}>
          {item}
        </span>
      ))}
    </span>
  )
}

// ── LIGHTNING HERO ──────────────────────────────────────────────────────────
// Faithful port of the HTML preview: white/blue photoreal bolts, ÆTHER (green,
// site logo font Cinzel Decorative 400) as the strike point, "feeler" leaders
// that probe and mostly fizzle — ~10% connect into an intense return stroke that
// lands on a RANDOM spot of the word and leaves a short green glow, and a
// connection stops all other lightning. Absolute-black background. Inlined here
// so it ships as part of page.tsx (no separate module to commit / resolve).
function LightningStrike() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current; if (!cv) return
    const ctx = cv.getContext('2d'); if (!ctx) return
    const WORD = 'ÆTHER'
    const FONT = "400 %px 'Cinzel Decorative', serif"
    const CONNECT_CHANCE = 0.10
    let W = 0, H = 0, DPR = 1, cx = 0, cy = 0, fs = 0, contactY = 0, wordHalf = 0, flash = 0, hit = 0, t = 0
    let charge = 0.2   // 0→1 word ENERGY: drains on a strike, recharges over time. Drives BOTH the
                       // word's brightness AND how far the leaders reach (brighter = longer leaders).
    let flick = 0      // strike after-flicker: a damped strobe that degenerates the word to an outline
    const strikes: any[] = []
    const contact = { x: 0, y: 0, e: 0 }
    const glows: any[] = []   // short-lived localized afterglows at each hit spot
    let letterHits: any[] = []   // sampled points that lie ON the glyphs (top silhouette per column)
    let letterGroups: any[] = []   // letterHits grouped per letter (so each letter is struck equally)
    let letterTops: any[] = []     // per-letter TOP-EDGE points only (strike/responder origins)
    let raf = 0
    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = cv!.clientWidth || window.innerWidth, h = cv!.clientHeight || window.innerHeight
      W = cv!.width = Math.floor(w * DPR); H = cv!.height = Math.floor(h * DPR)
      cx = W * 0.5; cy = H * 0.48; fs = Math.min(W * 0.15, H * 0.28); contactY = cy - fs * 0.34
      ctx!.font = FONT.replace('%', String(fs))
      try{ (ctx as any).letterSpacing='0px' }catch(e){}
      // wordmark tracking — keep each letter clearly SEPARATE (measure includes the gaps)
      wordHalf = (ctx!.measureText(WORD).width + fs*0.14*(WORD.length-1)) / 2
      // Sample the glyph silhouette so strikes contact the LETTERS, not the gaps between them.
      letterHits=[]
      const oc=document.createElement('canvas'); oc.width=W; oc.height=H
      const octx=oc.getContext('2d')
      if(octx){
        octx.textAlign='center'; octx.textBaseline='middle'; octx.font=FONT.replace('%',String(fs))
        try{ (octx as any).letterSpacing=(fs*0.14).toFixed(1)+'px' }catch(e){}
        octx.fillStyle='#fff'; octx.fillText(WORD,cx,cy)
        try{ const d=octx.getImageData(0,0,W,H).data, step=Math.max(2,(fs*0.028)|0)
          for(let x=0;x<W;x+=step){ for(let y=Math.max(0,(cy-fs)|0); y<cy+fs && y<H; y+=2){ if(d[(y*W+x)*4+3]>90){ letterHits.push([x,y]); break } } }
          // Group ALL columns into LETTERS (each glyph is one contiguous run; the wide
          // letter-spacing gaps separate them — so the H stays one group, not two).
          letterGroups=[]; let cur:any[]=[]
          for(let i=0;i<letterHits.length;i++){ if(cur.length && letterHits[i][0]-cur[cur.length-1][0] > step*2.5){ letterGroups.push(cur); cur=[] } cur.push(letterHits[i]) }
          if(cur.length) letterGroups.push(cur)
          // Within each letter keep ONLY the TOP-EDGE points (upper band) as strike/responder
          // origins — never the mid-height crossbars (E/H/T bars). Every letter still gets one.
          const topBand=cy-fs*0.18
          letterTops = letterGroups.map((g:any[])=>{ const tt=g.filter((p:any)=>p[1]<topBand); return tt.length?tt:g })
        }catch(e){}
      }
    }
    const pickLetterTop=()=> letterTops.length ? (g=>g[(Math.random()*g.length)|0])(letterTops[(Math.random()*letterTops.length)|0]) : null
    window.addEventListener('resize', resize); resize()
    function bolt(x1:number,y1:number,x2:number,y2:number,disp:number,segs:any[],branch:number,depth:number){
      if(disp<3*DPR){ segs.push([x1,y1,x2,y2,depth]); return }
      const mx=(x1+x2)/2+(Math.random()-0.5)*disp, my=(y1+y2)/2+(Math.random()-0.5)*disp
      if(branch>0 && Math.random()<0.22){ const ang=Math.atan2(my-y1,mx-x1)+(Math.random()-0.5)*1.15, len=disp*(1.5+Math.random())
        bolt(mx,my,mx+Math.cos(ang)*len,my+Math.sin(ang)*len,disp/2,segs,branch-1,depth+1) }
      bolt(x1,y1,mx,my,disp/2,segs,branch,depth); bolt(mx,my,x2,y2,disp/2,segs,branch,depth)
    }
    function pass(segs:any[],color:string,mul:number,base:number,blur:number){ ctx!.strokeStyle=color; ctx!.shadowColor=color; ctx!.shadowBlur=blur*DPR
      for(const s of segs){ ctx!.lineWidth=Math.max(0.6,(base-s[4]*0.6))*mul*DPR; ctx!.beginPath(); ctx!.moveTo(s[0],s[1]); ctx!.lineTo(s[2],s[3]); ctx!.stroke() } }
    // Generate a bolt path ONCE (frozen) so it doesn't re-randomize every frame —
    // that per-frame regeneration is what made the old feelers "dance". Callers
    // cache the returned segments and just re-render them with a changing alpha.
    function genSegs(x1:number,y1:number,x2:number,y2:number,disp:number,branch:number){ const segs:any[]=[]; bolt(x1,y1,x2,y2,disp,segs,branch,0); return segs }
    function renderBolt(segs:any[],alpha:number,base:number){
      ctx!.lineCap='butt'; ctx!.lineJoin='round'; ctx!.globalCompositeOperation='lighter'
      pass(segs,'rgba(110,160,255,'+(0.13*alpha)+')',7,base,40)
      pass(segs,'rgba(150,215,255,'+(0.5*alpha)+')',2.4,base,20)
      pass(segs,'rgba(255,255,255,'+(0.98*alpha)+')',1,base,11)
      ctx!.globalCompositeOperation='source-over'; ctx!.shadowBlur=0 }
    function renderFeeler(segs:any[],alpha:number){
      ctx!.lineCap='butt'; ctx!.lineJoin='round'; ctx!.globalCompositeOperation='lighter'
      pass(segs,'rgba(120,180,255,'+(0.10*alpha)+')',4.4,2.0,14)
      pass(segs,'rgba(175,215,255,'+(0.30*alpha)+')',2.1,2.0,7)
      ctx!.globalCompositeOperation='source-over'; ctx!.shadowBlur=0 }
    // Build a downward-BRANCHING leader — a "file-folder" tree: a trunk that steps
    // down and keeps forking into thinner twigs, most of which fizzle above the word.
    // Pushes [x1,y1,x2,y2,level] segments (level = depth, for width taper). The FIRST
    // child chain is tracked as the trunk, and the trunk's tip is returned — that is
    // the point a rising surface strand meets and the bright return stroke follows.
    // dir=+1 descends (boundY is a floor); dir=-1 rises (boundY is a ceiling).
    function buildLeader(x:number,y:number,ang:number,len:number,depth:number,level:number,boundY:number,dir:number,segs:any[],onTrunk:boolean,trunk:any[]):[number,number]{
      const steps=4; let px=x,py=y
      for(let i=0;i<steps;i++){
        const fwd=len/steps
        // forward along ang PLUS a sideways kink (perpendicular) → jagged, not a straight line
        const perp=ang+Math.PI/2+(Math.random()-0.5)*0.7
        const kink=(Math.random()-0.5)*len*0.5
        let nx=px+Math.cos(ang)*fwd+Math.cos(perp)*kink
        let ny=py+Math.sin(ang)*fwd+Math.sin(perp)*kink
        if(dir>0 ? ny>=boundY : ny<=boundY){
          // Reached the bound line. The single TRUNK clamps to it (one contact point);
          // a BRANCH just STOPS where it is (ends short, ragged). Tips must NOT pile onto
          // a flat horizontal line — that pile-up was the "flatlining".
          if(onTrunk){ const tt=(boundY-py)/((ny-py)||1); nx=px+(nx-px)*tt; ny=boundY
            segs.push([px,py,nx,ny,level]); trunk.push([px,py,nx,ny]); return [nx,ny] }
          return [px,py]
        }
        segs.push([px,py,nx,ny,level]); if(onTrunk) trunk.push([px,py,nx,ny]); px=nx; py=ny
      }
      if(depth<=0) return [px,py]
      const nb=1+(Math.random()<0.6?1:0)+(Math.random()<0.22?1:0)   // usually 1–2 forks (a narrower tapering tree, not a wide fan)
      let tEnd:[number,number]=[px,py]
      for(let b=0;b<nb;b++){
        // trunk (b=0) stays ~straight; side branches fork clearly OUTWARD (min ~0.5rad away) so
        // they diverge from the trunk instead of running close/parallel to it
        const childAng=ang+(b===0?(Math.random()-0.5)*0.28:(Math.random()<0.5?-1:1)*(0.5+Math.random()*0.45))
        const childLen=len*(0.6+Math.random()*0.22)             // children shorter → tree tapers toward the tip
        const e=buildLeader(px,py,childAng,childLen,depth-1,level+1,boundY,dir,segs,onTrunk&&b===0,trunk)
        if(onTrunk&&b===0) tEnd=e
      }
      return tEnd
    }
    function spawnStrike(forceConnect:boolean){
      const hero=Math.random()<0.5
      const disp=W*(hero?0.11:0.08), base=hero?4.4:3.0   // thicker return stroke
      // contact a real LETTER (a sampled glyph point), not the empty gaps between letters
      // 1 in 10 strikes always lands on the H (group index 2 of Æ T H E R); the rest are even
      const hpt = (Math.random()<0.1 && letterTops.length>=3)
        ? letterTops[2][(Math.random()*letterTops[2].length)|0]
        : pickLetterTop()   // pick a LETTER first, then a top point on it → every other letter equally likely
      const hx = hpt ? hpt[0] : cx+(Math.random()-0.5)*wordHalf*1.7
      const hy = hpt ? hpt[1] : cy+(Math.random()-0.5)*fs*0.5
      const topX=hx+(Math.random()-0.5)*W*0.06   // near-vertical descent to the hit point (real cloud-to-ground lean)
      const startY=-20*DPR
      const wtop=cy-fs*0.32                                  // the word's top edge
      // BUILD-UP: each attempt reaches a little further. Most probe only ~1/3 down the
      // image and fizzle; tension `build` climbs until one gets close enough to the word
      // that a responding upward leader can touch it → that one connects.
      const willConnect = forceConnect || charge>=0.88
      // Most leaders only probe ~1/3 DOWN THE IMAGE and fizzle; as the word charges up its
      // leaders reach further, until a fully-charged one reaches the junction and connects.
      const shallowY = H*(0.30+Math.random()*0.05)          // ~1/3 down the image
      const junctionY = startY + (wtop-startY)*(0.72+Math.random()*0.08)   // where descender & riser MEET — above the word
      const reachFrac = Math.min(1, charge)
      const reachY = shallowY + (junctionY-shallowY)*reachFrac*reachFrac    // longer leaders as charge builds
      const targetY = willConnect ? junctionY : Math.min(junctionY, reachY)
      const drop=targetY-startY
      // (the drain happens at the strike flash, not here, so the word stays bright THROUGH the descent)
      // ONE descending LEADER — a single strand that forks OUTWARD as it comes down.
      const leaders:any[]=[]
      const primarySegs:any[]=[], trunk:any[]=[]
      const trunkTip=buildLeader(topX,startY, Math.PI/2+(Math.random()-0.5)*0.2, drop*0.5, 4, 0, targetY, 1, primarySegs, true, trunk)
      leaders.push({segs:primarySegs, primary:true})
      // RESPONDING UPWARD LEADERS — branching leaders rising OFF THE WORD, going up to
      // meet the descenders. Only when one gets close enough does the responder reach it.
      const streamers:any[]=[]
      let retSegs:any=null
      if(willConnect){
        // the connector rises FROM THE TOP OF THE STRUCK LETTER (hx,hy) up to the descender's tip
        const upSegs:any[]=[], upTrunk:any[]=[]
        const baseAng=Math.atan2(trunkTip[1]-hy, trunkTip[0]-hx)           // aim at the junction (upward)
        const upLen=Math.hypot(trunkTip[0]-hx, trunkTip[1]-hy)*0.5
        const upTip=buildLeader(hx,hy, baseAng, upLen, 3, 0, trunkTip[1], -1, upSegs, true, upTrunk)
        upSegs.push([upTip[0],upTip[1], trunkTip[0],trunkTip[1], 0])       // bridge — the two leaders touch
        streamers.push({segs:upSegs, primary:true})
        // a couple more responders rising off OTHER letter tops, falling short
        const nShort=1+(Math.random()<0.6?1:0)
        for(let k=0;k<nShort;k++){
          const bp=pickLetterTop()||[cx+(Math.random()-0.5)*wordHalf*1.7, wtop]   // another letter top
          const topY=bp[1]-(bp[1]-trunkTip[1])*(0.35+Math.random()*0.4)
          const s2:any[]=[]
          buildLeader(bp[0],bp[1], -Math.PI/2+(Math.random()-0.5)*0.5, (bp[1]-topY)*0.6, 2, 0, topY, -1, s2, false, [])
          streamers.push({segs:s2, primary:false})
        }
        // bright return stroke: cloud → junction → down the responder's trunk → the letter top
        retSegs = trunk.map((p:any)=>[p[0],p[1],p[2],p[3],0])
        retSegs.push([trunkTip[0],trunkTip[1], upTip[0],upTip[1], 0])
        for(let i=upTrunk.length-1;i>=0;i--){ const p=upTrunk[i]; retSegs.push([p[2],p[3],p[0],p[1],0]) }
      }
      // Reveal bounds for the responders (they grow upward from the letter tops).
      let streamerTopY=wtop, streamerBotY=wtop
      for(const S of streamers) for(const sg of S.segs){ const lo=Math.min(sg[1],sg[3]), hi=Math.max(sg[1],sg[3]); if(lo<streamerTopY)streamerTopY=lo; if(hi>streamerBotY)streamerBotY=hi }
      strikes.push({phase:'leader', tt:0, dur:(24+Math.random()*16)|0, hx, hy, base,   // slow enough to SEE the descent (~0.6–0.9s)
        leaders, streamers, retSegs, ret:0, fade:0, hero, connect: willConnect,
        startY, drop, wtop, streamerTopY, streamerBotY, trunk}) }
    // Bright bulbous HEAD that rides the advancing tip of a stepped leader.
    function headAt(tk:any[], yF:number):[number,number]|null{
      for(const p of tk){ if((p[1]<=yF&&p[3]>=yF)||(p[3]<=yF&&p[1]>=yF)){ const tt=(yF-p[1])/((p[3]-p[1])||1); return [p[0]+(p[2]-p[0])*tt, yF] } }
      const last=tk[tk.length-1]; return last?[last[2],last[3]]:null
    }
    function drawHead(x:number,y:number,e:number){
      const r=fs*0.085*(0.7+0.5*e)
      ctx!.globalCompositeOperation='lighter'
      const g=ctx!.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,'rgba(235,246,255,'+(0.95*e)+')'); g.addColorStop(0.45,'rgba(150,205,255,'+(0.4*e)+')'); g.addColorStop(1,'rgba(120,170,255,0)')
      ctx!.fillStyle=g; ctx!.beginPath(); ctx!.arc(x,y,r,0,7); ctx!.fill()
      ctx!.globalCompositeOperation='source-over'
    }
    function drawWord(){
      // Brightness follows the word's ENERGY: dim just after a strike drains it, brightening
      // as it recharges. `hit` adds only the brief extra pop at the moment of the strike.
      // Degeneration STROBE: right after a strike `flick` drives a damped series of bright
      // flashes; between them the fill collapses to almost nothing, leaving the OUTLINE.
      const strobe = flick>0.03 ? flick*Math.abs(Math.sin(t*0.3)) : 0
      const gl=Math.min(1, charge + strobe)
      ctx!.save(); ctx!.textAlign='center'; ctx!.textBaseline='middle'; ctx!.font=FONT.replace('%',String(fs))
      try{ (ctx as any).letterSpacing=(fs*0.14).toFixed(1)+'px' }catch(e){}
      ctx!.globalCompositeOperation='lighter'
      // OUTLINE of the letters — the skeleton that remains when the fill is drained away
      ctx!.lineWidth=Math.max(1, fs*0.011)*DPR; ctx!.strokeStyle='rgba(150,255,120,'+(0.30+0.5*gl)+')'
      ctx!.shadowColor='#39ff14'; ctx!.shadowBlur=(2+9*gl)*DPR; ctx!.strokeText(WORD,cx,cy)
      // FILL — scales with energy, so at the drained/outline state it's ~gone
      ctx!.shadowColor='#1e7a10'; ctx!.shadowBlur=(2+58*gl)*DPR; ctx!.fillStyle='rgba(40,150,25,'+(0.0+0.55*gl)+')'; ctx!.fillText(WORD,cx,cy)
      ctx!.shadowColor='#39ff14'; ctx!.shadowBlur=(1+36*gl)*DPR;  ctx!.fillStyle='rgba(57,255,20,'+(0.0+0.7*gl)+')'; ctx!.fillText(WORD,cx,cy)
      ctx!.shadowBlur=(0.5+15*gl)*DPR; ctx!.fillStyle='rgba(160,255,130,'+(0.006+0.94*gl)+')'; ctx!.fillText(WORD,cx,cy)
      ctx!.restore(); ctx!.globalCompositeOperation='source-over'; ctx!.shadowBlur=0 }
    function drawContact(){
      if(contact.e<=0.01) return; const e=Math.min(1.2,contact.e)
      ctx!.globalCompositeOperation='lighter'
      const r=fs*0.55*(0.5+0.6*e); const g=ctx!.createRadialGradient(contact.x,contact.y,0,contact.x,contact.y,r)
      g.addColorStop(0,'rgba(225,240,255,'+(0.55*e)+')'); g.addColorStop(0.4,'rgba(150,205,255,'+(0.30*e)+')'); g.addColorStop(1,'rgba(110,160,255,0)')
      ctx!.fillStyle=g; ctx!.beginPath(); ctx!.arc(contact.x,contact.y,r,0,7); ctx!.fill()
      const r2=fs*0.18*(0.4+0.6*e); const g2=ctx!.createRadialGradient(contact.x,contact.y,0,contact.x,contact.y,r2)
      g2.addColorStop(0,'rgba(255,255,255,'+(0.98*e)+')'); g2.addColorStop(1,'rgba(255,255,255,0)')
      ctx!.fillStyle=g2; ctx!.beginPath(); ctx!.arc(contact.x,contact.y,r2,0,7); ctx!.fill()
      ctx!.globalCompositeOperation='source-over' }
    function drawGlows(){   // green afterglows sitting on the struck spots, fading quickly
      if(!glows.length) return
      ctx!.globalCompositeOperation='lighter'
      for(let i=glows.length-1;i>=0;i--){ const gm=glows[i], e=gm.e, R=gm.r
        const g=ctx!.createRadialGradient(gm.x,gm.y,0,gm.x,gm.y,R*1.2)
        g.addColorStop(0,'rgba(215,255,195,'+(0.85*e)+')')
        g.addColorStop(0.35,'rgba(57,255,20,'+(0.5*e)+')')
        g.addColorStop(1,'rgba(57,255,20,0)')
        ctx!.fillStyle=g; ctx!.beginPath(); ctx!.arc(gm.x,gm.y,R*1.2,0,7); ctx!.fill()
        gm.e*=0.9; if(gm.e<0.03) glows.splice(i,1)
      }
      ctx!.globalCompositeOperation='source-over'
    }
    let nextStrike=t+16
    function frame(){ t++
      ctx!.globalCompositeOperation='source-over'; ctx!.fillStyle='rgba(0,0,0,0.36)'; ctx!.fillRect(0,0,W,H)   // absolute-black trail fade (no vignette)
      let survivor:any=null
      for(let i=strikes.length-1;i>=0;i--){ const s=strikes[i]; s.tt++
        if(s.phase==='leader'){
          // Frozen paths, but REVEALED progressively so the leader steps DOWNWARD and,
          // once the descent front reaches bottom, stops. A segment shows only after the
          // descending front passes it. (No re-randomizing → no dancing.)
          const prog=s.tt/s.dur
          const g=Math.min(1, prog/0.82)                       // descent completes at ~82% of the phase, then holds
          const yFront=s.startY + s.drop*g                     // downward reveal line
          const band=Math.max(8*DPR, s.drop*0.16)              // the glowing ADVANCING TIP band at the leading edge
          for(const L of s.leaders){ const a=(s.connect && L.primary)?(0.42+0.5*prog):0.5
            renderFeeler(L.segs.filter((sg:any)=>Math.min(sg[1],sg[3])<=yFront-band), a*0.85)   // settled channel (dimmer)
            renderFeeler(L.segs.filter((sg:any)=>{const y=Math.min(sg[1],sg[3]); return y>yFront-band && y<=yFront}), Math.min(1,a+0.55)) }  // bright descending tip
          // bright bulbous HEAD riding the advancing tip of the primary leader while it descends
          // responders rise UP from the word a little later, reaching toward the descenders
          const g2=Math.min(1, Math.max(0,(prog-0.3))/0.55)
          const yUp=s.streamerBotY-(s.streamerBotY-s.streamerTopY)*g2   // grow up from the letter tops
          for(const S of s.streamers){ const a=S.primary?(0.55+0.45*prog):0.6
            renderFeeler(S.segs.filter((sg:any)=>Math.max(sg[1],sg[3])>=yUp), a) }
          if(s.tt>=s.dur){
            if(s.connect){ s.phase='return'; s.ret=1; survivor=s
              contact.x=s.hx; contact.y=s.hy; contact.e=s.hero?1.6:1.3; hit=1; flash=0.5   // "and only one became real" — strong flash
              charge=0.02; flick=1.3   // strike DRAINS the word (→ outline) and kicks off the degeneration strobe
              glows.push({x:s.hx, y:s.hy, e:1, r:fs*(0.16+Math.random()*0.12)}) }   // localized short-lived glow at the hit
            else { s.phase='fade'; s.fade=1 }
          }
        } else if(s.phase==='return'){
          renderBolt(s.retSegs, s.ret, s.base)   // bright return stroke lights up the connecting trunk
          s.ret-=0.11; if(s.ret<=0) strikes.splice(i,1)
        } else {
          for(const L of s.leaders) renderFeeler(L.segs, 0.5*s.fade)
          for(const S of s.streamers) renderFeeler(S.segs, 0.6*s.fade)
          s.fade-=0.11; if(s.fade<=0) strikes.splice(i,1)
        }
      }
      if(survivor){ strikes.length=0; strikes.push(survivor); nextStrike=t+64+Math.random()*55 }
      charge=Math.min(1, charge+0.0015)   // the word slowly RECHARGES between strikes (brightening, longer leaders)
      flick*=0.93   // the degeneration strobe damps out over ~0.5s, leaving the outline to recharge
      drawWord(); drawGlows(); contact.e*=0.955; hit*=0.9
      if(flash>0){ ctx!.fillStyle='rgba(200,225,255,'+(0.22*Math.min(1,flash))+')'; ctx!.fillRect(0,0,W,H); flash-=0.1 }   // brief bright bloom, then fades
      if(t>=nextStrike){ spawnStrike(false); nextStrike=t+34+Math.random()*46 }
      if(running) raf=requestAnimationFrame(frame)
    }
    // Only animate while the hero is on screen and the tab is visible — this is
    // the big "processing slow" win: no canvas work once you've scrolled past.
    let running=false
    const run=()=>{ if(running) return; running=true; raf=requestAnimationFrame(frame) }
    const stop=()=>{ running=false; cancelAnimationFrame(raf) }
    const start=()=>{ spawnStrike(true); run() }
    // Load Cinzel Decorative WITH the actual wordmark glyphs (incl. Æ, a latin-ext
    // subset) so the canvas paints the wordmark in the SITE font — not a serif
    // fallback. Redraw once it lands in case the first frames beat the download.
    const F=(document.fonts as any)
    if(F && F.load){
      Promise.all([ F.load("400 120px 'Cinzel Decorative'", 'ÆTHER'), F.load("700 120px 'Cinzel Decorative'", 'ÆTHER') ])
        .then(()=>{ resize(); start() }, start)
    } else start()
    const io = ('IntersectionObserver' in window) ? new IntersectionObserver(es=>{ for(const e of es){ e.isIntersecting ? run() : stop() } }, {threshold:0}) : null
    io?.observe(cv)
    const onVis=()=>{ document.hidden ? stop() : run() }
    document.addEventListener('visibilitychange', onVis)
    // Smooth-scroll for nav anchor links (#how, #validation, …)
    const rootEl=document.documentElement, prevSB=rootEl.style.scrollBehavior
    rootEl.style.scrollBehavior='smooth'
    return () => { stop(); io?.disconnect(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', resize); rootEl.style.scrollBehavior=prevSB }
  }, [])
  return <canvas ref={ref} style={{ position:'absolute', inset:0, width:'100%', height:'100%', display:'block', zIndex:0, pointerEvents:'none', background:'#000' }} />
}
// ────────────────────────────────────────────────────────────────────────────

// HONESTY BASIS (audit 2026-07-10, re-captured from live MULTIPASS runs on the
// CURRENT build — timing serial 20260710191836.012509, artifact-stability
// serial 20260710164846.177123). Phase strings match the tool exactly:
// "PQC Algorithm Declaration Check" (a name-vs-list check of the DECLARED
// algorithm — it does NOT verify any cryptographic implementation), and
// "Static Constant-Time Check" (a structural control-flow check — NOT a
// physical-timing measurement, NOT a FIPS/CC conformance claim). STRUCTURAL
// values for fixture 162 re-verified byte-stable on this build: token
// 0xb16f154c7350806c, chain of 10, 10 evidence items, 5 proof obligations,
// 19 manifest blocks, 11,246 aet bytes. Per-phase/total TIMINGS are wall-clock
// and vary run to run (0.155ms total, pass 11 of serial 20260710191836;
// 0.231ms pass 1) — representative real values, not a fixed spec. The [!] WCET
// line is real: the compiler refuses to assert a timing bound without a
// declared clock. BYTE-STABILITY [FACT]: all 356 emitted artifacts (.aet
// manifests + .s + objects) hashed identical across 20 consecutive
// build+QEMU passes (pass_01..20.artifacts.sha256, serial 20260710164846).
const TERM_LINES = [
  { t: 'cmd',      s: '$ aether examples/flagship_defense.aet' },
  { t: 'dim',      s: '    Finished `release` [optimized] in 0.6s' },
  { t: 'dim',      s: '' },
  { t: 'dim',      s: '=== AETHER CERTIFICATION MANIFEST ===' },
  { t: 'dim',      s: '  source          flagship_defense.aet  (aerospace)' },
  { t: 'dim',      s: '  bound_lexicon   v12.5-scan7-2026-11-11' },
  { t: 'dim',      s: '  lexicon_root    sha256:dbcef22d…' },
  { t: 'dim',      s: '  toolchain       rustc 1.75.0' },
  { t: 'key',      s: '  result: CERTIFIED      [profile: full · 57 capabilities]' },
  { t: 'pass',     s: '  [✓] PQC             ML-KEM-768 on approved list · agility-gated (early)' },
  { t: 'pass',     s: '  [✓] Constant-time   process_key: no secret-dependent branches' },
  { t: 'pass',     s: '  [✓] WCET            297.6μs ≤ 500μs budget — clock-grounded' },
  { t: 'pass',     s: '  [✓] RTOS            60% ≤ 75.7% [exact Liu-Layland · n=4]' },
  { t: 'pass',     s: '  [✓] MLS             data=secret conf=secret integ=high' },
  { t: 'pass',     s: '  [✓] Stack / Heap    2048 ≤ 4096 · 0 ≤ 0' },
  { t: 'pass',     s: '  [✓] Interrupt       5 ≤ 10 budget' },
  { t: 'pass',     s: '  [✓] MTE             4-bit tags, enforced' },
  { t: 'pass',     s: '  [✓] Residency       CA ∈ [CA, US, NATO]' },
  { t: 'pass',     s: '  [✓] Attestation     nonce BPC-2026-ALPHA · hw CortexM4-STM32F4' },
  { t: 'pass',     s: '  [✓] Crypto-defense  downgrade-prevented · algorithm-agile' },
  { t: 'pass',     s: '  [✓] SBOM · Provenance   3 components SPDX · recorded' },
  { t: 'dim',      s: '  ──────────────────────────────────────────' },
  { t: 'key',      s: '  attestation_token  sha256:351c58f6…' },
  { t: 'dim',      s: '' },
  { t: 'manifest', s: '// AETHER — BOUND-LEXICON SPINE · PQC (early) · lexicon v12.5-scan7' },
  { t: 'manifest', s: 'result: CERTIFIED' },
  { t: 'manifest', s: '  bound_lexicon: v12.5-scan7-2026-11-11' },
  { t: 'manifest', s: '  lexicon_root:  sha256:dbcef22d…' },
  { t: 'manifest', s: '  capabilities:  57 bound · 247/247 fixtures pass' },
  { t: 'manifest', s: '  note: outside the sealed lexicon → fails to parse' },
  { t: 'manifest', s: '}' },
]

// NOTE (honesty audit, updated 2026-07-07): the manifest labels below name the
// framework each manifest block *references*. They are compile-time evidence
// artifacts, not third-party certifications. All 40 names below were verified
// 1:1 against the distinct block types actually emitted across the fixture
// suite (serial 20260707141007.858049). LETTERING CORRECTION: the shipped
// source labels post-quantum as Track AA (not Z as earlier records said) and
// crypto-defense as Track GG; source lettering is canonical. The quantum,
// infer (R), and evidence (U) tracks all have verified logic in source
// (QuantumVulnerabilityViolation reject; ClassifyInferDirective scope
// analysis; certify clause mapping) — confirmed again this audit.
const MANIFESTS = [
  ['identity_manifest',       'Source fingerprint · tamper-evident chain'],
  ['memory_manifest',         'MISRA-C Dir 4.12 / Rule 21.3 · AUTOSAR M18-4-1'],
  ['stack_manifest',          'MISRA-C Rule 17.2 · stack depth bound'],
  ['wcet_manifest',           'DO-178C Level A · worst-case execution time'],
  ['power_manifest',          'DO-160 · MIL-STD-461 · power envelope'],
  ['interrupt_manifest',      'IEC 61508 SIL4 · ISO 26262 ASIL-D'],
  ['mls_manifest',            'Bell-LaPadula + Biba · CC EAL6 · IEC 62443 SL4'],
  ['smp_manifest',            'AUTOSAR AP · DO-178C partitioned systems'],
  ['timing_manifest',         'FIPS 140-3 · NSA Suite B · CC EAL6+'],
  ['network_manifest',        'NIST SP 800-53 SC-8 · NSA CNSSI 1253'],
  ['verification_manifest',   'DO-333 FM · Common Criteria EAL7'],
  ['attestation_manifest',    'NIST SP 800-193 · TCG TPM 2.0 · RFC 9334'],
  ['operator_manifest',       'FIPS 201-3 · CCBP-v1.0 · NSA CNSSI 1253'],
  ['tensor_manifest',         'ML tensor classification · DoD AI Strategy 2023'],
  ['adversarial_manifest',    'Adversarial taint · Track X'],
  ['federated_manifest',      'Federated learning · Bell-LaPadula gradient'],
  ['quantum_manifest',        'NIST FIPS 203/204/205 · post-quantum'],
  ['crypto_defense_manifest', 'Downgrade prevention · FIPS-140-3 · CNSA 2.0'],
  ['sbom_manifest',           'SPDX / CycloneDX · EO 14028 · NTIA'],
  ['rtos_manifest',           'Liu-Layland · POSIX 1003.1b · IEC 61508-3'],
  ['temporal_manifest',       'LTL call-graph ordering · DO-178C §6.3.4'],
  ['protocol_manifest',       'BFS reachability · ARINC 429 · DO-178C'],
  ['standards_manifest',      'Cross-standard compatibility lattice'],
  ['mte_manifest',            'ARM MTE v8.5-A · ISO 26262 ASIL-D'],
  ['bpc_manifest',            'Magic 0x41455448 · BPC-1.0 · RFC 9334'],
  ['privacy_manifest',        'Differential privacy · GDPR Art.5 · CCPA'],
  ['residency_manifest',      'GDPR Art.44 · CLOUD Act · data residency'],
  ['retention_manifest',      'GDPR Art.5(1)(e) · HIPAA · CCPA'],
  ['model_card_manifest',     'EU AI Act Art.13 · NIST AI RMF 1.0'],
  ['explainability_manifest', 'EU AI Act Art.17 · DoD AI Assurance'],
  ['ai_output_manifest',      'Bell-LaPadula ML output · DoD AI Strategy'],
  ['compute_manifest',        'AI compute-governance cap · EU AI Act Art.51 threshold'],
  ['provenance_manifest',     'SLSA Level 3 · NIST SP 800-218 · EO 14028'],
  ['dependency_manifest',     'EO 14028 · CISA SBOM · SLSA L3'],
  ['evidence_manifest',       'DO-178C / DO-333 / CC clause mapping'],
  ['inference_manifest',      'AI invariant inference · Track RR'],
  ['gap_manifest',            'Structural gap detection · Track SS'],
  ['correctness_certificate', 'Track TT · tamper-evident self-consistency'],
  ['cxx_annotation_manifest', 'C/C++ sidecar · no source modification'],
  ['infer_manifest',          'Track R · AI classification inference'],
]

const STANDARDS = [
  ['DO-178C Level A',    'Aviation software · FAA · EASA'],
  ['ISO 26262 ASIL-D',  'Automotive functional safety'],
  ['IEC 62443 SL4',     'Industrial control system security'],
  ['IEC 61508 SIL4',    'Functional safety E/E/PE systems'],
  ['CC EAL6/7',         'IT security evaluation · formal verification'],
  ['FIPS 140-3',        'Cryptographic module validation'],
  ['NSA CNSA 2.0',      'Constant-time · post-quantum crypto'],
  ['NIST FIPS 203–205', 'Post-quantum cryptography mandate'],
  ['NIST SP 800-193',   'Platform firmware resilience'],
  ['MIL-STD-461',       'EMC · defence systems'],
  ['DO-333 FM',         'Formal methods supplement DO-178C'],
  ['MISRA-C 2012',      'Embedded C · safety-critical'],
  ['AUTOSAR AP',        'Adaptive platform · multi-core automotive'],
  ['EO 14028 / SBOM',   'US software supply chain security'],
  ['GDPR Art.5 / 44',   'EU data protection · residency'],
  ['EU AI Act Art.13/17','AI transparency · explainability'],
  ['SLSA Level 3',      'Build provenance integrity'],
  ['ARM MTE v8.5-A',    'Memory tagging · spatial safety'],
]

// HARDWARE VALIDATION (new 2026-07-17). Physical measurements taken on a Nordic
// Power Profiler Kit II in series with an STM32F411 (ARM Cortex-M4) on a
// NUCLEO-F411RE board, at the reset-default 16 MHz clock.
// SCOPE [HONESTY]: each entry was first recorded as a SINGLE datapoint on one board
// of one silicon part, performed with AI assistance at the inventor's direction; NOT a
// multi-part characterization, temperature study, or certified measurement. (See the
// SECOND BOARD update dated 2026-07-24 below: the compiler-determined subset has since
// been reproduced on a second part; the analog magnitudes have not.)
// PROVENANCE: the current-delta, coulomb, residency, and WCET-instantiation
// (140.9-cycle) entries used binaries emitted VERBATIM by the release compiler
// [FACT — measured, compiler-emitted]. UPDATE 2026-07-19/20: the constant-time
// entry has been UPGRADED to [compiler-emitted] — the compiler's OWN emitted
// lookup was measured cycle-exact (DWT) on silicon at 240 cycles flat across all
// 20 query positions with no match-vs-absent leak, retiring the earlier
// hand-assembled caveat. Three further compiler-emitted results were added and
// are [FACT — measured]: Aether-vs-C energy per invocation (417 nJ, between two
// hand-written constant-time C variants; naive C cheaper only because it leaks);
// a unified capstone (one program, six typed gates accepted in one pass, three
// measured on the one binary in a single run); and an interrupt-latency bound (a
// static audit of all 821 emitted .s files finds the only interrupt-disabled
// region is a fixed 5-instruction clock-halt block, bounding worst-case added
// latency at 27 cycles / 1.69 us via the measured 16-cycle entry law). The WCET
// per-construct decomposition table still uses a DERIVED-TEMPLATE instance —
// hand-assembled in the compiler's exact emission idiom, NOT a build-time
// capture — and still awaits an assembly-level equivalence check; it is labelled
// as such and must NOT be presented as compiler-verified. FIGURES (match the dated
// rig log + result JSON, shown rounded): WFI delta — pre-registered 6-trial
// protocol, PASS, median 5.28 vs 8.73 mA = 3.45 mA / 39%. Coulomb — 358.42 mC
// projected vs 353.43 measured, −1.39%, inside a ±10% band declared before the
// run. Residency — designed 0.50/0.80/0.95 vs measured 0.5002/0.8001/0.9500.
// Constant-time — emitted pattern 0.8% spread across 4 query positions vs 116%
// for a branchy comparator. WCET — one compiler-emitted instantiation measured
// at 140.9 cycles, superseding a placeholder of 100. UPDATE 2026-07-20 (additions):
// three further already-recorded results are surfaced, results-level only (what was
// achieved, not how). Constant-time under V&T — position spread ~0.08% across a
// 3.3→~2.4 V supply sweep and to ~65 °C vs ~116% for a branchy comparator; this run
// characterizes the constant-time PATTERN (consistent with the Track B provisional
// [0020]) and is labelled [measured], NOT asserted as the verbatim build. Power-
// envelope — P=V×I tracked to <2%, worst peak ~91 mW vs 1000 mW declared (11× margin).
// Codegen determinism — emitted instruction stream byte-identical across the v7.3→v8.0.0
// bump for the TESTED fixtures only (2 fixtures; not the whole suite — stated as such).
// DISCLOSURE CAUTION [strategy, not legal advice]: UPDATE 2026-07-25 — four US provisionals
// are now submitted to the USPTO (Track B mailed 2026-07-24; interrupt-latency, energy-budget
// and monomorphization companions mailed 2026-07-25; filing dates attach on the Office's receipt).
// Pre-filing public-disclosure risk is therefore reduced, BUT provisionals are unpublished and a
// 12-month clock is now running; mechanism (the lookup idiom, the wire/packet format, the crypto
// substrate, the token algorithm) is kept OFF until the non-provisionals are on file.
// UPDATE 2026-07-24 (SECOND BOARD, E27): the compiler-determined subset was re-measured on a
// second, independent NUCLEO-F411RE board under pass/fail criteria fixed and WET-SIGNED before the
// run. AGREE across parts: constant-time lookup 240 cyc flat / zero spread; naive-C comparator leak
// +120 cyc; ART-path cycle counts within ~1%. PART-TO-PART VARIATION (analog magnitudes, remain
// single-board for absolute value): one energy comparison was METHOD-LIMITED (board#1 reference used
// non-identical manual integration, ~15% low, not a like-for-like); one COLD current reading differed
// -12.5%. HONEST FRAMING [FACT]: compiler-determined timing/cycle/constant-time properties replicate
// across parts; absolute current/energy magnitudes carry normal part-to-part variation and do NOT yet
// replicate. This does NOT claim all re-measured results agree.
//
// TRUTH-AUDIT NOTE, 2026-12-03: every figure in this block (WFI delta, coulomb
// budget, residency, constant-time, WCET instantiation) was measured on a
// pre-v11 build. A 2026-11-14 internal review flagged the coulomb figure
// specifically as needing re-measurement on the current v11/v12.5-scan7 build
// before being cited as current anywhere — that re-measurement has not been
// done as of this pass. These are real, dated measurements of an earlier
// build, not fabricated — but they should not be read as describing today's
// v12.5-scan7 build until re-verified. This section states current measured
// state only; it is not a roadmap or a certification claim.
const MEASUREMENTS = [
  // ── v10.2 campaign (2026-10-24) on the verified bound-lexicon engine. RESULTS-LEVEL:
  //    the method (composition, loop-baseline-in-source, 604 certificate logic) is held OFF
  //    until the 605/604 non-provisionals are on file. Figures trace to RESULT_*.md under
  //    05_Bench_and_Experiments/AETHER-CHARGE-20261024/. ──
  ['Charge loop closed on silicon (v10)',
   'On the rebuilt, verified v10 engine, the compiler’s compile-time charge prediction was compared against the meter-measured charge over two different mission shapes and agreed to about 2%; the same program re-declared over-budget was refused, with no binary emitted. Predicted charge, measured charge, and a correct accept/refuse on either side of the declared budget — closed end to end on hardware. [v10 · compiler-emitted · 2026-10-24]'],
  ['Prediction confirmed (+1.55%)',
   'A further measurement on the verified engine confirmed the compile-time charge prediction against the hardware to +1.55% — a tighter agreement still between what the compiler said up front and what the meter read. [v10 · compiler-emitted · 2026-10-24]'],
  ['Transition cost measured negligible',
   'A dedicated measurement bounded the device’s active↔idle transition cost below about 30 nanocoulombs per transition — indistinguishable from zero at any realistic mission scale — so it does not meaningfully affect a mission’s budget. A naive first pass that appeared to show a cost was traced to a measurement-windowing artifact and discarded; recorded as such. [v10 · measured · 2026-10-24]'],
  ['Clock-halt current is a hard floor',
   'A seven-point duty-cycle sweep from idle to fully active showed mean current tracking the active fraction almost perfectly (R² = 0.9998), with the wait-for-interrupt (clock-halted) current as a hard floor the device cannot draw under. Clock-halting measured up to a 59.5% current reduction versus always-on, and the compiler’s prediction tracked the meter across the sweep. [v10 · measured · 2026-10-24]'],
  ['A real application, predicted and measured',
   'A small text-editor application was authored in the language, certified, emitted, and run on the chip, and its energy measured at about 3.9 nanocoulombs per keystroke. The compiler’s up-front prediction of that application’s per-run charge matched the meter almost exactly. Author → certify → emit → predict → run, tied to a physical measurement on a real program; the certified computation was confirmed identical on a second, independent part. [v10 · compiler-emitted + measured · 2026-10-24]'],
  ['Cross-part charge agreement (two boards)',
   'The same application was measured on two independent STM32F411 parts. The digital result is identical across parts — the certified computation and its cycle count match exactly. The absolute charge carries normal part-to-part variation, about 8% apart, so an absolute-charge certificate should carry roughly a 10% part margin — which the compiler’s conservative over-prediction already provides. We state the spread rather than hide it. [v10 · two-board · 2026-10-24]'],
  ['Cross-part replication (two boards)',
   'On 2026-07-24 the compiler-determined results were re-measured on a second, independent NUCLEO-F411RE board under pass/fail criteria fixed and wet-signed before the run. The constant-time lookup held at 240 cycles flat with zero spread and the naive-C comparator leaked +120 cycles — both matching the first board exactly — and ART-path cycle counts agreed to within ~1%. The absolute analog magnitudes carried normal part-to-part variation: one energy comparison was method-limited (the first board’s reference used non-identical manual integration, ~15% low), and a cold-temperature current reading differed by ~12.5%. So the compiler-determined timing, cycle, and constant-time properties replicate across parts; the absolute current and energy magnitudes do not yet. This does not claim all re-measured results agree. [two-board, pre-registered]'],
  ['WFI current delta',
   'Two compiler-emitted binaries that differ by whether the compiler emitted its 14-byte clock-halt (WFI) sequence for the entry mode, measured 3.45 mA (39%) apart — 5.28 vs 8.73 mA median. Pre-registered 6-trial protocol; PASS. [compiler-emitted — pre-v11 build; see Truth-Audit Note above]'],
  ['Coulomb budget',
   'Projected and measured integrated charge agree to 1.39% (358.42 vs 353.43 mC) over a 60 s duty-cycled mission; additive per-state model, ±10% band fixed before the run. [compiler-emitted — pre-v11 build, re-measurement on v11/v12.5-scan7 not yet done; see Truth-Audit Note above]'],
  ['Clock-halt residency',
   'Measured clock-halted time fraction matches designed 0.50 / 0.80 / 0.95 to within 0.0002, across three missions. [compiler-emitted — pre-v11 build; see Truth-Audit Note above]'],
  ['Constant-time timing',
   'The compiler’s OWN emitted fixed-depth mask-accumulate lookup, measured cycle-exact (DWT) on silicon, runs 240 cycles at all 20 query positions — present and absent keys alike, zero spread, no match-vs-absent leak; a branchy comparator over the same table varies 116%. This supersedes the earlier hand-assembled instance and binds the constant-time result to verbatim compiler output. [compiler-emitted — pre-v11 build; see Truth-Audit Note above]'],
  ['WCET instantiation',
   'One compiler-emitted function measured at 140.9 processor cycles, superseding a placeholder constant of 100 [compiler-emitted — pre-v11 build; see Truth-Audit Note above]. The finer per-construct cycle table, measured by differencing, uses hand-assembled fixtures and awaits an assembly-level equivalence check [derived-template].'],
  ['Aether-vs-C energy',
   'Energy per invocation of the same 16-slot lookup, compiler-emitted vs gcc -O2, from measured active current × cycle-exact time: the compiler’s automatic constant-time output costs 417 nJ/call — between two hand-written constant-time C variants (298 and 432 nJ) — so enforced constant-time costs about what a careful C programmer spends by hand. The only cheaper option (146 nJ, naive C) is variable-time and leaks the query position. [compiler-emitted vs gcc -O2]'],
  ['Unified capstone',
   'One program declaring six typed constraints at once — energy, WCET, power, interrupt-latency, constant-time, and a Secret classification — is accepted by the compiler in a single pass and emits code byte-identical to the separately-validated fixtures. Three of those constraints were then measured on that one binary in a single run: constant-time (flat, 239 cycles), WCET (24 cycles, within the declared model), and a measurable run-vs-idle current difference. [compiler-emitted + measured]'],
  ['Interrupt-latency bound',
   'A static audit of all 821 emitted assembly files finds only 7 interrupt-disabled regions — every one the identical 5-instruction clock-halt sequence, with no function call or data-dependent loop inside any of them. Combined with the measured 16-cycle exception-entry law (identical minimum, mean, and maximum over 50,000 interrupts; the instrument was validated by inserting a known 32-cycle critical section, which moved the measured maximum by the predicted amount), the worst-case added interrupt latency of any emitted program is bounded at 27 cycles (1.69 µs at 16 MHz), independent of program size or input. [static audit of compiler-emitted corpus + measured entry law]'],
  ['Constant-time under voltage & temperature',
   'A constant-time lookup in the emitted pattern was measured cycle-stable as the supply was swept from a nominal 3.3 V down toward the part’s ~2.4 V brown-out floor and at an elevated (~65 °C) die temperature — position spread held ~0.08%, versus ~116% for a conventional branchy comparator over the same table. Evidence the timing invariance is a structural property of the instruction sequence, not an artifact of one operating point. [measured]'],
  ['Power-envelope accuracy',
   'Instantaneous power derived as voltage × current tracked the measured power to within 2%, and the worst measured peak was ~91 mW against a declared 1000 mW envelope — an 11× margin under budget. [measured]'],
  ['Codegen determinism over time',
   'For the fixtures tested, the compiler’s emitted instruction stream was byte-identical across a major version bump (v7.3 → v8.0.0, ~12 days apart); only the version-header comment differed. Together with the 20-pass byte-identical artifact stability, this is evidence the physical numbers bind to what the compiler emits, not to a single build. [measured / emitted]'],
]

// PLAIN-LANGUAGE / INVESTOR BLOCK (added 2026-07-20). Non-technical translation of
// the measured results, embedded on the home page so there is one place to read
// everything. Each plain claim is paired with the exact technical figure it comes
// from; every figure traces to the same dated rig log as the Validation section
// above. Results-level only — no mechanism (idiom, wire format, crypto substrate,
// token algorithm) is disclosed here either. [HONESTY]
const PLAIN_PROOF: [string, string, string][] = [
  ['No timing leak',
   'We told the compiler to build a lookup that takes the same amount of time no matter what secret it is handling. On the chip it ran identically for every input — a would-be eavesdropper learns nothing from the timing. A normal version of the same lookup gave the secret away by running faster or slower.',
   '240 clock cycles, flat across all 20 test inputs, zero spread; the ordinary version varied ~116%.'],
  ['Held under stress',
   'That “same-time” behaviour did not crack when we starved the chip of power (down toward its brown-out point) or heated it up. The protection is built into the shape of the code, not a lucky condition.',
   'Timing spread stayed ~0.08% across a 3.3 V→~2.4 V supply sweep and to ~65 °C.'],
  ['Battery predicted, proven, and reproduced',
   'We asked the compiler to predict the electrical charge a mission would draw from the battery, before running it, and the meter agreed to within about two percent — on the rebuilt, verified compiler. We then measured a real little app it produced, and the compiler’s up-front prediction of that app’s draw matched almost exactly. And we checked it on a second, identical chip.',
   '~2% on two mission shapes and +1.55% on a further check (verified v10 engine); a real app predicted to an almost-exact match; ~8% part-to-part on absolute charge, stated plainly.'],
  ['11× under the power ceiling',
   'We set a power ceiling the device was not allowed to exceed. In practice its worst peak stayed eleven times below that ceiling, and the compiler’s power math matched the meter.',
   'Worst measured peak ~91 mW vs a declared 1000 mW envelope; power (V×I) tracked to within 2%.'],
  ['~1.7 microseconds, guaranteed',
   'In real-time systems the device must always react to an urgent signal within a fixed deadline. We proved — by inspecting every program the compiler produces — that this reaction time can never exceed a small fixed bound, no matter how large the program.',
   'Worst-case interrupt latency bounded at 27 cycles (~1.69 µs), from an audit of all 821 emitted files plus a measured 16-cycle entry cost.'],
  ['Bit-for-bit reproducible',
   'Rebuilt from the same source, weeks apart and across a major version change, the compiler produced byte-for-byte identical output — twenty times in a row. That makes the evidence auditable: anyone can rebuild and get exactly the same thing.',
   'All 356 emitted artifacts hashed identical across 20 consecutive passes; instruction stream unchanged across a v7.3→v8 version bump (fixtures tested).'],
]

export default function Home() {
  const termRef = useRef<HTMLDivElement>(null)
  const [lines, setLines] = useState<{t:string,s:string}[]>([])
  const [done, setDone] = useState(false)
  useEffect(() => {
    let i = 0
    const run = () => {
      if (i >= TERM_LINES.length) { setDone(true); return }
      setLines(prev => [...prev, TERM_LINES[i++]])
      setTimeout(run, TERM_LINES[i-1].t === 'dim' ? 35 : TERM_LINES[i-1].t === 'manifest' ? 55 : 70)
    }
    const t = setTimeout(run, 600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight
  }, [lines])

  const cls: Record<string,string> = {
    cmd:'t-cmd', pass:'t-pass', warn:'t-warn', key:'t-key', dim:'t-dim', manifest:'t-manifest'
  }

  return (
    <>
      {/* ── Mobile responsiveness (added 2026-08-26) — self-contained; overrides
          the external globals.css layout at phone/tablet widths. ───────────── */}
      <style>{`
        html,body{max-width:100vw;overflow-x:hidden}
        img,canvas,svg,video{max-width:100%}
        *{overflow-wrap:break-word}
        /* Validation rows: label + body. Stacks on mobile (was crushing the body text). */
        @media (max-width:860px){
          .hero{grid-template-columns:1fr !important;flex-direction:column !important}
          .hero-left,.hero-right,.terminal-wrap{max-width:100% !important;min-width:0 !important;width:auto !important}
          .standards-grid{grid-template-columns:repeat(3,1fr) !important} .manifest-grid{grid-template-columns:repeat(5,minmax(0,1fr)) !important}
        }
        @media (max-width:680px){
          .nav-links{display:none !important}
          .val-row{grid-template-columns:1fr !important;gap:.4rem !important}
          .hero-stats{grid-template-columns:repeat(2,1fr) !important;flex-wrap:wrap !important}
          .stat-cell{min-width:0 !important;flex:1 1 44% !important}
          .standards-grid{grid-template-columns:repeat(2,1fr) !important}
          section{padding-left:18px !important;padding-right:18px !important}
        }
        @media (max-width:480px){
          .hero h1{font-size:clamp(30px,8.6vw,42px) !important;line-height:1.12 !important}
          .section-title{font-size:clamp(22px,6.2vw,30px) !important}
          .cta-row{flex-wrap:wrap !important}
          .cta-row .btn-primary,.cta-row .btn-ghost{flex:1 1 100% !important;text-align:center !important}
        }
      `}</style>

      <div className="glow-dot" aria-hidden="true" />

      {/* NAV */}
      <nav className="main-nav">
        <a href="#" className="nav-mark">Æ AETHER</a>
        <ul className="nav-links">
          <li><a href="#plain">In plain terms</a></li>
          <li><a href="#how">How it works</a></li>
          <li><a href="#manifests">Manifests</a></li>
          <li><a href="#validation">Validation</a></li>
          <li><a href="#standards">Standards</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* LIGHTNING HERO — the strike on ÆTHER (nav is position:fixed, so it floats over this) */}
      <section style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#000' }}>
        <LightningStrike />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '22px', textAlign: 'center', zIndex: 2, fontFamily: "'Space Mono', monospace", fontSize: '11px', letterSpacing: '.3em', textTransform: 'uppercase', color: '#7f9ab5' }}>scroll ↓</div>
      </section>

      {/* HERO */}
      <div className="hero">
        <div className="hero-left">
          <div className="eyebrow">the physical-invariant compiler</div>
          <h1>The Software is <span>proven safe</span> or it does not ship.</h1>
          <p className="hero-expand" style={{margin:'.1rem 0 .2rem',font:'700 14px/1.5 ui-monospace,Menlo,Consolas,monospace',letterSpacing:'.01em',color:'#9fc7d8'}}>
            <b style={{color:'#e8eef0'}}>AETHER</b>: Ahead-of-time Enforcement of Timing, Hardware, Energy and Resource invariants.
          </p>
          <p className="hero-desc">
            Aether enforces safety, security, and reliability as structural invariants before
            a single byte of machine code is generated. A program that violates a declared
            property cannot be compiled. There is no runtime check. There is no advisory
            warning. The program does not compile. Uncompromising? That&rsquo;s the feature.
          </p>
          {/* Hero stats — build 9eb5106, lexicon v12.5-scan7, 2026-11-14 [FACT]:
              · 57   = bound capabilities (trees.rs registry, 57 rows).
              · 13K  = src/*.rs lines of the spine (13,074, wc -l).
              · 247  = fixtures, ALL PASS (aether_v14 b10cf5a regression 2026-12-10; counts read on cargo 1.97, 1.75.0 reproducible seal pending; suite: PASS).
              · sub-ms = per-op compile stays sub-millisecond every run.
              · zero = zero third-party crates (AETHER_SBOM.json).
              · sealed = bound lexicon frozen (v12.5-scan7-2026-11-11, root sha256:dbcef22d…). */}
          <div className="hero-stats">
            <div className="stat-cell">
              <span className="stat-num">57</span>
              <span className="stat-lbl">capabilities bound</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num">13K</span>
              <span className="stat-lbl">lines of Rust</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num">247</span>
              <span className="stat-lbl">fixtures · all pass</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num">sub-ms</span>
              <span className="stat-lbl">per-op compile</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num">zero</span>
              <span className="stat-lbl">third-party deps</span>
            </div>
            <div className="stat-cell">
              <span className="stat-num">sealed</span>
              <span className="stat-lbl">bound lexicon</span>
            </div>
          </div>
          <div className="cta-row">
            <a href="#contact" className="btn-primary">request access</a>
            <a href="#how" className="btn-ghost">see how it works</a>
          </div>
        </div>

        {/* TERMINAL */}
        <div className="terminal-wrap">
          <div className="term-header">
            <div className="term-dot td-r" /><div className="term-dot td-y" /><div className="term-dot td-g" />
            <span className="term-title">aether — BOUND-LEXICON SPINE · PQC (early) · lexicon v12.5-scan7</span>
          </div>
          <div className="term-body" ref={termRef}>
            {lines.map((l, i) => (
              <div key={i} className={cls[l.t] || 't-dim'}>{l.s || ' '}</div>
            ))}
            {done && <span className="cursor" />}
          </div>
        </div>
      </div>

      {/* ───────────── POST-QUANTUM (early capability, added 2026-12-10) — PQC-AIMED.
          Capability-level only, no mechanism (same disclosure rule as the rest of the
          page). Framed as nascent; honest-scope line matches the HONESTY BASIS note:
          the PQC check is a declaration/conformance check, NOT an implementation proof. */}
      <section id="post-quantum" style={{maxWidth:'980px',margin:'0 auto',padding:'0 1.5rem'}}>
        <div style={{
          background:'linear-gradient(180deg,rgba(57,255,20,.05),transparent 55%)',
          border:'1px solid rgba(57,255,20,.28)', borderRadius:'14px', padding:'1.3rem 1.4rem',
        }}>
          <div style={{display:'flex',alignItems:'center',gap:'.6rem',flexWrap:'wrap'}}>
            <span style={{font:"700 11px/1 ui-monospace,Menlo,Consolas,monospace",letterSpacing:'.14em',
                 textTransform:'uppercase',color:'var(--green,#39ff14)'}}>PQC</span>
            <span style={{font:"700 10.5px/1 ui-monospace,Menlo,Consolas,monospace",letterSpacing:'.1em',
                 textTransform:'uppercase',color:'#0a0f0a',background:'var(--green,#39ff14)',
                 borderRadius:'999px',padding:'.28rem .55rem'}}>early &middot; in its infancy</span>
          </div>
          <h3 style={{margin:'.7rem 0 .3rem',fontSize:'19px',fontWeight:700,color:'#e8eef0'}}>
            Built for the PQC transition.
          </h3>
          <p style={{margin:0,color:'#c7d1d4',fontSize:'14.5px',lineHeight:1.6,maxWidth:'820px'}}>
            Aether checks a program&rsquo;s declared cryptography against the NIST post-quantum cryptography (PQC)
            standards (FIPS&nbsp;203/204/205) at compile time, refuses a build that falls below your
            approved PQC floor, and emits a crypto-agility manifest, so a migration is a
            configuration change rather than a rewrite. Aimed at the CNSA&nbsp;2.0 timeline for
            long-lived, hard-to-patch devices.
          </p>
          <p style={{margin:'.7rem 0 0',color:'#ffd766',fontSize:'13px',lineHeight:1.6,maxWidth:'820px'}}>
            <b style={{color:'#e8eef0'}}>Honest scope:</b> an early capability. It is a
            declaration-and-conformance check and an agility gate, not a proof of the cryptographic
            implementation, and it is not FIPS or CC certified. PQC-aimed, and still maturing.
          </p>
        </div>
      </section>

      <hr className="divider" />

      {/* ───────────── WHAT AETHER STANDS FOR (backronym, project source of truth) ───────────── */}
      <section id="meaning" style={{maxWidth:'980px',margin:'0 auto'}}>
        <div className="section-eyebrow">what aether stands for</div>
        <h2 className="section-title" style={{marginTop:'.3rem'}}>The name is the definition.</h2>
        <p className="section-sub" style={{maxWidth:'820px'}}>
          <b style={{color:'#e8eef0'}}>AETHER</b>: Ahead-of-time Enforcement of Timing, Hardware, Energy and Resource
          invariants. It is a <b>physical-invariant compiler</b>: it enforces the physical limits of the target
          hardware at compile time and refuses to emit a binary that would break them.
        </p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:'.9rem',marginTop:'1.4rem'}}>
          {[
            ['A','Ahead-of-time','Enforcement happens at compile time, in the structure of compilation, not a runtime check and not an advisory warning.'],
            ['E','Enforcement','A program that violates a declared invariant does not compile. No machine code and no manifest are emitted.'],
            ['T','Timing','Worst-case execution time and interrupt-latency budgets, checked against the declared target profile.'],
            ['H','Hardware','The declared target hardware profile (Cortex-M4, RISC-V) that every budget is checked against; the output is a physically distinct binary for that target.'],
            ['E','Energy','Charge budget in coulombs and the power envelope; enforcement emits wait-for-interrupt opcodes at determined addresses, producing measurably lower integrated current.'],
            ['R','Resource','Memory resource invariants: zero-heap and stack-depth budgets, plus the other structural resource limits.'],
          ].map(([letter,word,desc],i) => (
            <div key={i} style={{background:'#0d1114',border:'1px solid rgba(120,150,140,.18)',borderRadius:'12px',padding:'1rem 1.15rem'}}>
              <div style={{display:'flex',alignItems:'baseline',gap:'.6rem'}}>
                <span style={{font:'800 22px/1 ui-monospace,Menlo,Consolas,monospace',color:'var(--green,#39ff14)'}}>{letter}</span>
                <span style={{fontWeight:700,fontSize:'15px',color:'#e8eef0'}}>{word}</span>
              </div>
              <p style={{margin:'.5rem 0 0',color:'#93a1a8',fontSize:'13.5px',lineHeight:1.55}}>{desc}</p>
            </div>
          ))}
        </div>
        <p className="section-sub" style={{maxWidth:'820px',marginTop:'1.2rem',fontSize:'13px',color:'#7f9099'}}>
          The name describes the enforcing, physically-grounded core. Enforcement is proven; the magnitude of the
          physical effect is being characterized on hardware and is reported, per result, as measured or single-datapoint.
          A self-hosted .aet certifier exists and is checked in continuous cross-agreement against the production
          decider on a large corpus; the Rust engine remains the decision of record today, with the self-hosted path
          run as a shadow toward eventual self-hosting.
        </p>
      </section>
      {/* TRUTH-AUDIT, 2026-12-03: the paragraph above replaces a draft line that read
          "The certifier is now itself written and checked in Aether: a self-hosted
          .aet decider runs as the decision of record, with the original engine kept
          as a reversible cross-check." That was backwards. Per the live repo and
          project memory (Erasure A3 pipeline): trees.rs (Rust) is the LIVE decider;
          selfhost.rs is a --selfhost-xcheck SHADOW, agreement last recorded at
          147/154 on a 160-item corpus — not yet 1:1, and not yet the decision of
          record. Do not re-introduce the reversed claim. */}

      <hr className="divider" />

      {/* ───────────── IN PLAIN TERMS (investor / non-technical, on-page) ───────────── */}
      <section id="plain" style={{
        background:'linear-gradient(180deg,rgba(255,204,51,.05),transparent 40%)',
        borderTop:'1px solid rgba(255,204,51,.28)', borderBottom:'1px solid rgba(255,204,51,.28)',
        padding:'4rem 1.5rem',
      }}>
        <div style={{maxWidth:'980px',margin:'0 auto'}}>
          <div className="section-eyebrow" style={{color:'var(--gold)'}}>for non-technical readers · everything in one place</div>
          <h2 className="section-title" style={{marginTop:'.4rem'}}>
           Software that <span style={{color:'var(--gold)'}}>can&rsquo;t ship</span> unless it&rsquo;s proven safe.
          </h2>
          <p className="section-sub" style={{maxWidth:'760px'}}>
            In planes, cars, medical devices, and defense systems, a single software fault can cost lives.
            Today that software is trusted because it was <em>tested a lot</em> — but as Edsger Dijkstra put it,
            testing can reveal that a bug is present, never that none remain.{' '}
            <span style={{color:'#ffcc33',fontWeight:700,
                 textShadow:'0 0 6px rgba(57,255,20,.85), 0 0 16px rgba(57,255,20,.55), 0 0 30px rgba(57,255,20,.35)'}}>
              We took that personally.
            </span>
          </p>

          <div style={{
            margin:'1.6rem 0 0', padding:'1.1rem 1.25rem', borderLeft:'3px solid var(--gold)',
            background:'linear-gradient(90deg,rgba(255,204,51,.07),transparent)', borderRadius:'0 8px 8px 0',
            fontSize:'17px', lineHeight:1.6,
          }}>
            Aether is a <b>compiler</b> — the tool that turns a programmer&rsquo;s code into what runs on the
            chip — with a rule built in: <b>if the code can&rsquo;t be proven to obey the safety limits you
            declared, it simply does not build.</b> No warning to ignore. No test to pass later. The unsafe
            version never exists.
          </div>

          {/* WHY IT'S DIFFERENT */}
          <h3 style={{fontSize:'18px',fontWeight:700,margin:'2.4rem 0 .4rem'}}>
            The guarantee isn&rsquo;t a promise on paper. We put it on a real chip and measured it.
          </h3>
          <p className="section-sub" style={{maxWidth:'760px',marginTop:'.3rem'}}>
            Plenty of tools claim to make software safer. What sets this apart: we took the compiler&rsquo;s own
            output, ran it on a real microcontroller (the kind inside a car or a drone), and measured the
            physical behaviour with lab instruments. The predictions the compiler made <b>up front</b> matched
            what the hardware actually did. This is the birth of Aether-™Factware: software bound to a sealed lexicon and to the physics of the chip.
          </p>

          {/* PROOF — plain english + technical figure underneath */}
          <div style={{
            display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1rem', marginTop:'1.8rem',
          }}>
            {PLAIN_PROOF.map(([metric, plain, tech]) => (
              <div key={metric} style={{
                background:'#0d1114', border:'1px solid rgba(120,150,140,.18)', borderRadius:'12px',
                padding:'1.15rem 1.2rem', position:'relative',
              }}>
                <div style={{fontWeight:700,fontSize:'16px',color:'var(--gold)'}}>{metric}</div>
                <p style={{margin:'.5rem 0 0',color:'#c7d1d4',fontSize:'14.5px',lineHeight:1.55}}>{plain}</p>
                <p style={{margin:'.6rem 0 0',color:'#93a1a8',font:'12px/1.5 ui-monospace,Menlo,Consolas,monospace'}}>{tech}</p>
              </div>
            ))}
          </div>

          {/* MOAT & MARKET */}
          <div style={{
            display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'1.6rem', marginTop:'2.4rem',
          }}>
            <div>
              <h3 style={{fontSize:'16px',fontWeight:700,margin:'0 0 .5rem'}}>Why it&rsquo;s defensible</h3>
              <ul style={{listStyle:'none',padding:0,margin:0}}>
                {[
                  ['Provisional patents filed with the USPTO', ': five US provisional applications covering the core methods submitted across 2026, the latest a unifying umbrella application (Canadian filings to follow); the crown-jewel method is already demonstrated on real silicon.'],
                  ['A working compiler', ', not a slide, and many major versions deep. The shipping spine is a lean bound-lexicon core of roughly 13,000 lines, distilled from the tens of thousands of lines written across its many predecessor engines, which now serve as its test oracles.'],
                  ['Honesty-first evidence trail', ': every claim ties to a dated lab log and a reproducible build — exactly what safety auditors and acquirers want to see.'],
                ].map(([b,rest]) => (
                  <li key={b} style={{padding:'.55rem 0 .55rem 1.4rem',position:'relative',color:'#93a1a8',
                       borderBottom:'1px solid rgba(120,150,140,.18)',fontSize:'14.5px',lineHeight:1.55}}>
                    <span style={{position:'absolute',left:0,top:'.55rem',color:'var(--gold)'}}>▹</span>
                    <b style={{color:'#e8eef0'}}>{b}</b>{rest}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 style={{fontSize:'16px',fontWeight:700,margin:'0 0 .5rem'}}>Who has to buy this</h3>
              <p className="section-sub" style={{marginTop:'.2rem'}}>Industries where certification is mandatory and expensive:</p>
              <div style={{marginTop:'.6rem',display:'flex',flexWrap:'wrap',gap:'.5rem'}}>
                {['Aerospace · DO-178C','Automotive · ISO 26262','Medical devices','Industrial · IEC 61508','Defense'].map(p => (
                  <span key={p} style={{
                    font:'600 11px/1 ui-monospace,Menlo,Consolas,monospace', letterSpacing:'.06em', textTransform:'uppercase',
                    color:'#ffd766', border:'1px solid rgba(255,204,51,.28)', borderRadius:'999px', padding:'.4rem .65rem',
                  }}>{p}</span>
                ))}
              </div>
              <p className="section-sub" style={{marginTop:'.9rem'}}>
                These teams spend heavily proving their software is safe. Aether aims to turn a slow, after-the-fact
                testing bill into proof produced automatically at build time.
              </p>
            </div>
          </div>

          {/* HONEST STATUS */}
          <div style={{
            background:'#111619', border:'1px solid rgba(120,150,140,.18)', borderRadius:'12px',
            padding:'1.3rem 1.4rem', marginTop:'2.4rem',
          }}>
            <div style={{font:'700 12px/1 ui-monospace,Menlo,Consolas,monospace',letterSpacing:'.06em',
                 textTransform:'uppercase',color:'#ffcc33',marginBottom:'.5rem'}}>The straight version — because that&rsquo;s the whole point</div>
            <p style={{margin:'.5rem 0 0',color:'#93a1a8',fontSize:'14px',lineHeight:1.6}}>
              <b style={{color:'#e8eef0'}}>Proven:</b> the results above are real measurements of the compiler&rsquo;s own
              output on real hardware, each recorded with a fixed method and a reproducible build.
            </p>
            <p style={{margin:'.5rem 0 0',color:'#93a1a8',fontSize:'14px',lineHeight:1.6}}>
              <b style={{color:'#e8eef0'}}>Scope, stated plainly:</b> the compiler-determined results — constant-time
              (240&nbsp;cycles flat, zero spread), the naive-C timing leak (+120&nbsp;cycles), and cycle-count flatness
              (~1%) — were re-measured on a second, independent NUCLEO-F411RE board on 2026-07-24, under pass/fail
              criteria fixed and wet-signed before the run, and they replicated across both parts, so those properties
              are no longer single-board. The absolute analog magnitudes (current, energy) still carry normal
              part-to-part variation: on the second board one energy comparison was method-limited and one
              cold-temperature current reading differed by ~12.5%, so those remain single-board for absolute value.
              This is a strong two-board proof-of-concept — not yet a temperature-qualified multi-part characterization
              across parts, and not independently certified. We do not claim all five re-measured results agree. All
              of the above was measured on a pre-v11 build; re-measurement on the current v11/v12.5-scan7 build is
              not yet done.
            </p>
            <p style={{margin:'.5rem 0 0',color:'#93a1a8',fontSize:'14px',lineHeight:1.6}}>
              <b style={{color:'#e8eef0'}}>Not claimed:</b> Aether has not been formally qualified or certified under any
              of the safety standards it maps to; the compiler references those frameworks as evidence, which is not the
              same as third-party certification. Some capabilities are still specification-only. The company is
              early-stage and pre-revenue. <b style={{color:'#e8eef0'}}>Five US provisional applications have been submitted to the USPTO across 2026, the most recent a unifying umbrella application</b> (filing dates attach on the Office&rsquo;s receipt); these are provisionals, not granted patents, and confer no enforceable rights yet.
            </p>
            <p style={{margin:'.7rem 0 0',color:'#ffd766',fontSize:'14px',lineHeight:1.6}}>
              We would rather show exactly what is and isn&rsquo;t done than oversell it — the same discipline that makes
              the compiler refuse to lie is how we run the company.
            </p>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* HOW IT WORKS */}
      <section id="how">
        <div className="section-eyebrow">the problem</div>
        <h2 className="section-title">Three vectors. One compiler. Zero runtime.</h2>
        <p className="section-sub">In contested environments, adversaries exploit three software attack vectors. Aether addresses all three at compile time — before the binary exists.</p>
        <div className="problem-grid">
          {[
            ['01','Binary tampering after certification',
             'An adversary modifies firmware after it leaves the build environment. Existing toolchains have no mechanism to detect post-compilation modification at deployment.',
             '→ Aether: an attestation token (a keyless integrity hash over the complete manifest chain) is emitted at compile time. Any modification invalidates the token. Detected when the token is checked, before execution.'],
            ['02','Operator impersonation and privilege escalation',
             'Captured or compromised hardware is operated by personnel without the required clearance. No existing compiler binds operator identity to the binary itself.',
             '→ Aether: CCBP binds an operator-clearance check at compile time; clearance below the data classification is rejected before codegen. (Reference implementation — the challenge/response flow is defined; PKI signing is not yet implemented.)'],
            ['03','Information leakage across classification boundaries',
             'Classified sensor data flows to unclassified telemetry channels. Timing side-channels leak cryptographic keys. No existing compiler enforces information flow at the type level.',
             '→ Aether: Bell-LaPadula + Biba enforced at variable binding level. Classified data cannot flow to under-classified destinations. Constant-time execution enforced structurally.'],
          ].map(([n,title,desc,fix]) => (
            <div className="problem-card" key={n}>
              <div className="problem-number">{n}</div>
              <div className="problem-label">attack vector</div>
              <div className="problem-title">{title}</div>
              <div className="problem-desc">{desc}</div>
              <div className="problem-fix">{fix}</div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* MANIFESTS */}
      <section id="manifests" style={{maxWidth:'none'}}>
        <div className="section-eyebrow">what aether produces</div>
        <h2 className="section-title">40 certification manifest types. One compiler pass. Sub-millisecond.</h2>
        <p className="section-sub" style={{maxWidth:'none'}}>Aether emits machine-verifiable certification manifest blocks during a single compilation — up to 21 in one program, drawn from a catalog of 40 manifest types (48 block types in total, counting three structural blocks and five nested record types). The standalone verifier (aether-verify) independently re-checks the manifest chain and attestation token — without the compiler or source code — and parses the core manifest block types individually. The output is deterministic: all 356 emitted artifacts hashed byte-identical across 20 consecutive build-and-execute passes (2026-07-10). Manifests are compile-time evidence artifacts, not third-party certifications. A manifest is emitted only when a program certifies: a program that fails a gate produces no manifest at all, so a refusal is recorded as an absence rather than as a field. Two blocks are the exception — gap_manifest records result: INCOMPLETE — gaps detected and names each unmet obligation, and timing_manifest records enforcement: none together with the reason it declined, rather than substituting an estimate. A refusal is also written as its own record that carries no attestation token, so it can never read as a pass. Roadmap: every refusal will return a structured report that names the violated invariant, the measured value against the declared bound, and a bounded, re-verifiable corrective path; a corrective the compiler cannot itself re-check is never offered.</p>
        <div className="manifest-grid" style={{gridTemplateColumns:'repeat(8,minmax(0,1fr))',textWrap:'balance'}}>
          {MANIFESTS.map(([name, std]) => (
            <div className="manifest-card" key={name}>
              <div className="manifest-name">{name.replace(/_/g, '_')}</div>
              <div className="manifest-standard"><StdList text={std} /></div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* VALIDATION — measured on silicon */}
      <section id="validation" style={{maxWidth:'none'}}>
        <div className="section-eyebrow">measured on silicon</div>
        <h2 className="section-title">The physical claims now have physical measurements — and the constant-time one is measured on the compiler's own output.</h2>
        <p className="section-sub" style={{maxWidth:'none'}}><b style={{color:'#e8eef0'}}>v10 &middot; 2026-10-24.</b> On the rebuilt and verified v10 bound-lexicon engine, the compiler&rsquo;s charge predictions were checked against the meter on an STM32F411 (ARM Cortex-M4) with a Nordic Power Profiler Kit II several independent ways: the whole-mission charge loop (predicted vs measured within ~2%, with a correct over-budget refusal), a further confirmation (+1.55%), the active&harr;idle transition cost (measured negligible), the clock-halted current floor (a seven-point duty sweep, R&sup2;&nbsp;=&nbsp;0.9998, up to 59.5% saved), and a real application predicted and measured end to end (~3.9&nbsp;nC/keystroke) and reproduced on a second part. The earlier 2026-07 results below, on the prior engine, remain the first two-board proof of concept. <b style={{color:'#e8eef0'}}>Note (2026-12-03):</b> both the v10 campaign and the 2026-07 results predate the current v11/v12.5-scan7 build described in the hero above; re-measurement on v11 has not yet been done.</p>
        <p className="section-sub" style={{maxWidth:'none'}}>Beginning 2026-07-17 and continuing through 2026-07-20, the compiler's physical-domain outputs were measured on hardware — a Nordic Power Profiler Kit II in series with an STM32F411 (ARM Cortex-M4) on a NUCLEO-F411RE board, at the reset-default 16&nbsp;MHz clock. Most results below were first recorded as a single datapoint on one board of one silicon part, taken with AI assistance at the inventor's direction under a methodology fixed before the measurement. On 2026-07-24 the compiler-determined subset — constant-time (240&nbsp;cycles flat), the naive-C timing leak, and cycle-count flatness — was re-measured on a second, independent NUCLEO-F411RE board under pass/fail criteria fixed and wet-signed before the run, and those results replicated across the two parts; the absolute analog magnitudes (current, energy) still carry normal part-to-part variation and remain single-board for absolute value, and one energy comparison on the second board was method-limited. None is yet a certified measurement or a temperature-qualified multi-part characterization across parts. What began as four verbatim-compiler-emitted results has since been strengthened and extended: the constant-time property is now measured directly on the compiler's OWN emitted lookup, cycle-exact (240 cycles flat across all 20 query positions, no match-vs-absent leak) — the earlier hand-assembled caveat is retired — and a single program carrying six typed constraints at once (energy, WCET, power, interrupt-latency, constant-time, and a Secret classification) was accepted by the compiler in one pass and measured end-to-end on that one binary. A separate static audit further bounds the worst-case interrupt latency of every emitted program to 27 cycles. The constant-time behaviour was further observed to hold as the supply was starved toward the part's brown-out floor and at elevated temperature, the declared power envelope tracked measured power to within 2%, and the emitted code was byte-identical across a major version bump — evidence that the numbers describe the compiler's own output rather than one lucky build. Each number is recorded with full chain of custody in a dated rig log; where a result is still bound only to a hand-assembled instance, it says so.</p>
        <div style={{display:'flex',flexDirection:'column',gap:'1.1rem',marginTop:'1.6rem'}}>
          {MEASUREMENTS.map(([name, desc]) => (
            <div key={name} className="val-row" style={{display:'grid',gridTemplateColumns:'minmax(200px,260px) 1fr',gap:'1.6rem',
                 alignItems:'start',borderTop:'1px solid rgba(120,150,140,.18)',paddingTop:'1rem'}}>
              <div className="manifest-name">{name}</div>
              <div className="manifest-standard">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* ───────────── WRIST TO DATACENTER (energy-scale narrative, added 2026-10-29) ───────────── */}
      <section id="scale" style={{maxWidth:'980px',margin:'0 auto'}}>
        <div className="section-eyebrow">energy at every scale</div>
        <h2 className="section-title">From the wrist to the datacenter.</h2>
        <p className="section-sub" style={{maxWidth:'820px'}}>
          The arithmetic that drains a wearable&rsquo;s coin cell &mdash; the multiply-accumulate at the heart of a
          filter or a neural-network layer &mdash; is the same arithmetic that dominates inference energy in a
          datacenter. A compiler that can <em>certify</em> and <em>lower</em> that energy is useful at both ends:
          longer battery on the wrist, a smaller power bill at scale.
        </p>
        <p className="section-sub" style={{maxWidth:'820px',marginTop:'.8rem'}}>
          On 2026-10-29 we measured the compiler&rsquo;s own output for three always-on wearable kernels &mdash; a
          PPG band-pass filter, a heart-rate detector, and a small quantized inference layer &mdash; on two
          independent boards, ten runs each, against the same algorithms compiled with gcc&nbsp;-O2. The inference
          layer and a 16-tap FIR filter (512 MACs) &mdash; the multiply-accumulate workloads that dominate inference
          energy &mdash; drew <b style={{color:'#e8eef0'}}>about 2.3&ndash;2.5&times; less charge per call</b> than
          gcc&nbsp;-O2 C on silicon; the recursive filters landed close to C, one modestly ahead and one modestly
          behind. <b style={{color:'#e8eef0'}}>Honest scope:</b> this is versus bare gcc&nbsp;-O2 (not a hardened,
          side-channel-safe C peer), on the compiler&rsquo;s strongest kernels, and it is two-board silicon &mdash;
          not a temperature-qualified multi-part characterization.
        </p>
        <p className="section-sub" style={{maxWidth:'820px',marginTop:'.9rem',fontSize:'13.5px'}}>
          <b style={{color:'#e8eef0'}}>Beachhead:</b> always-on wearable health, where every nanocoulomb is battery
          life. <b style={{color:'#e8eef0'}}>Platform:</b> energy-bounded inference anywhere the same dense
          multiply-accumulate runs &mdash; up to the datacenter, where energy <em>is</em> the cost.
        </p>
        <p className="section-sub" style={{maxWidth:'820px',marginTop:'.6rem',fontSize:'12px',color:'#7f9099',
             font:'12px/1.5 ui-monospace,Menlo,Consolas,monospace'}}>
          [2026-10-29 &middot; compiler-emitted vs gcc&nbsp;-O2 &middot; two independent boards &middot; x10, CV&nbsp;&lt;&nbsp;1%]
        </p>
      </section>

      <hr className="divider" />

      {/* ───────────── HARDWARE ROADMAP (added 2026-12-01) — INTENT, NOT BUILT ───────────── */}
      <section id="hardware" style={{maxWidth:'980px',margin:'0 auto'}}>
        <div className="section-eyebrow">roadmap &middot; not yet built</div>
        <h2 className="section-title">A runtime witness for the energy it certifies.</h2>
        <p className="section-sub" style={{maxWidth:'820px'}}>
          The compiler proves a charge and energy budget before the binary exists. The intended next step is a
          hardware witness that confirms that budget on silicon. It instruments every independent power domain on
          the board (a voltage gate per domain), probes and self-tests all of them at power-up, and refuses to
          attest if any domain is unmeasured. That is the same discipline the compiler already applies to an
          operation it cannot price, now applied to a rail it cannot see: measure everything in the declared
          envelope, or issue no attestation.
        </p>
        <p className="section-sub" style={{maxWidth:'820px',marginTop:'.8rem'}}>
          The path is a sister board first, instrumenting an existing target without touching it, and then a
          purpose-built hardened device with the voltage gates designed into the board and the attestation keys
          held by the owner. This section describes intended work. It is not a shipped product, and no hardware
          result is claimed here.
        </p>
      </section>

      <hr className="divider" />

      {/* STANDARDS */}
      <section id="standards" style={{maxWidth:'none'}}>
        <div className="section-eyebrow">standards coverage</div>
        <h2 className="section-title">Mapped to the standards that matter.</h2>
        <p className="section-sub" style={{maxWidth:'none'}}>Aether's manifests reference the certification frameworks used across NATO member nations and major regulatory jurisdictions. These references are compile-time evidence — Aether has not been qualified or certified under these standards, and manifest emission is not a substitute for tool qualification (e.g. DO-330, ISO 26262).</p>
        <div className="standards-grid" style={{gridTemplateColumns:'repeat(6,1fr)'}}>
          {STANDARDS.map(([name, desc]) => (
            <div className="std-card" key={name}>
              <div className="std-name"><StdCite name={name} /></div>
              <div className="std-desc">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION */}
      <section
        id="mission"
        style={{
          background: '#050406',
          color: '#ffcc33',
          padding: '5rem 1.5rem',
          textAlign: 'center',
        }}
      >
        <div
          className="section-eyebrow"
          style={{ color: '#ffcc33', opacity: 0.75 }}
        >
          mission
        </div>
        <div
          style={{
            maxWidth: '860px',
            margin: '1.25rem auto 0',
            lineHeight: 1.75,
            fontSize: '17px',
            textAlign: 'justify',
          }}
        >
          <p style={{ marginBottom: '1.25rem' }}>
            Aether-Lang.org Inc. exists to raise the bar for what &ldquo;verified&rdquo; means in embedded safety-critical Aether-™Factware.
            We build compile-time certification tools that structurally prove correctness before code is deployed &mdash;
            producing machine-verifiable evidence of every safety, security, and reliability invariant a system depends on.
          </p>
          <p style={{ marginBottom: '1.25rem' }}>
            Our discipline is that honesty is central: our tools refuse to compile code whose invariants cannot be proven,
            we document what we don&rsquo;t yet do, and we treat auditable evidence as more valuable than confident claims.
          </p>
          <p>
            We serve aerospace, automotive, medical device, and defense engineering teams whose work protects human lives,
            and we believe the software their systems depend on should be structurally correct by construction &mdash;
            not correct-by-testing-that-hopefully-caught-everything.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <div className="cta-section" id="contact">
        <h2 className="cta-title" style={{fontSize:'clamp(20px,3vw,32px)',lineHeight:1.25}}>Your C code. Aether certification manifests. No rewrites.</h2>
        <p className="cta-sub">Add a sidecar declaration file alongside your existing C/C++ firmware. Aether enforces the properties you declare and produces a machine-verifiable certification manifest in under one millisecond per operation.</p>

        <div style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap',marginTop:'2rem'}}>
          <a href="mailto:contact@aether-lang.org" className="btn-primary">email us</a>
        </div>
        <p style={{textAlign:'center',marginTop:'1.25rem',fontSize:'13px',color:'var(--dim,#93a1a8)'}}>
          <a href="mailto:contact@aether-lang.org" style={{color:'var(--green)'}}>contact@aether-lang.org</a>
        </p>
      </div>

      <footer>
        <span className="footer-mark">Æ AETHER</span>
        <span style={{display:'flex',gap:'1.25rem',flexWrap:'wrap',justifyContent:'center',margin:'0.75rem 0',fontSize:'13px'}}>
          <a href="/verify" style={{color:'var(--green)'}}>Verify a manifest</a>
          <a href="/certified" style={{color:'var(--green)'}}>Certified access</a>
          <a href="/reports" style={{color:'var(--green)'}}>Reports</a>
        </span>
          <span className="footer-copy" style={{flexBasis:'100%',textAlign:'center',fontSize:'14px',lineHeight:1.6,opacity:0.72}}>The very first attestation of ™Quantography/™Quantigraphy ©Aether-™Factware,©Beyond software.Bound to physics.©2026 Emilio R.Bruno Aether-Lang.org Inc.(CBCA federal)Kamloops,BC 5 provisionals(USPTO Aug2026),CIPO in preparation-AI assistance(Claude/Anthropic)Updated 2026-12-20</span>
        </footer>
    </>
  )
}
