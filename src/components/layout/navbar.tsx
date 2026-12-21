import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS, SOCIAL_LINKS } from '../../data/site-data';
import { BrandLogo } from '../../assets/icons';
import './navbar.css';

interface NavbarProps {
  scrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePreview, setActivePreview] = useState(NAV_ITEMS[0].previewImg);
  const location = useLocation();
  const navigate = useNavigate();

  const isSubpage = location.pathname !== '/';

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    navigate(href);
  };

  return (
    <>
      <header className={`nav_wrap ${scrolled || menuOpen || isSubpage ? 'is-solid' : ''}`}>
        <div className="container nav_inner">
          <Link to="/" className="nav_brand" onClick={() => setMenuOpen(false)}>
            <BrandLogo />
          </Link>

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
              <Link
                key={item.label}
                to={item.href}
                className="nav_menu_link"
                style={{
                  transitionDelay: menuOpen ? `${idx * 45}ms` : '0ms',
                  color: location.pathname === item.href ? 'var(--color-yellow)' : undefined,
                }}
                onMouseEnter={() => setActivePreview(item.previewImg)}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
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

            <button
              type="button"
              className="btn btn--yellow nav_join_btn"
              onClick={() => handleNav('/workshops')}
            >
              JOIN A WORKSHOP
            </button>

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
