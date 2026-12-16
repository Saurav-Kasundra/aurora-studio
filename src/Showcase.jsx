import React,{useState} from 'react';
import BlurText from './components/reactbits/BlurText/BlurText.jsx';
import Magnet from './components/reactbits/Magnet/Magnet.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard/SpotlightCard.jsx';
import GlareHover from './components/reactbits/GlareHover/GlareHover.jsx';
import TiltedCard from './components/reactbits/TiltedCard/TiltedCard.jsx';

const links={aurora:'https://reactbits.dev/backgrounds/aurora',blur:'https://reactbits.dev/text-animations/blur-text',magnet:'https://reactbits.dev/animations/magnet',spotlight:'https://reactbits.dev/components/spotlight-card',glare:'https://reactbits.dev/animations/glare-hover',tilt:'https://reactbits.dev/components/tilted-card'};
const Doc=({name,href})=><a className="component-doc" href={href} target="_blank" rel="noreferrer">{name} ↗</a>;
const Label=({name,kind})=><div className="effect-label"><span>{kind}</span><strong>{name}</strong></div>;
export function HeroTitle({enabled}){return <div className="motion-h1" role="heading" aria-level="1" aria-label="Make the web feel alive.">{enabled?<><BlurText text="Make the web" delay={85} stepDuration={.28} distance={28} className="headline-top" trigger="load"/><BlurText text="feel alive." delay={105} stepDuration={.4} distance={22} className="headline-bottom" trigger="load"/></>:<><span className="headline-top">Make the web</span><span className="headline-bottom">feel alive.</span></>}</div>}
export function HeroMagnet({enabled,children}){return enabled?<Magnet padding={35} magnetStrength={5} maxOffset={9} tilt={4} scale={1.025}>{children}</Magnet>:children}

