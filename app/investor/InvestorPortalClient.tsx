'use client'
import { createClient } from '@/lib/supabase-browser'
import { useRouter } from 'next/navigation'

// ─────────────────────────────────────────────────────────────────────────────
// Investor brief, rebuilt 2026-12-21 to match the pitch deck and to protect the
// unfiled IP. All prior-art claim language and filing-method detail for UNFILED
// tracks has been removed. Unfiled work is now listed as high-level area labels
// only. Filed provisionals are stated plainly. Numbers match the v14 build and
// the honest deck. Honesty basis: provable fact, or marked as a goal or pre-filing.
// ─────────────────────────────────────────────────────────────────────────────

// Honest snapshot (v14 build, bench record, filed IP)
const SNAPSHOT: [string, string, string][] = [
  ['57', 'compile-time capabilities', 'v14 sealed build'],
  ['247', 'test fixtures pass', '0 failures'],
  ['~13K', 'lines of Rust', 'zero third-party deps'],
  ['5', 'US provisionals filed', 'foreign filing licenses granted'],
  ['~1.4%', 'charge vs measured', 'against pre-registered 10% criterion'],
  ['byte-identical', 'reproducible builds', 'verify it yourself'],
]

// Filed priority. Stated plainly, these are public at the right level.
const IP_FILED: { label: string; note: string }[] = [
  { label: 'Electrical-charge budget (lead asset)', note: 'Reduced to practice on real hardware. The keystone filing.' },
  { label: 'Bounded worst-case interrupt latency', note: 'Cleared in the prior-art searches run.' },
  { label: 'Energy-state function specialization', note: 'Filed; rests on charge rather than energy.' },
  { label: 'Constant-time data-structure lowering', note: 'Filed; carried as a fold-in.' },
  { label: 'Unified umbrella (cross-domain conflict plus manifest)', note: 'The coupled conflict-and-manifest claim is the keystone.' },
]

// Pipeline. UNFILED. Area labels only. No claim language, no method detail.
// Specifics are disclosed only under an executed NDA, after filing.
const IP_PIPELINE: { area: string; note: string }[] = [
  { area: 'Constant-power enforcement', note: 'Built as a compile-time gate. Pre-filing.' },
  { area: 'Charge-residency binding', note: 'Built. Pre-filing.' },
  { area: 'Battery-state security binding', note: 'Part-built. Pre-filing.' },
  { area: 'Core-isolation enforcement', note: 'Pre-filing.' },
  { area: 'Machine-verifiable correctness certificate', note: 'A complement to proof-based approaches. Pre-filing.' },
  { area: 'AI-assisted invariant inference and gap detection', note: 'Deterministic, machine-checkable. Pre-filing.' },
  { area: 'Data-independence certificate genus', note: 'Assessed as a possible second umbrella. Needs a prior-art scan. Pre-filing.' },
]

// Honest competitive framing. Abbreviated. No overclaim.
const COMPETITORS: { name: string; theirs: string; aether: string }[] = [
  { name: 'CompCert', theirs: 'A formally verified C compiler with machine-checked proofs of semantic preservation.', aether: 'Different axis: Aether enforces physical and safety budgets (timing, charge, energy) and refuses violating output. It is bench-validated enforcement, not machine-checked proof.' },
  { name: 'IAR Embedded Workbench', theirs: 'A widely adopted, certified toolchain.', aether: 'A qualified tool certifies the tool. Aether proves properties of your program and blocks the build on a violation.' },
  { name: 'Arm Compiler FuSa', theirs: 'A TUV SUD endorsed compiler for high safety integrity levels.', aether: 'Same distinction: tool qualification versus program-property enforcement with a refuse-to-emit gate.' },
  { name: 'Static analysis (MISRA-style)', theirs: 'Advisory lint that can be suppressed.', aether: 'Enforced structurally at the compiler, not advisory, and cannot be clicked past.' },
]

