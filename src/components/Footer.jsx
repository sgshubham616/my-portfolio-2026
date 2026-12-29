
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Shubham<span>.</span>
          </Link>

          <p>
            Electrical Engineer exploring software development,
            application building and modern web technologies.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-social">
          <h3>Connect</h3>

          <a
            href="https://github.com/sgshubham616"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="YOUR_LINKEDIN_URL"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Shubham Gautam.
          Built with React.
        </p>

        <Link to="/">Back to top ↑</Link>
      </div>
    </footer>
  )
}

export default Footer
