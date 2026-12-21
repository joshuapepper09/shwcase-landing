import React from 'react'

const items = [
  ['01','Pitch Page','Lead with the idea. Show two relevant pieces of work and give the brand one clear next step.','EDITABLE PPTX'],
  ['02','Deal Workbook','Work out what the job costs you, then build a separate client quote for production, usage and extras.','EDITABLE XLSX'],
  ['03','Deal Tracker','Keep approval, delivery, invoice and payment in view. It’s already a tab in the workbook.','IN THE WORKBOOK'],
  ['04','Rights Negotiation','Read the brand’s rights request, decide what to ask back, and log when each agreed use ends or comes up for renewal.','FIELD GUIDE PDF + EDITABLE XLSX'],
]

export function Studio({ hero, buyUrl }: { hero: string; buyUrl?: string }) {
  return <main className="bd-studio">
    <nav className="bd-nav" aria-label="Studio navigation"><a className="bd-word" href="/" aria-label="SHWCASE home">shwcase</a><a className="bd-over" href="/" style={{textUnderlineOffset:3,paddingBlock:12}}>Back to home</a></nav>
    {!buyUrl && <div className="bd-preview">Private product preview · checkout not connected</div>}
    <header className="bd-hero">
      <div className="bd-copy"><div className="bd-over bd-gold">01 / THE BRAND DEAL KIT</div><h1>Brand Deal<br/>Studio<span>.</span></h1><p>Turn your next brand DM into a pitch and quote you can send.</p>
        <div className="bd-buy">{buyUrl ? <a className="bd-button" href={buyUrl} target="_blank" rel="noopener noreferrer">Get the Studio</a> : <button className="bd-button" type="button" disabled>Get the Studio</button>}<div><strong>$29 USD</strong><span>ONE-TIME</span></div></div>
        <a className="bd-minilink" href="#studio-includes">See what’s inside</a></div>
      <figure className="bd-feature"><div className="bd-paper"><div className="bd-paper-top"><span>CAMPAIGN / 001</span><span>FICTIONAL EXAMPLE</span></div><div className="bd-paper-title">Cherry<br/>After Dark<span>.</span></div><div className="bd-paper-name">Remy Vale for Night Hour Soda</div><img src={hero} alt="Illustrative black cherry soda still with a red can and dark cherries under a spotlight"/><div className="bd-paper-bottom"><span>01 / THE IDEA</span><b>Make the first sip feel like midnight.</b></div></div><figcaption>FIG. 01 / THE INCLUDED PITCH EXAMPLE</figcaption></figure>
    </header>
    <section className="bd-section" id="studio-includes"><div className="bd-over bd-gold">02 / OPEN THE KIT</div><h2>From “let’s collab” to a real offer.</h2><p>Built for the deal you’re working on now. Start with the filled-in example, then replace it with your own.</p>
      <div className="bd-items">{items.map(([n,title,body,fmt]) => <article key={n}><div className="bd-over bd-gold">{n}</div><h3>{title}</h3><p>{body}</p><span className="bd-over">{fmt}</span></article>)}</div></section>
    <section className="bd-section bd-scope"><div><div className="bd-over bd-gold">03 / THE QUOTE</div><h2>Show the work.<br/>Keep your floor private.</h2><p>You set your rates. The workbook separates the price of making the content from additional rights. Export only the client quote, not your internal numbers.</p></div>
      <figure className="bd-quote"><div className="bd-over">EXAMPLE QUOTE / USD</div><dl><div><dt>18-second vertical edit</dt><dd>$375</dd></div><div><dt>30 days organic use</dt><dd>Included</dd></div><div><dt>Paid ads</dt><dd>To discuss</dd></div><div><dt>Exclusivity</dt><dd>To discuss</dd></div></dl><figcaption>Fictional deal. These aren’t suggested rates.</figcaption></figure></section>
    <section className="bd-section bd-questions"><div className="bd-over bd-gold">04 / GOOD TO KNOW</div><h2>Before you start.</h2>
      <details><summary>What do I download?</summary><p>Two PowerPoint files and two Excel workbooks, one blank and one filled example for each, plus a quick-start PDF, a Rights Negotiation Field Guide, and an editable Rights Dates Log. No ongoing subscription.</p></details>
      <details><summary>Do I have to send anything through SHWCASE?</summary><p>No. Edit the files, export the pitch and client quote as PDFs, and send them yourself. You choose what a brand sees.</p></details>
      <details><summary>Is this a contract or a rate calculator?</summary><p>It’s a pitch and quoting toolkit. It calculates a cost floor from your own inputs. It doesn’t tell you what a brand will pay or replace an agreement. The rights guide is educational, not legal advice.</p></details>
    </section>
    <footer className="bd-footer"><a className="bd-word" href="/" aria-label="SHWCASE home">shwcase</a><div><a href="https://www.instagram.com/shwcase.app/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.tiktok.com/@shwcase.app" target="_blank" rel="noopener noreferrer">TikTok</a></div></footer>
  </main>
}
