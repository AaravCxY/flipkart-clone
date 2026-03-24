import { Link } from 'react-router-dom';
import {
  FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail,
  FiSmartphone, FiShield, FiStar, FiTruck,
} from 'react-icons/fi';
import './Footer.css';

const footerLinks = {
  about: [
    { label: 'Contact Us', href: '#' },
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Flipkart Stories', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Corporate Information', href: '#' },
  ],
  help: [
    { label: 'Payments', href: '#' },
    { label: 'Shipping', href: '#' },
    { label: 'Cancellation & Returns', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'Report Infringement', href: '#' },
  ],
  policy: [
    { label: 'Return Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
    { label: 'Security', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Sitemap', href: '#' },
    { label: 'EPR Compliance', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__container">
          {/* ── About ── */}
          <div className="footer__col">
            <h4 className="footer__heading">ABOUT</h4>
            <ul className="footer__list">
              {footerLinks.about.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* ── Help ── */}
          <div className="footer__col">
            <h4 className="footer__heading">HELP</h4>
            <ul className="footer__list">
              {footerLinks.help.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* ── Consumer Policy ── */}
          <div className="footer__col">
            <h4 className="footer__heading">CONSUMER POLICY</h4>
            <ul className="footer__list">
              {footerLinks.policy.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* ── Social / Mail ── */}
          <div className="footer__col">
            <h4 className="footer__heading">SOCIAL</h4>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Facebook"><FiFacebook /></a>
              <a href="#" className="footer__social-link" aria-label="Twitter"><FiTwitter /></a>
              <a href="#" className="footer__social-link" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" className="footer__social-link" aria-label="YouTube"><FiYoutube /></a>
            </div>
            <h4 className="footer__heading footer__heading--mt">MAIL US</h4>
            <p className="footer__mail">
              <FiMail className="footer__mail-icon" />
              support@flipkartclone.com
            </p>
            <h4 className="footer__heading footer__heading--mt">REGISTERED OFFICE</h4>
            <p className="footer__address">
              Flipkart Clone Pvt Ltd,<br />
              Buildings Alyssa, Begonia &<br />
              Clove Embassy Tech Village,<br />
              Bengaluru, 560103
            </p>
          </div>
        </div>
      </div>

      {/* ── Trust Badges ── */}
      <div className="footer__trust">
        <div className="footer__container footer__trust-inner">
          <div className="footer__trust-item">
            <FiTruck className="footer__trust-icon" />
            <span>Free Delivery</span>
          </div>
          <div className="footer__trust-item">
            <FiShield className="footer__trust-icon" />
            <span>Secure Payment</span>
          </div>
          <div className="footer__trust-item">
            <FiStar className="footer__trust-icon" />
            <span>Top Quality</span>
          </div>
          <div className="footer__trust-item">
            <FiSmartphone className="footer__trust-icon" />
            <span>24/7 Support</span>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer__bottom">
        <div className="footer__container footer__bottom-inner">
          <span className="footer__copy">© 2024 Flipkart Clone. All rights reserved.</span>
          <div className="footer__bottom-social">
            <a href="#" aria-label="Facebook"><FiFacebook /></a>
            <a href="#" aria-label="Twitter"><FiTwitter /></a>
            <a href="#" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" aria-label="YouTube"><FiYoutube /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
