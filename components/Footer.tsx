import Newsletter from "./Newsletter";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="nl"><div><h2>Sign up for our newsletter</h2><p>Occasional notes on design and our latest work.</p></div><Newsletter /></div>
      <div className="fcols">
        <div><Logo variant="light" /><p>A creative studio for brands, websites and digital experiences.</p></div>
        <div><h4>Pages</h4><a className="link-draw" href="#home">Home</a><a className="link-draw" href="#work">Work</a><a className="link-draw" href="#services">Services</a><a className="link-draw" href="#studio">Studio</a></div>
        <div><h4>Resources</h4><a className="link-draw" href="#process">Approach</a><a className="link-draw" href="#features">Why Olea</a><a className="link-draw" href="#journal">Journal</a></div>
        <div><h4>Social</h4><a className="link-draw" href="#contact">Instagram</a><a className="link-draw" href="#contact">LinkedIn</a><a className="link-draw" href="#contact">Behance</a></div>
      </div>
      <div className="legal">
        <span className="legal-copy">© 2026 Olea Studio. All rights reserved.</span>
        <span className="legal-credit">
          Designed &amp; Developed by{" "}
          <a
            className="link-draw"
            href="https://whatisthecode.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Whatisthecode
          </a>
        </span>
        <span className="legal-links">
          <a className="link-draw" href="#contact">Privacy</a>
          <a className="link-draw" href="#contact">Terms</a>
        </span>
      </div>
    </div></footer>
  );
}