// Markets from the deck. Standards-based, no fabricated dollar sizes.
const MARKET: { segment: string; basis: string; hook: string }[] = [
  { segment: 'Automotive controllers', basis: 'ISO 26262, where a bug means a recall', hook: 'Timing, memory, and charge limits enforced at build time.' },
  { segment: 'Industrial and robotics', basis: 'IEC 61508 and IEC 62443, factory-floor safety', hook: 'Violations blocked before a binary exists.' },
  { segment: 'Connected devices', basis: 'Devices that must stay secure for a decade', hook: 'Security and provenance checked through one gate.' },
  { segment: 'Aerospace and defence', basis: 'DO-178C, the top of the assurance stack', hook: 'A path to reduce manual certification cost.' },
]

export default function InvestorPortalClient({ user }: { user: any }) {
  const router = useRouter()
  const supabase = createClient()

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/')
  }

  const section: React.CSSProperties = { marginBottom: '5rem' }
  const secTitle = (label: string) => (
    <div style={{ fontSize:'11px', letterSpacing:'.14em', textTransform:'uppercase' as const, color:'#ffcc33', borderBottom:'0.5px solid rgba(255,204,51,.2)', paddingBottom:'.75rem', marginBottom:'2rem', display:'flex', alignItems:'center', gap:'.75rem' }}>
      <span style={{ display:'inline-block', width:'20px', height:'1px', background:'#ffcc33' }} />
      {label}
    </div>
  )
  const gold = '#ffcc33'
  const muted = '#888780'
  const paper = '#f0efeb'

  return (
    <div style={{ background:'#050406', color:paper, fontFamily:'Space Mono, monospace', minHeight:'100vh' }}>
      <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{ position:'sticky', top:0, zIndex:100, padding:'1rem 2rem', display:'flex', alignItems:'center', justifyContent:'space-between', borderBottom:'0.5px solid rgba(255,204,51,.2)', background:'rgba(5,4,6,.96)', backdropFilter:'blur(12px)' }}>
        <span style={{ fontFamily:'Cinzel Decorative, serif', fontSize:'16px', color:gold }}>AE AETHER, INVESTOR BRIEF</span>
        <div style={{ display:'flex', alignItems:'center', gap:'1.5rem' }}>
          <span style={{ fontSize:'10px', padding:'.3rem .8rem', border:'0.5px solid rgba(255,204,51,.4)', color:gold, letterSpacing:'.1em', textTransform:'uppercase' }}>CONFIDENTIAL, UNDER NDA</span>
          <span style={{ fontSize:'12px', color:muted }}>{user?.email}</span>
          <button onClick={signOut} style={{ fontSize:'11px', letterSpacing:'.08em', textTransform:'uppercase', color:muted, background:'none', border:'none', fontFamily:'Space Mono, monospace', cursor:'pointer' }}>[ exit ]</button>
        </div>
      </nav>

      <div style={{ maxWidth:'1100px', margin:'0 auto', padding:'4rem 2rem 8rem' }}>

        {/* HEADER */}
        <div style={{ marginBottom:'4rem', paddingBottom:'3rem', borderBottom:'0.5px solid rgba(255,255,255,.08)' }}>
          <div style={{ fontSize:'10px', letterSpacing:'.16em', textTransform:'uppercase', color:gold, marginBottom:'1rem' }}>Aether-Lang.org Inc., CBCA Federal, Kamloops, BC</div>
          <h1 style={{ fontFamily:'Cinzel Decorative, serif', fontSize:'clamp(24px,3vw,42px)', color:paper, lineHeight:1.15, marginBottom:'1.5rem' }}>
            Software that cannot ship<br/><span style={{ color:gold }}>unless it is proven safe</span>
          </h1>
          <p style={{ fontSize:'14px', color:muted, maxWidth:'720px', lineHeight:'1.9', marginBottom:'2rem' }}>
            Aether is a compile-time certification compiler for safety-critical embedded firmware. It enforces limits on timing, memory, security, and electrical charge at compile time, refuses to emit a binary that breaks them, and produces a re-verifiable certification manifest. Targets ARM Cortex-M4 and RISC-V.
          </p>
          <div style={{ padding:'1rem 1.5rem', border:'0.5px solid rgba(255,170,0,.3)', borderLeft:'3px solid #ffaa00', background:'rgba(255,170,0,.04)', fontSize:'12px', color:muted, lineHeight:'1.7' }}>
            <strong style={{ color:paper }}>Confidentiality.</strong> Provided under NDA for investment evaluation only. Five US provisional applications are on file; further candidate areas are pre-filing and are described here at a high level only. Do not reproduce or circulate without written authorisation from Emilio R. Bruno, sole inventor and CEO, Aether-Lang.org Inc.
          </div>
        </div>

        {/* SNAPSHOT */}
        <div style={section}>
          {secTitle('where it stands today')}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(170px,1fr))', gap:'1px', border:'0.5px solid rgba(255,255,255,.08)' }}>
            {SNAPSHOT.map(([n, l, s]) => (
              <div key={l} style={{ padding:'1.5rem', borderRight:'0.5px solid rgba(255,255,255,.08)' }}>
                <span style={{ fontFamily:'Cinzel Decorative, serif', fontSize:'22px', color:gold, display:'block', marginBottom:'.2rem' }}>{n}</span>
                <span style={{ fontSize:'10px', color:muted, letterSpacing:'.06em', textTransform:'uppercase' }}>{l}</span>
                <span style={{ fontSize:'11px', color:'#1a7a08', display:'block', marginTop:'.2rem' }}>{s}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize:'11px', color:muted, marginTop:'1rem', lineHeight:'1.7' }}>
            TRL 4 to 5, bench-validated on real hardware (STM32 NUCLEO with a Nordic PPK2), not yet fielded. Independent certification (DO-178C and DO-330) is a goal, not yet achieved.
          </p>
        </div>

        {/* FILED IP */}
        <div style={section}>
          {secTitle('filed priority')}
          <div style={{ display:'flex', flexDirection:'column', gap:'.75rem' }}>
            {IP_FILED.map(t => (
              <div key={t.label} style={{ display:'grid', gridTemplateColumns:'1fr', gap:'.25rem', padding:'1rem 1.25rem', border:'0.5px solid rgba(255,204,51,.25)', background:'rgba(255,204,51,.02)' }}>
                <span style={{ fontSize:'13px', fontWeight:700, color:paper }}>{t.label}</span>
                <span style={{ fontSize:'12px', color:muted, lineHeight:'1.6' }}>{t.note}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize:'11px', color:muted, marginTop:'1rem', lineHeight:'1.7' }}>
            Five US provisionals, micro-entity, foreign filing licenses granted. Provisionals are priority placeholders, not granted patents, and confer no enforceable rights yet. Conversion is due across 2027.
          </p>
        </div>

        {/* PIPELINE, abbreviated only */}
        <div style={section}>
          {secTitle('pipeline, pre-filing')}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'1rem' }}>
            {IP_PIPELINE.map(p => (
              <div key={p.area} style={{ padding:'1.25rem', border:'0.5px solid rgba(255,255,255,.08)' }}>
                <div style={{ fontSize:'13px', fontWeight:700, color:paper, marginBottom:'.4rem' }}>{p.area}</div>
                <div style={{ fontSize:'11px', color:muted, lineHeight:'1.6' }}>{p.note}</div>
              </div>
            ))}
          </div>
          <p style={{ fontSize:'11px', color:muted, marginTop:'1rem', lineHeight:'1.7' }}>
            These are area labels only. Full descriptions are disclosed under an executed NDA, after filing. Thirteen such white-space lanes are flagged for protection, with a deeper register behind them. White-space means no anticipating reference was found in the prior-art searches run, not proof that none exists.
          </p>
        </div>

        {/* COMPETITIVE */}
        <div style={section}>
          {secTitle('how it differs')}
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'12px' }}>
            <thead>
              <tr style={{ borderBottom:'0.5px solid rgba(255,255,255,.08)' }}>
                {['Comparator', 'What they do', 'How Aether differs'].map(h => (
                  <th key={h} style={{ textAlign:'left', padding:'.75rem 1rem', fontSize:'10px', color:muted, fontWeight:400, letterSpacing:'.1em', textTransform:'uppercase' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPETITORS.map(r => (
                <tr key={r.name} style={{ borderBottom:'0.5px solid rgba(255,255,255,.06)' }}>
                  <td style={{ padding:'.9rem 1rem', fontWeight:700, color:paper, whiteSpace:'nowrap' }}>{r.name}</td>
                  <td style={{ padding:'.9rem 1rem', color:muted, lineHeight:'1.6' }}>{r.theirs}</td>
                  <td style={{ padding:'.9rem 1rem', color:muted, lineHeight:'1.6' }}>{r.aether}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MARKET */}
        <div style={section}>
          {secTitle('where it fits')}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:'1rem' }}>
            {MARKET.map(m => (
              <div key={m.segment} style={{ padding:'1.5rem', border:'0.5px solid rgba(255,255,255,.08)' }}>
                <div style={{ fontSize:'13px', fontWeight:700, color:paper, marginBottom:'.5rem' }}>{m.segment}</div>
                <div style={{ fontSize:'11px', color:gold, marginBottom:'.75rem', letterSpacing:'.04em' }}>{m.basis}</div>
                <div style={{ fontSize:'12px', color:muted, lineHeight:'1.6' }}>{m.hook}</div>
              </div>
            ))}
          </div>
        </div>

        {/* THE ASK */}
        <div style={section}>
          {secTitle('the ask')}
          <div style={{ padding:'2rem', border:'0.5px solid rgba(255,204,51,.3)', background:'rgba(255,204,51,.02)' }}>
            <div style={{ fontFamily:'Cinzel Decorative, serif', fontSize:'28px', color:paper, marginBottom:'1rem' }}>A 250,000 USD pre-seed round</div>
            <p style={{ fontSize:'13px', color:muted, lineHeight:'1.8', marginBottom:'1rem' }}>
              Converts the core US patents before their 2027 deadlines, reaches a relevant operational environment at TRL 6, lands a first design-partner pilot, and funds about 12 to 18 months of founder runway.
            </p>
            <p style={{ fontSize:'11px', color:muted, lineHeight:'1.7' }}>
              Honest position: pre-revenue, TRL 4 to 5, results bench-validated on real hardware, patents provisional not granted, built toward certification but not certified yet. AccelerateIP certification completed, with Innovate BC and NRC IRAP engagement in motion.
            </p>
          </div>
        </div>

        {/* CORPORATE */}
        <div style={section}>
          {secTitle('corporate and IP structure')}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
            {[
              ['Operating company', 'Aether-Lang.org Inc.', 'CBCA federal, Kamloops, BC. A Canadian-controlled private corporation.'],
              ['Holdco (pending)', 'Bruno IP Holdings Ltd.', 'Planned IP holding structure, incorporation pending.'],
              ['Sole inventor and CEO', 'Emilio R. Bruno', 'IP currently held personally, no transfer documents before the holdco is in place.'],
              ['Patent counsel', 'Oyen Wiggs Green and Mutala LLP', 'Max Guld, Vancouver, BC.'],
            ].map(([label, name, desc]) => (
              <div key={label} style={{ padding:'1.25rem', border:'0.5px solid rgba(255,255,255,.08)' }}>
                <div style={{ fontSize:'10px', color:muted, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:'.4rem' }}>{label}</div>
                <div style={{ fontSize:'13px', fontWeight:700, color:paper, marginBottom:'.4rem' }}>{name}</div>
                <div style={{ fontSize:'11px', color:muted, lineHeight:'1.5' }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CONTACT */}
        <div style={{ padding:'2.5rem', border:'0.5px solid rgba(255,204,51,.3)', background:'rgba(255,204,51,.02)', textAlign:'center' }}>
          <div style={{ fontFamily:'Cinzel Decorative, serif', fontSize:'20px', color:paper, marginBottom:'.75rem' }}>Next steps</div>
          <p style={{ fontSize:'13px', color:muted, marginBottom:'1.5rem', maxWidth:'520px', margin:'0 auto 1.5rem', lineHeight:'1.7' }}>
            For a technical deep-dive or to discuss terms, including the pre-filing detail under NDA, contact Emilio R. Bruno directly.
          </p>
          <div style={{ fontSize:'13px' }}>
            <span>email <a href="mailto:contact@aether-lang.org" style={{ color:gold, textDecoration:'none' }}>contact@aether-lang.org</a></span>
          </div>
        </div>

        <div style={{ marginTop:'2rem', fontSize:'10px', color:muted, textAlign:'center', lineHeight:'1.8' }}>
          Aether-Lang.org Inc. (CBCA federal), Kamloops, BC, Canada.<br/>
          Five US provisionals on file, further areas pre-filing. Confidential, under NDA. AI assistance (Claude, Anthropic) disclosed.
        </div>

      </div>
    </div>
  )
}
