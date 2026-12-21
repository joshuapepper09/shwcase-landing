import React from 'react';
import type { Metadata } from 'next';

const title = 'SHWCASE | Business tools for independent creators';
const description = 'Practical tools to pitch brands, price your work, and run the deal from first DM to final payment.';
export const metadata: Metadata = {title,description,openGraph:{title,description,url:'https://www.shwcase.app/',siteName:'SHWCASE',type:'website',images:[{url:'/og-cover.png',width:1200,height:630,alt:'SHWCASE'}]},twitter:{card:'summary_large_image',title,description,images:['/og-cover.png']}};

const cherry = '/studio-cherry.jpg';
const pitch = '/studio-sample-pitch.webp';
const quote = '/studio-sample-quote.webp';
const CSS = `.sh-home{min-height:100vh;--paper:#f2efe7;--ink:#16171a;--muted:#55534d;--line:#cfc8bb;--gold:#f5c94c;--mono:ui-monospace,Menlo,Consolas,monospace;background:var(--paper);color:var(--ink);font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;overflow:hidden}
.sh-home *{box-sizing:border-box}.sh-home h1,.sh-home h2,.sh-home h3,.sh-home p,.sh-home figure{margin:0}.sh-home a{color:inherit;text-decoration:none}.sh-home a:focus-visible{outline:3px solid #8a5800;outline-offset:3px}.sh-home-mast{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px clamp(16px,4vw,44px);border-bottom:1px solid var(--line)}.sh-home-logo{display:inline-flex;align-items:center;gap:9px;font-weight:850;font-size:17px;letter-spacing:.06em;min-height:44px}.sh-home-logo i{width:14px;height:14px;border:1.5px solid currentColor;display:inline-block;transform:rotate(-12deg);position:relative}.sh-home-logo i:before{content:'';position:absolute;left:2px;top:5px;width:9px;border-top:1.5px solid currentColor;transform:rotate(-42deg)}.sh-home-mast nav,.sh-home-foot div{display:flex;flex-wrap:wrap;gap:0 18px;align-items:center}.sh-home-mast nav a,.sh-home-foot div a{display:grid;align-items:center;min-height:44px;font-size:13px}.sh-home-mast nav a:hover,.sh-home-foot a:hover{text-decoration:underline;text-underline-offset:3px}
.sh-home-hero{padding:clamp(30px,6vw,76px) clamp(16px,4vw,44px) 35px;display:grid;grid-template-columns:1fr;gap:30px}.sh-home-kicker{display:flex;align-items:center;gap:9px;font:600 10px/1.4 var(--mono);letter-spacing:.10em}.sh-home-kicker i{height:8px;width:8px;background:#b0780e;border-radius:50%;display:inline-block;flex-shrink:0}.sh-home h1,.sh-home h2{font-family:Georgia,serif;font-weight:400;letter-spacing:-.068em;line-height:.98}.sh-home-hero h1{font-size:clamp(52px,9.1vw,108px);margin:17px 0 16px}.sh-home-hero h1 em{font-weight:400;color:#4b4942}.sh-home-deck{max-width:370px;color:var(--muted);margin-bottom:21px!important}.sh-home-action{display:inline-flex;align-items:center;justify-content:space-between;gap:14px;min-height:46px;padding:9px 13px;border:1px solid currentColor;font-size:13px;font-weight:700}.sh-home-action:hover{background:#e8dfcb}.sh-home-action-main{color:#16171a!important;background:var(--gold);border-color:#16171a}.sh-home-action-main:hover{background:#ffdb6e}.sh-home-photo{position:relative;aspect-ratio:1.34;overflow:hidden;background:#311315}.sh-home-photo img{width:100%;height:100%;object-fit:cover;display:block}.sh-home-photo span{position:absolute;top:12px;left:12px;background:#151518;color:#f4efe7;padding:6px 8px;font:600 9px var(--mono);letter-spacing:.09em}.sh-home-herofigure figcaption{display:flex;flex-wrap:wrap;justify-content:space-between;gap:3px 8px;font:600 9px/1.5 var(--mono);letter-spacing:.08em;color:#3a3934;padding-top:10px}
.sh-home-product{background:var(--ink);color:var(--paper);padding:clamp(28px,5vw,60px) clamp(16px,4vw,44px);display:grid;grid-template-columns:1fr;gap:28px}.sh-home-product .sh-home-kicker i{background:var(--gold)}.sh-home-product h2{font-size:clamp(38px,6.8vw,70px);margin:13px 0}.sh-home-product-copy>p:not(.sh-home-kicker){max-width:330px;color:#ccc5b9}.sh-home-price{display:flex;align-items:baseline;gap:11px;flex-wrap:wrap;margin:20px 0 12px}.sh-home-price strong{font:700 15px var(--mono)}.sh-home-price span{font-size:13px;color:#ccc5b9}.sh-home-output{position:relative;min-height:236px;display:grid;grid-template-columns:1fr 1fr;align-items:start;gap:12px;padding:16px 10px 38px;border:1px solid #534d45;background:#242325}.sh-home-output img{width:100%;max-height:375px;min-height:0;object-fit:contain;display:block;box-shadow:0 8px 18px #08080873}.sh-home-output img:nth-child(2){margin-top:18px}.sh-home-output span{position:absolute;bottom:10px;left:10px;font:500 9px/1.4 var(--mono);color:#e0d3bc;letter-spacing:.07em}
.sh-home-steps{display:grid;grid-template-columns:1fr;border-bottom:1px solid var(--line);padding:0 clamp(16px,4vw,44px)}.sh-home-steps article{padding:18px 0;border-bottom:1px solid var(--line)}.sh-home-steps article:last-child{border:0}.sh-home-steps article span{font:600 11px var(--mono);color:#79510d}.sh-home-steps h3{font-size:19px;letter-spacing:-.025em;margin:3px 0 5px}.sh-home-steps p{color:var(--muted);font-size:15px}.sh-home-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 10px;align-items:center;padding:12px clamp(16px,4vw,44px);border-top:1px solid var(--line)}
@media(min-width:690px){.sh-home .sh-home-hero{grid-template-columns:minmax(0,1.04fr) minmax(0,.96fr);align-items:center}.sh-home .sh-home-product{grid-template-columns:minmax(0,.83fr) minmax(0,1.17fr);align-items:center}.sh-home .sh-home-output{padding:20px 16px 38px;gap:15px}.sh-home .sh-home-steps{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.sh-home .sh-home-steps article{border:0;padding:24px 0 29px}}
@media(max-width:355px){.sh-home .sh-home-mast nav{gap:0 9px}.sh-home .sh-home-mast nav a{font-size:11px}.sh-home .sh-home-logo{font-size:15px}.sh-home .sh-home-hero h1{font-size:49px}}
@media(min-width:690px){.sh-home .sh-home-hero h1{font-size:clamp(49px,6.5vw,82px)}}
@media(max-width:355px){.sh-home .sh-home-mast{gap:8px}.sh-home .sh-home-mast nav{gap:0 7px;flex-wrap:nowrap}.sh-home .sh-home-mast nav a{white-space:nowrap;font-size:10.5px}.sh-home .sh-home-mast .sh-home-logo{gap:6px;font-size:14px}.sh-home .sh-home-mast .sh-home-logo i{width:12px;height:12px}.sh-home .sh-home-mast .sh-home-logo i:before{left:1px;top:4px;width:8px}}

.sh-home>header,.sh-home>section,.sh-home>footer{padding-left:max(24px,calc((100vw - 1192px)/2));padding-right:max(24px,calc((100vw - 1192px)/2))}.sh-home .sh-home-mast{padding-top:16px;padding-bottom:16px}.sh-home .sh-home-product{row-gap:24px}@media(max-width:380px){.sh-home>header,.sh-home>section,.sh-home>footer{padding-left:16px;padding-right:16px}}@media(min-width:690px){.sh-home .sh-home-product{column-gap:clamp(34px,6vw,90px)}}`;

