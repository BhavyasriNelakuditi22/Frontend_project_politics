import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="brand">CivicConnect</div>
          <p className="muted">
            Connecting citizens with their representatives — trustworthy, transparent, civic-first.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <h4>Product</h4>
            <ul>
              <li>
                <a href="#">How it works</a>
              </li>
              <li>
                <a href="#">Features</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Community</h4>
            <ul>
              <li>
                <a href="#">Support</a>
              </li>
              <li>
                <a href="#">Moderation</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li>
                <a href="#">Privacy</a>
              </li>
              <li>
                <a href="#">Terms</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <small className="muted">
          © {new Date().getFullYear()} CivicConnect — Built for civic engagement
        </small>
      </div>
    </footer>
  );
}
