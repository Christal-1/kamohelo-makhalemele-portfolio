'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const links = [
  { label: 'About', id: 'story' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'expertise' },
  { label: 'Work', id: 'work' },
];

const sectionIds = [
  'story',
  'experience',
  'expertise',
  'work',
  'contact',
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('story');

  const closeMenu = () => setOpen(false);

  const toggleMenu = () => {
    if (open) {
      setOpen(false);
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLButtonElement>('.menu-button')?.focus();
      });
    } else {
      setOpen(true);
    }
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.querySelector<HTMLButtonElement>('.menu-button')?.focus();
      }

      if (event.key === 'Tab') {
        const menuItems = Array.from(
          document.querySelectorAll<HTMLElement>('.nav-open a, .nav-open button')
        );
        if (menuItems.length === 0) return;

        const first = menuItems[0];
        const last = menuItems[menuItems.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('menu-open');
    document.querySelectorAll<HTMLElement>('main, footer').forEach((element) => {
      element.setAttribute('inert', '');
    });
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLAnchorElement>('.nav-open .nav-link')?.focus();
    });

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('menu-open');
      document.querySelectorAll<HTMLElement>('main, footer').forEach((element) => {
        element.removeAttribute('inert');
      });
    };
  }, [open]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const desktopMedia = window.matchMedia('(min-width: 801px)');

    const closeAtDesktop = (event: MediaQueryListEvent | MediaQueryList) => {
      if (event.matches) setOpen(false);
    };

    closeAtDesktop(desktopMedia);
    desktopMedia.addEventListener('change', closeAtDesktop);
    return () => desktopMedia.removeEventListener('change', closeAtDesktop);
  }, []);

  return (
    <header className={open ? 'header header-open' : 'header'}>
      <div className="header-inner">

        {/* Brand */}
        <Link
          href="/"
          className="wordmark"
          onClick={closeMenu}
          aria-label="Kamohelo Makhalemele home"
        >
          <span className="wordmark-icon" aria-hidden="true">
            KM<span>.</span>
          </span>

          <span className="wordmark-copy">
            <strong>KAMOHELO MAKHALEMELE</strong>
            <small>MARKETING &amp; COMMERCIAL STRATEGY</small>
          </span>
        </Link>

        {/* Mobile menu button */}
        <button
          className={open ? 'menu-button menu-button-open' : 'menu-button'}
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={toggleMenu}
        >
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        {/* Main navigation */}
        <nav
          id="primary-navigation"
          className={open ? 'nav nav-open' : 'nav'}
          aria-label="Main navigation"
        >
          {links.map(({ label, id }) => {
            const isActive = activeSection === id;

            return (
              <Link
                key={id}
                href={`/#${id}`}
                className={
                  isActive
                    ? 'nav-link nav-link-active'
                    : 'nav-link'
                }
                aria-current={isActive ? 'location' : undefined}
                onClick={() => {
                  setActiveSection(id);
                  closeMenu();
                }}
              >
                {label}
              </Link>
            );
          })}

          <Link
            className="nav-contact"
            href="/#contact"
            onClick={() => {
              setActiveSection('contact');
              closeMenu();
            }}
          >
            Get in touch
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <a
            className="nav-resume"
            href="/Kamohelo-Makhalemele-Resume.pdf"
            download
            aria-label="Download Kamohelo Makhalemele's résumé PDF"
          >
            Download résumé
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </nav>

      </div>
    </header>
  );
}