const workflow = [
  ['01','Pitch the idea','Show the brand the work you’d make, on one editable page.'],
  ['02','Price the work','Know your own cost floor. Put only the client’s scope and price on the quote.'],
  ['03','Run the deal','Track scope approval, delivery, invoicing, and payment.'],
];
const paths={product:'/studio',instagram:'https://www.instagram.com/shwcase.app/',tiktok:'https://www.tiktok.com/@shwcase.app'};
function ActionLink({href,children,primary=false}:{href:string;children:React.ReactNode;primary?:boolean}) {
  const outbound=href.startsWith('https:');
  return <a className={`sh-home-action ${primary?'sh-home-action-main':''}`} href={href} target={outbound?'_blank':undefined} rel={outbound?'noopener noreferrer':undefined}>{children}</a>;
}
export default function Home(){return <><style>{CSS}</style><main className="sh-home" id="top">
  <header className="sh-home-mast"><a className="sh-home-logo" href="#top" aria-label="SHWCASE home"><i aria-hidden="true"/>SHWCASE</a><nav aria-label="Main navigation"><a href="#tools">Creator tools</a></nav></header>
  <section className="sh-home-hero" aria-labelledby="hero-title">
    <div className="sh-home-herotext">
      <p className="sh-home-kicker"><i/> BUSINESS TOOLS FOR INDEPENDENT CREATORS</p>
      <h1 id="hero-title">Good work.<br/><em>Better deals.</em></h1>
      <p className="sh-home-deck">Practical tools to pitch brands, price your work, and run the deal from first DM to final payment.</p>
      <ActionLink href="#tools" primary>Explore Brand Deal Studio</ActionLink>
    </div>
    <figure className="sh-home-herofigure"><div className="sh-home-photo"><img src={cherry} alt="A cold cherry soda can with ice and cherries, lit deep red"/><span>01 / PITCH EXAMPLE</span></div><figcaption><span>CHERRY AFTER DARK</span><span>FICTIONAL CAMPAIGN</span></figcaption></figure>
  </section>
  <section className="sh-home-product" id="tools" aria-labelledby="tools-title">
    <div className="sh-home-product-copy"><p className="sh-home-kicker"><i/> THE FIRST SHWCASE TOOL</p><h2 id="tools-title">Brand Deal<br/>Studio.</h2><p>Turn one real brand conversation into a pitch, a clean client quote, and a plan for what happens next.</p><div className="sh-home-price"><strong>$29 USD</strong><span>One-time download</span></div><ActionLink href={paths.product} primary>Get Brand Deal Studio</ActionLink></div>
    <div className="sh-home-output" aria-label="Two sample files from Brand Deal Studio"><img src={pitch} alt="The dark, one-page Cherry After Dark example campaign proposal"/><img src={quote} alt="The separate client quote, with the proposed work and a $375 fictional total"/><span>FIG. 01 / PITCH + CLIENT QUOTE</span></div>
  </section>
  <section className="sh-home-steps" aria-label="What the studio helps you do">{workflow.map(([n,title,detail])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{detail}</p></article>)}</section>
  <footer className="sh-home-foot"><a className="sh-home-logo" href="#top"><i aria-hidden="true"/>SHWCASE</a><div><a href={paths.instagram} target="_blank" rel="noopener noreferrer">Instagram</a><a href={paths.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a></div></footer>
</main></>}
