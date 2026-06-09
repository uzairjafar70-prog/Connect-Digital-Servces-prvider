import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Connect</h3>
          <p>Connect simplifies booking trusted professionals for your home services. Find verified providers with transparent pricing and real-time communication.</p>
        </div>

        <div className="footer-section">
          <h3>Services</h3>
          <ul>
            <li><a href="#plumbers">Plumbers</a></li>
            <li><a href="#electricians">Electricians</a></li>
            <li><a href="#mechanics">Mechanics</a></li>
            <li><a href="#more">And More</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Legal</h3>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#security">Security</a></li>
            <li><a href="#cookies">Cookie Settings</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Connect With Us</h3>
          <div className="social-links">
            <a href="#facebook">Facebook</a>
            <a href="#twitter">Twitter</a>
            <a href="#instagram">Instagram</a>
            <a href="#linkedin">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Connect. All rights reserved. | Secure. Verified. Professional.</p>
      </div>
    </footer>
  )
}

export default Footer
