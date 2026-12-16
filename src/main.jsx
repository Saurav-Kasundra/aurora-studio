import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import Aurora from './components/aurora/Aurora.jsx';
import './styles.css';
import Showcase,{HeroTitle,HeroMagnet} from './Showcase.jsx';
import './showcase.css';

const palettes = {
  Borealis: ['#3645f5','#3ad9b0','#8b5cf6'],
  Ultraviolet: ['#823cfc','#fa83d0','#516cff'],
  Afterglow: ['#fd7138','#ffbf61','#f24cb9']
};
const initial = {mode:'after', palette:'Borealis', speed:0.7, amplitude:1.3, pointer:true, paused:false};
function useReducedMotion(){
  const [reduce,setReduce]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduce(m.matches);m.addEventListener('change',update);return ()=>m.removeEventListener('change',update)},[]);
  return reduce;
}
function Brand(){return <a className="brand" href="#top" aria-label="Aurora Studio home"><span className="brand-mark" aria-hidden="true"><i/><i/><i/></span><span>aurora<span className="muted">.studio</span></span></a>}
function App(){
 const [settings,setSettings]=useState(initial);
 const [copied,setCopied]=useState(false);
 const [copyError,setCopyError]=useState(false);
 const reduced=useReducedMotion();
 const {mode,palette,speed,amplitude,pointer,paused}=settings;
 const active=mode==='after';
 const motionPaused=paused||reduced;
 const colors=palettes[palette];
 const update=(key,value)=>setSettings(prev=>({...prev,[key]:value}));
 const config=JSON.stringify({colorStops:colors,speed,amplitude,mouseInteraction:pointer,paused:motionPaused,height:0.53,blend:0.67,layers:2,dpr:1.25},null,2);
 async function copyConfig(){
   try {await navigator.clipboard.writeText(config);setCopied(true);setCopyError(false);setTimeout(()=>setCopied(false),2200);}
   catch{setCopyError(true)}
 }
 const reset=()=>{setSettings(initial);setCopyError(false);setCopied(false)};
 return <div id="top" className="app">
   <header className="site-header"><div className="shell header-inner"><Brand/><nav aria-label="Main navigation"><a href="#experience">Experience</a><a href="#showcase">Components</a><a href="#lab">Effect lab</a><a href="#notes">Build notes</a></nav><a href="#lab" className="header-cta">Try the effect <span aria-hidden="true">↗</span></a></div></header>
   <main className="shell">
      <section className={'hero '+(active?'after':'before')} id="experience" aria-label="Interactive Aurora demonstration" data-mode={mode}>
        <div className="hero-backdrop" aria-hidden="true" style={{'--p1':colors[0],'--p2':colors[1],'--p3':colors[2]}}>
         {active && <Aurora colorStops={colors} amplitude={amplitude} speed={speed} blend={0.67} height={0.53} glow={0.76} brightness={1.05} layers={2} direction="top" paused={motionPaused} mouseInteraction={pointer&&!motionPaused} intro={!motionPaused} dpr={1.25}/>}
        </div>
        <div className="hero-shade" aria-hidden="true"/>
        <div className="hero-content">
          <div className="hero-top"><span className="eyebrow"><span className="tiny-dot"/> REACT BITS · MOTION STUDIO</span><div className="mode-control" aria-label="Compare before and after"><button aria-pressed={!active} onClick={()=>update('mode','before')}>Before</button><button aria-pressed={active} className={active?'selected':''} onClick={()=>update('mode','after')}>After <span aria-hidden="true">✳</span></button></div></div>
          <div className="hero-main">
            <div className="hero-copy">
              <p className="kicker">Interaction. Atmosphere. Expression.</p>
              <HeroTitle enabled={active&&!motionPaused}/>
              <p className="hero-lede">Six real React Bits effects, one cohesive interface. Discover how motion, material and interaction turn a static layout into a premium experience.</p>
              <div className="hero-actions"><HeroMagnet enabled={active&&!motionPaused}><a className="primary" href="#showcase">Explore the components <span aria-hidden="true">↗</span></a></HeroMagnet><button className="secondary" onClick={()=>update('mode',active?'before':'after')}>{active?'View static layout':'Enable Aurora'}</button></div>
            </div>
            <aside className="scene-card" aria-label="Current scene status">
              <div className="scene-head"><span>LIVE SCENE</span><span className="status"><i/>{active?(motionPaused?'PAUSED':'ACTIVE'):'STATIC'}</span></div>
              <div className="scene-visual" aria-hidden="true"><div className="orbit orbit1"/><div className="orbit orbit2"/><div className="orb"/><span className="scene-cross cross-a">+</span><span className="scene-cross cross-b">+</span></div>
              <div className="scene-bottom"><div><span>PALETTE</span><strong>{active?palette:'Monochrome'}</strong></div><div className="swatches">{(active?colors:['#292b35','#737783','#e0e1e6']).map(c=><i key={c} style={{background:c}}/>)}</div></div>
            </aside>
          </div>
          <div className="hero-footer"><span><i/> {active?'React Bits Aurora':'Static background'} · {active?(motionPaused?'Motion off':'Motion on'):'No animation'}</span><a href="#lab">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div>
        </div>
      </section>
      <Showcase enabled={active} paused={motionPaused}/>
      <section id="lab" className="lab">
        <div className="section-heading"><div><p className="section-kicker">INTERACTIVE CONTROLS</p><h2>Find your own atmosphere.</h2></div><p>Change the palette, energy and motion, then compare the same layout without the effect.</p></div>
        <div className="lab-grid">
          <div className="control-card palette-card"><div className="card-heading"><span className="mini-symbol">✳</span><h3>Color palette</h3></div><p>Select a visual mood.</p><div className="palette-options">{Object.entries(palettes).map(([name,stops])=><button key={name} className={'palette-option '+(palette===name?'active':'')} aria-pressed={palette===name} onClick={()=>{update('palette',name);update('mode','after')}}><span className="palette-strip" style={{background:'linear-gradient(110deg,'+stops.join(',')+')'}}/><span>{name}</span><span className="check" aria-hidden="true">{palette===name?'✓':'○'}</span></button>)}</div></div>
          <div className="control-card motion-card"><div className="card-heading"><span className="mini-symbol">≈</span><h3>Motion & energy</h3></div><p>Adjust the animation in real time.</p><label htmlFor="speed"><span>Speed</span><output>{speed.toFixed(1)}×</output></label><input id="speed" aria-label="Speed" type="range" min="0.2" max="2" step="0.1" value={speed} onChange={e=>update('speed',Number(e.target.value))}/><label htmlFor="amplitude"><span>Amplitude</span><output>{amplitude.toFixed(1)}</output></label><input id="amplitude" aria-label="Amplitude" type="range" min="0" max="2" step="0.1" value={amplitude} onChange={e=>update('amplitude',Number(e.target.value))}/><button className="switch-row" role="switch" aria-checked={pointer} onClick={()=>update('pointer',!pointer)}><span>Cursor interaction</span><span className={'switch '+(pointer?'on':'')} aria-hidden="true"><i/></span></button><button className="switch-row" role="switch" aria-checked={motionPaused} disabled={reduced} onClick={()=>update('paused',!paused)}><span>{reduced?'Reduced motion (system)':'Pause motion'}</span><span className={'switch '+(motionPaused?'on':'')} aria-hidden="true"><i/></span></button></div>
          <div className="control-card config-card"><div className="card-heading"><span className="mini-symbol">{'{ }'}</span><h3>Use this configuration</h3></div><p>Copy the currently selected Aurora props.</p><pre aria-label="Current configuration"><code>{config}</code></pre><div className="config-actions"><button className="primary small" onClick={copyConfig}>{copied?'Copied ✓':'Copy config'}</button><button className="secondary small" onClick={reset}>Reset</button></div><p className="copy-status" role="status">{copyError?'Clipboard unavailable. Select and copy the code above.':copied?'Configuration copied to clipboard.':''}</p></div>
        </div>
        <div className="back-link"><a href="#experience">Return to live scene ↑</a></div>
      </section>
      <section className="notes" id="notes">
         <div className="section-heading"><div><p className="section-kicker">BUILD NOTES</p><h2>Motion with intention.</h2></div><p>Same content, same layout — a visual layer makes the difference. The controls keep the experience in your hands.</p></div>
         <div className="notes-grid">
           <article><span className="note-icon">01</span><h3>Real component</h3><p>Six official React Bits components integrated into one original UI, not static visual imitations.</p><a href="https://www.reactbits.dev/backgrounds/aurora" target="_blank" rel="noreferrer">Explore documentation ↗</a></article>
           <article><span className="note-icon">02</span><h3>Responsive & accessible</h3><p>Keyboard-ready controls, a pause switch and support for your reduced-motion preference. Static background fallback for devices without WebGL 2.</p></article>
           <article><span className="note-icon">03</span><h3>Performance conscious</h3><p>One effect canvas, a capped device pixel ratio and an unmounted effect in Before mode.</p></article>
         </div>
      </section>
   </main>
   <footer className="footer shell"><Brand/><p>Design experiment by Saurav Kasundra · React Bits components by David Haz</p><a href="https://github.com/DavidHDev/react-bits" target="_blank" rel="noreferrer">React Bits source ↗</a></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
