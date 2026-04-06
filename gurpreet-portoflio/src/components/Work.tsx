import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: '01',
    title: 'Brand Identity System',
    category: 'Branding · Visual Design',
    year: '2024',
    color: '#c8f04d',
  },
  {
    number: '02',
    title: 'E-Commerce Redesign',
    category: 'UI/UX · Web Design',
    year: '2024',
    color: '#f0ede6',
  },
  {
    number: '03',
    title: 'Mobile App Design',
    category: 'Product Design · Prototyping',
    year: '2023',
    color: '#c8f04d',
  },
  {
    number: '04',
    title: 'Design System',
    category: 'UI Design · Documentation',
    year: '2023',
    color: '#f0ede6',
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: headingRef.current, start: 'top 85%' },
      }
    );

    itemsRef.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        }
      );
    });
  }, []);

  return (
    <section id='work' ref={sectionRef} className='py-28' style={{ borderBottom: '1px solid #1e1e1e' }}>
      <div className='layout'>
        <div ref={headingRef} className='flex items-end justify-between mb-16 opacity-0'>
          <h2 className='font-display font-bold text-[clamp(2rem,5vw,4rem)] text-light leading-tight'>
            Selected<br />
            <span className='text-accent'>Work</span>
          </h2>
          <span className='text-muted text-sm hidden md:block'>( {projects.length} projects )</span>
        </div>

        <div className='flex flex-col'>
          {projects.map((p, i) => (
            <div
              key={p.number}
              ref={(el) => { if (el) itemsRef.current[i] = el; }}
              className='group flex items-center justify-between py-7 cursor-pointer opacity-0'
              style={{ borderTop: '1px solid #1e1e1e' }}
            >
              <div className='flex items-center gap-6 md:gap-10'>
                <span className='text-muted text-xs font-mono'>{p.number}</span>
                <div>
                  <h3
                    className='font-display font-semibold text-xl md:text-3xl text-light group-hover:text-accent transition-colors duration-300'
                  >
                    {p.title}
                  </h3>
                  <p className='text-muted text-xs mt-1'>{p.category}</p>
                </div>
              </div>
              <div className='flex items-center gap-6'>
                <span className='text-muted text-sm hidden md:block'>{p.year}</span>
                <div
                  className='w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300'
                >
                  <svg width='14' height='14' viewBox='0 0 14 14' fill='none' className='group-hover:text-bg text-muted transition-colors duration-300'>
                    <path d='M1 13L13 1M13 1H4M13 1V10' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                  </svg>
                </div>
              </div>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #1e1e1e' }} />
        </div>
      </div>
    </section>
  );
}