function IdentityCard({back=false}){return <div className={'identity '+(back?'identity-back':'')}><div className="identity-header"><span>AURORA</span><span>DESIGN STUDIO</span></div>{back?<div className="identity-details"><span className="identity-dot">✳</span><strong>Built to move.</strong><small>Pointer-responsive, layered and interactive.</small><code>React Bits / Tilted Card</code></div>:<><div className="identity-art" aria-hidden="true"><i className="identity-ring ring-a"/><i className="identity-ring ring-b"/><i className="identity-orb"/><i className="identity-star">✦</i></div><div className="identity-footer"><span>Motion identity</span><span>✳</span></div></>}</div>}
export default function Showcase({enabled,paused}){
 const interactive=enabled&&!paused;
 const [replay,setReplay]=useState(0);
 const [flipped,setFlipped]=useState(false);
 const [magnetic,setMagnetic]=useState(false);
 const [action,setAction]=useState(false);
 const [glareReplay,setGlareReplay]=useState(0);
 const [spotlightColor,setSpotlightColor]=useState('#b5f68b');
 const [glareActive,setGlareActive]=useState(false);
 const surface=(children)=>interactive?<SpotlightCard className="effect-card spotlight-tile" spotlightColor={spotlightColor} intensity={.45} borderGlow={.8} spotlightSize={260} proximity={20} grain={.015}>{children}</SpotlightCard>:<div className="effect-card spotlight-tile">{children}</div>;
 return <section className="showcase" id="showcase" aria-label="Interactive React Bits showcase">
   <div className="section-heading"><div><p className="section-kicker">THE COMPONENT STUDIO</p><h2>Small details. Big impact.</h2></div><p>Explore the actual building blocks behind a premium interface. Every effect has a real purpose.</p></div>
   <div className="showcase-grid" data-effects={interactive?'active':'static'}>
     <article className="effect-card text-tile">
       <Label kind="TEXT ANIMATION" name="Blur Text"/>
       <div className="effect-stage text-stage">
         {interactive?<BlurText key={replay} text="Design in motion." animateBy="words" direction="bottom" effect="blur" delay={160} stepDuration={.32} distance={24} className="big-reveal" trigger="load"/>:<p className="big-reveal">Design in motion.</p>}
         <span>Soft focus → sharp type</span>
       </div>
       <div className="effect-bottom"><button className="small-control" disabled={!interactive} onClick={()=>setReplay(n=>n+1)}>Replay reveal ↻</button><Doc name="Source" href={links.blur}/></div>
     </article>
     <article className="effect-card magnet-tile">
       <Label kind="MICRO-INTERACTION" name="Magnet"/>
       <div className="effect-stage magnetic-stage"><div className="magnet-lines" aria-hidden="true"><i/><i/><i/></div>
         <HeroMagnet enabled={interactive}><button className="magnet-action" onClick={()=>{setMagnetic(true);setAction(v=>!v)}}>{action?'✓ Activated':'Explore →'}</button></HeroMagnet>
         <p role="status">{magnetic?(action?'Action confirmed':'Ready again'):'Move your cursor, then click'}</p>
       </div>
       <div className="effect-bottom"><span>Responsive CTA</span><Doc name="Source" href={links.magnet}/></div>
     </article>
     {surface(<><Label kind="INTERACTIVE CARD" name="Spotlight Card"/><div className="effect-stage spotlight-stage"><div className="spark-object" aria-hidden="true"><i/><i/><i/></div><strong>Light follows you.</strong><span>Hover or focus inside the card</span></div><div className="effect-bottom"><div className="color-pills" aria-label="Spotlight color">{['#b5f68b','#8d9bff','#fa98d8'].map((c,i)=><button style={{background:c}} key={c} aria-label={'Spotlight '+['lime','blue','pink'][i]} aria-pressed={spotlightColor===c} onClick={()=>setSpotlightColor(c)}/>)}</div><Doc name="Source" href={links.spotlight}/></div></>)}
     <article className="effect-card glare-tile"><Label kind="MATERIAL DETAIL" name="Glare Hover"/>
        <div className="effect-stage glare-stage">{interactive?<GlareHover key={glareReplay} className="glare-object" width="100%" height="126px" background="linear-gradient(135deg,#36436f,#171f38 52%,#553f68)" borderColor="#d2ceff44" borderRadius="14px" glareOpacity={.56} glareSize={32} intro={glareActive} transitionDuration={550}><div className="glass-chip"><span>✧</span><strong>Studio glass</strong><small>Premium surface</small></div></GlareHover>:<div className="glare-object static-glare"><div className="glass-chip"><span>✧</span><strong>Studio glass</strong><small>Premium surface</small></div></div>}</div>
        <div className="effect-bottom"><button className="small-control" disabled={!interactive} onClick={()=>{setGlareActive(true);setGlareReplay(n=>n+1)}}>Play sheen ↻</button><Doc name="Source" href={links.glare}/></div>
     </article>
     <article className="effect-card tilt-tile"><div className="tilt-meta"><Label kind="3D PRESENTATION" name="Tilted Card"/><p>Showcase a product, creator identity or premium membership card.</p><button className="small-control" onClick={()=>setFlipped(f=>!f)}>{flipped?'Show front':'Flip card'} ↻</button><Doc name="Source" href={links.tilt}/></div><div className="tilt-stage">{interactive?<TiltedCard className="studio-tilted-card" containerWidth="100%" containerHeight="230px" imageWidth="100%" imageHeight="225px" radius={15} rotateAmplitude={12} scaleOnHover={1.02} glare={.72} intro={false} gyroscope={false} showTooltip={false} flipped={flipped} onFlip={()=>setFlipped(f=>!f)} backContent={<IdentityCard back/>}><IdentityCard/></TiltedCard>:<div className="static-identity"><IdentityCard back={flipped}/></div>}</div></article>
     <article className="effect-card aura-tile"><Label kind="WEBGL BACKGROUND" name="Aurora"/><div className="aura-sample" aria-hidden="true"><div/><div/><div/></div><div className="effect-bottom"><a className="small-control" href="#experience">See live scene ↑</a><Doc name="Source" href={links.aurora}/></div></article>
   </div>
   <p className="showcase-note" role="status">{interactive?'Live effects enabled. Use Before or Pause motion to compare the static version.':'Motion is off. All content and actions remain available.'}</p>
 </section>
}
