import React, { useEffect, useState } from 'react';
import { NAV_ITEMS, SOCIAL_LINKS } from '../../data/siteData';
import { BrandLogo } from '../../assets/Icons';
import './Navbar.css';

interface NavbarProps {
  scrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePreview, setActivePreview] = useState(NAV_ITEMS[0].previewImg);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`nav_wrap ${scrolled || menuOpen ? 'is-solid' : ''}`}>
        <div className="container nav_inner">
          <a
            href="#hero"
            className="nav_brand"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
          >
            <BrandLogo />
          </a>

          <button
            type="button"
            className={`nav_toggle ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="main-nav-drawer"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </header>

      <div
        id="main-nav-drawer"
        className={`nav_menu_wrap ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="container nav_menu_grid">
          <nav className="nav_menu_links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                className="nav_menu_link"
                style={{ transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms' }}
                onMouseEnter={() => setActivePreview(item.previewImg)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav_menu_side">
            <div className="nav_preview_box">
              {NAV_ITEMS.map((item) => (
                <img
                  key={item.label}
                  src={item.previewImg}
                  alt={item.label}
                  className={`nav_preview_img ${
                    activePreview === item.previewImg ? 'is-visible' : ''
                  }`}
                />
              ))}
            </div>

            <a
              href="#exhibitions"
              className="btn btn--yellow nav_join_btn"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#exhibitions');
              }}
            >
              JOIN US
            </a>

            <div className="nav_socials">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="eyebrow nav_social_link"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
