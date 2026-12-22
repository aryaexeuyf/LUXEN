const modes = [
  { number: "01", name: "Photo", tag: "Still moments", text: "A considered frame, with the essentials always within reach.", mark: "◉" },
  { number: "02", name: "Video", tag: "Motion, in focus", text: "Move from a quick clip to a story without losing your rhythm.", mark: "▣" },
  { number: "03", name: "Portrait", tag: "Depth & presence", text: "Give your subject room to stand out. Keep the moment natural.", mark: "◎" },
  { number: "04", name: "Pro", tag: "Your decisions", text: "A direct workspace for people who prefer to shape every frame.", mark: "⌘" }
];

function Wordmark({ footer = false }) {
  return <a className={"wordmark" + (footer ? " wordmark-footer" : "")} href="#top" aria-label="LUXEN home">LUXEN<span className="wordmark-dot">.</span></a>;
}

function CameraArtwork() {
  return (
    <div className="camera-stage" aria-label="Abstract camera-inspired LUXEN artwork" role="img">
      <div className="stage-index">L / 01</div>
      <div className="camera-body">
        <div className="camera-topline"><span /><span /><span /></div>
        <div className="camera-viewfinder"><i /></div>
        <div className="camera-lens-outer"><div className="camera-lens-mid"><div className="camera-lens-inner"><span /></div></div></div>
        <div className="camera-grip" />
        <div className="camera-label">LUXEN <small>OPTICAL STUDY</small></div>
        <div className="camera-dial"><span /></div>
      </div>
      <div className="stage-caption"><span>FORM / FUNCTION</span><span>EST. 2026</span></div>
      <div className="stage-orbit orbit-one" />
      <div className="stage-orbit orbit-two" />
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="header-inner">
          <Wordmark />
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#approach">Approach</a>
            <a href="#modes">Modes</a>
            <a href="#design">Design</a>
          </nav>
          <a className="header-cta" href="#modes">Explore LUXEN <span>↗</span></a>
        </div>
      </header>

      <section className="hero section-shell">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A CAMERA EXPERIENCE</p>
          <h1>The art<br />of <em>seeing.</em></h1>
          <p className="hero-description">A quieter interface. A clearer point of view. LUXEN is shaped around the simple idea that the best camera is the one that lets you stay in the moment.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#approach">Discover the approach <span>↗</span></a>
            <a className="text-link" href="#modes">Explore the modes <span>↓</span></a>
          </div>
          <div className="hero-footnote"><span>01 — 04</span><span>MADE FOR THE MOMENT</span></div>
        </div>
        <CameraArtwork />
      </section>

      <div className="principle-strip" aria-label="LUXEN principles">
        <span>INTENTION OVER DISTRACTION</span><i />
        <span>CONTROL WITHOUT CLUTTER</span><i />
        <span>KEEP THE MOMENT</span>
      </div>

      <section className="approach section-shell" id="approach">
        <div className="section-kicker"><span>01 / THE APPROACH</span><span>LESS, BUT BETTER</span></div>
        <div className="approach-grid">
          <h2>Technology should<br />get out of the <em>way.</em></h2>
          <div className="approach-copy">
            <p className="lead">The moment happens once. Your camera should feel ready for it.</p>
            <p>LUXEN brings the camera experience back to what matters: a clear view, thoughtful controls, and a workspace that feels natural from the first touch.</p>
            <a className="underlined-link" href="#design">The thinking behind LUXEN <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="modes-section" id="modes">
        <div className="section-shell">
          <div className="section-kicker"><span>02 / THE TOOLKIT</span><span>FOUR WAYS TO FRAME</span></div>
          <div className="modes-heading">
            <h2>One viewfinder.<br /><em>Many perspectives.</em></h2>
            <p>Move between the ways you capture, with a consistent interface that keeps your attention on the subject.</p>
          </div>
          <div className="mode-grid">
            {modes.map((mode) => (
              <article className="mode-card" key={mode.number}>
                <div className="mode-card-top"><span>{mode.number} / 04</span><span className="mode-mark" aria-hidden="true">{mode.mark}</span></div>
                <div className="mode-card-bottom"><span className="mode-tag">{mode.tag}</span><h3>{mode.name}</h3><p>{mode.text}</p></div>
                <span className="mode-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="design-section section-shell" id="design">
        <div className="section-kicker"><span>03 / THE DETAILS</span><span>BUILT AROUND YOU</span></div>
        <div className="design-grid">
          <div className="design-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> A MORE CONSIDERED FLOW</p>
            <h2>Everything in<br />its <em>right place.</em></h2>
            <p>Clear hierarchy keeps the viewfinder open. Controls stay close when you need them, and step back when you do not.</p>
            <div className="detail-list">
              <div><span>01</span><p><b>Quiet by design</b><small>A visual language that gives the frame room to breathe.</small></p></div>
              <div><span>02</span><p><b>Direct control</b><small>Important adjustments, easy to find and understand.</small></p></div>
              <div><span>03</span><p><b>Made to move</b><small>A considered layout for one hand and everyday use.</small></p></div>
            </div>
          </div>
          <div className="interface-art" aria-label="Abstract camera interface design study" role="img">
            <div className="interface-top"><span>LUXEN / VIEWFINDER</span><span>● REC STUDY</span></div>
            <div className="interface-frame"><div className="frame-crosshair">＋</div><div className="frame-sun" /><div className="frame-horizon" /><div className="frame-mountain mountain-a" /><div className="frame-mountain mountain-b" /><span className="frame-label">FRAME 001</span></div>
            <div className="interface-controls"><span>PHOTO</span><span>1×</span><span className="shutter"><i /></span><span>4:3</span><span>AUTO</span></div>
            <div className="interface-caption"><span>UI STUDY / 01</span><span>FIG. A</span></div>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="section-shell closing-inner">
          <p className="eyebrow"><span className="eyebrow-line" /> LUXEN / THE ART OF SEEING</p>
          <h2>Stay with<br /><em>the moment.</em></h2>
          <a className="button button-dark" href="#top">Back to the beginning <span>↑</span></a>
          <span className="closing-index">END OF INTRODUCTION / 2026</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <div><Wordmark footer /><p className="footer-note">A camera experience shaped around the moment.</p></div>
          <div className="footer-right"><span>INDEPENDENT CONCEPT / 2026</span><a href="#top">BACK TO TOP ↑</a></div>
        </div>
      </footer>
    </main>
  );
}
