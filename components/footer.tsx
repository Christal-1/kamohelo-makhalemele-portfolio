import Link from 'next/link';
import { ArrowUpRight, ArrowUp, Mail, Download } from 'lucide-react';
import { linkedin, email } from '@/lib/content';

const footerLinks = [
  ['Story', '/#story'],
  ['Mindset', '/#mindset'],
  ['Experience', '/#experience'],
  ['Expertise', '/#expertise'],
  ['Selected work', '/#work'],
  ['Education', '/#education'],
  ['Contact', '/#contact'],
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#main" className="footer-mark" aria-label="Back to top">
            KM<span>.</span>
          </a>

          <p>
            Marketing perspective.
            <br />
            Commercial understanding.
          </p>
        </div>

        <div className="footer-note">
          <span className="footer-eyebrow">
            A thoughtful approach to growth
          </span>

          <p>
            Connecting people, products and opportunities through a
            considered commercial lens.
          </p>
        </div>

        <nav className="footer-navigation" aria-label="Footer navigation">
          <span className="footer-eyebrow">Explore</span>

          {footerLinks.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="footer-social">
          <span className="footer-eyebrow">Connect</span>

          <a href={`mailto:${email}`}>
            Email Kamohelo
            <Mail size={14} aria-hidden="true" />
          </a>

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Kamohelo's LinkedIn profile in a new tab"
          >
            LinkedIn
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <a
            href="/Kamohelo-Makhalemele-Resume.pdf"
            download
            aria-label="Download Kamohelo Makhalemele's résumé PDF"
          >
            Download résumé
            <Download size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <small>
          © {new Date().getFullYear()} Kamohelo Makhalemele. All rights reserved.
        </small>

        <span className="footer-bottom-note">
          MARKETING · BRAND · COMMERCE
        </span>

        <a className="back-to-top" href="#main">
          Back to top
          <ArrowUp size={13} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
