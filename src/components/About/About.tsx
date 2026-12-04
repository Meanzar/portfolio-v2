/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useMemo, useRef } from 'react';
import profil from '../../assets/romain.jpg';

import { gsap } from 'gsap';

import './about.css';

type WordProps = { children: React.ReactNode; accent?: boolean };

declare global {
  namespace JSX {
    interface IntrinsicElements {
      div: any;
      a: any;
      span: any;
      header: any;
      img: any;
      h1: any;
      br: any;
      p: any;
      strong: any;
    }
  }
}

function Word({ children, accent = false }: WordProps) {
  return (
    <span className="word-mask">
      <span className={`word-inner${accent ? ' accent' : ''}`}>{children}</span>
    </span>
  );
}
function Words({ text, accentFrom = Infinity }) {
  return text.split(' ').map((w, i) => (
    <React.Fragment key={i}>
      <Word accent={i >= accentFrom}>{w}</Word>{' '}
    </React.Fragment>
  ));
}


const VERTICAL_RANGE = [4, 92]; 
const HORIZONTAL_OFFSET_RANGE = [4, 12.5]; 
const ANIM_DURATION_RANGE = [3, 5.6];
const SLOT_MARGIN_RATIO = 0.18; 

const randomBetween = (min, max) => Math.random() * (max - min) + min;

function buildChipLayouts(chips) {
  const sides = { left: [], right: [] };
  chips.forEach((_, i) => {
    sides[i % 2 === 0 ? 'left' : 'right'].push(i);
  });

  const layouts = new Array(chips.length);
  const [rangeStart, rangeEnd] = VERTICAL_RANGE;

  Object.entries(sides).forEach(([side, indices]) => {
    const slotHeight = (rangeEnd - rangeStart) / indices.length;
    const margin = slotHeight * SLOT_MARGIN_RATIO;

    indices.forEach((chipIndex, slot) => {
      const slotStart = rangeStart + slot * slotHeight;
      const top = randomBetween(slotStart + margin, slotStart + slotHeight - margin);

      layouts[chipIndex] = {
        top: `${top.toFixed(1)}%`,
        [side]: `-${randomBetween(...HORIZONTAL_OFFSET_RANGE).toFixed(1)}%`,
        anim: Math.random() < 0.5 ? 'floaty' : 'floaty2',
        duration: `${randomBetween(...ANIM_DURATION_RANGE).toFixed(1)}s`,
      };
    });
  });

  return layouts;
}

const TECH_CHIPS = [
  { icon: '⚛', label: 'React' },
  { icon: '▲', label: 'Next.js' },
  { icon: '🍃', label: 'Mongodb' },
  { icon: '☁️', label: 'AWS Cloud' },
  { icon: '🚀', label: 'Postman' },
  { icon: '🖊', label: 'TypeScript' },
];

export default function About(): JSX.Element {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const chipLayouts = useMemo(() => buildChipLayouts(TECH_CHIPS), []);

  useEffect(() => {
    const hero = heroRef.current;
    const glow = hero.querySelector('.hero-glow');

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      glow.style.transform = `translate(${(x - r.width * 0.5) * 0.08}px, ${(y - r.height * 0.5) * 0.08}px)`;
    };
    hero.addEventListener('mousemove', onMove);

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.from('.hero-badge', { duration: 0.7, opacity: 0, y: -16 })
      .to('.word-inner', {
        y: '0%',
        rotate: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.045,
      }, '-=0.25')
      .from('.hero-bio', { duration: 0.9, opacity: 0, y: 24 }, '-=0.5')
      .from('.hero-actions', { duration: 0.8, opacity: 0, y: 18 }, '-=0.55')
      .from('.hero-facts > *', { duration: 0.7, opacity: 0, y: 18, stagger: 0.1 }, '-=0.5')
      .from('.profile-image-frame', { duration: 0.9, opacity: 0, scale: 0.75, ease: 'back.out(1.6)' }, '-=1')
      .from('.floating-chip', { duration: 0.7, opacity: 0, y: 24, stagger: 0.12 }, '-=0.4')
      .from('.social-link', { duration: 0.8, opacity: 0, y: 24 }, '-=0.3');

    return () => {
      hero.removeEventListener('mousemove', onMove);
      tl.kill();
    };
  }, []);

  return (
    <header id="about" className="hero" ref={heroRef}>
      <div className="hero-glow" aria-hidden="true"></div>
      <div className="hero-inner">
        <div className="hero-text">
          <div className="hero-badge">
            <span className="hero-dot"></span>
            Disponible pour un poste ou une mission freelance
          </div>

          <h1 className="hero-title">
            <Words text="Ce qu'on ne voit pas tient le reste." accentFrom={5} />
          </h1>

          <div className="hero-bio">
            <p>
              <strong>Romain Danizel</strong>, développeur fullstack depuis 2019, plutôt côté
              backend (Next.js, Express, MongoDB). Je soigne ce qui ne se voit pas : validation,
              authentification, cas limites. Comme au cinéma, c'est le hors-champ qui fait tenir le plan.
            </p>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">Voir mes projets <span>↓</span></a>
            <a href="mailto:romain.danizel.pro@gmail.com" className="btn btn-secondary">Me contacter</a>
          </div>

          <div className="hero-facts">
            <div className="fact">
              <div className="fact-value">2019</div>
              <div className="fact-label">Début de carrière</div>
            </div>
            <div className="fact">
              <div className="fact-value">Fullstack</div>
              <div className="fact-label">Spécialité</div>
            </div>
            <div className="fact">
              <div className="fact-value">Web &amp; Cinéma</div>
              <div className="fact-label">Passions</div>
            </div>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <div className="hero-photo-block"></div>
          <div className="profile-image-frame">
            <img src={profil} alt="Portrait de Romain Danizel" className="profile-image" />
          </div>

          {TECH_CHIPS.map((chip, i) => {
            const layout = chipLayouts[i];
            return (
              <div
                key={chip.label}
                className="floating-chip"
                style={{
                  top: layout.top,
                  bottom: layout.bottom,
                  left: layout.left,
                  right: layout.right,
                  animationName: layout.anim,
                  animationDuration: layout.duration,
                }}
              >
                {chip.icon} {chip.label}
              </div>
            );
          })}

          <div className="social-link">
            <a href="https://github.com/Meanzar" className="social-icon github" aria-label="GitHub Profile" target="_blank" rel="noreferrer">
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/romain-danizel-2757ba1a3/" className="social-icon linkedin" aria-label="LinkedIn Profile" target="_blank" rel="noreferrer">
              <span className="sr-only">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
