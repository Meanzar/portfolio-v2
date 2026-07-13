import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './detail.css'

gsap.registerPlugin(ScrollTrigger)

export default function DetailItem({ detail, index }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.detail-row', containerRef.current);

      rows.forEach((row, idx) => {
        const image = row.querySelector('.project-image');
        const text = row.querySelector('.project-description');
        // Image et texte glissent depuis des côtés opposés et convergent
        // vers le centre, en alternance selon la ligne (row-normal/row-reverse).
        const fromX = idx % 2 === 0 ? -60 : 60;

        gsap.fromTo(
          [image, text],
          { opacity: 0, x: (i) => (i === 0 ? fromX : -fromX) },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Parallax léger : l'image "traîne" un peu par rapport au scroll,
        // ce qui donne une sensation de profondeur pendant que la ligne défile.
        gsap.to(image, {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [detail]);

  return (
    <div className="container-details" ref={containerRef} key={index}>
      {detail.descriptions?.map((descObj: { description: string }, idx: number) => (
        <div
          className={`detail-row ${idx % 2 === 0 ? 'row-normal' : 'row-reverse'}`}
          key={idx}
        >
          <img src={detail.imgs[idx].img} className="project-image" alt="screen du projet" />
          <p className="project-description">{descObj.description}</p>
        </div>
      ))}
    </div>
  );
}
