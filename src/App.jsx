import { useState } from 'react';
import './App.css';
import { FaInstagram, FaTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';

function App() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // In a real app, send to backend here
    }
  };

  return (
    <div className="landing-page">
      <header className="header">
        <img src="/assets/logo_dark.png" alt="Chai Culture Logo" className="logo" />
      </header>

      <main className="hero-section">
        <div className="hero-backdrop">
          <img src="/assets/hero_bg.png" alt="Royal Chai Setting" className="hero-img" />
          <div className="overlay"></div>
        </div>

        <div className="content-container">
          <div className="content-wrapper">
            <span className="badge">Launching Soon</span>
            <h1 className="headline">Brew the Royal Tradition</h1>
            <p className="description">
              Experience the authentic taste of royal Indian households.
              Our premium instant chai premix brings heritage, warmth, and elegance to your cup.
            </p>

            {!submitted ? (
              <form className="signup-form" onSubmit={handleSubmit}>
                <div className="input-group">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="email-input"
                  />
                  <button type="submit" className="notify-btn">
                    Notify Me
                  </button>
                </div>
                <p className="antispam">Join 900+ others on the waitlist.</p>
              </form>
            ) : (
              <div className="success-message">
                <h3>Welcome to the Royal Circle.</h3>
                <p>We'll notify you when the brewing begins.</p>
              </div>
            )}

            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" className="social-icon" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" className="social-icon" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" className="social-icon" aria-label="LinkedIn"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2026 Chai Culture. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
