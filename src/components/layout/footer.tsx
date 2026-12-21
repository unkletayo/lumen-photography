import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS, SOCIAL_LINKS } from '../../data/site-data';
import { BrandLogo, PartnerBadge } from '../../assets/icons';
import './footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer_wrap">
      <div className="container footer_container">
        <div className="footer_top">
          <div className="footer_brand_col">
            <Link to="/">
              <BrandLogo />
            </Link>
          </div>

          <div className="footer_partner_col">
            <span className="footer_partner_label">Print Partner:</span>
            <PartnerBadge />
          </div>

          <nav className="footer_nav_col" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <Link key={item.label} to={item.href} className="eyebrow footer_link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="footer_socials">
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="eyebrow footer_link"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="footer_legal">
          <span className="eyebrow">LUMEN PHOTOGRAPHY COLLECTIVE INC.</span>
          <span className="eyebrow">STUDIO REG. 4820194</span>
          <span className="eyebrow">
            412 EAST 5TH STREET, SUITE 200, AUSTIN, TX 78701
          </span>
        </div>
      </div>
    </footer>
  );
};
