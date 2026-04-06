import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      contentRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      }
    );
  }, []);

  return (
    <section id='contact' ref={sectionRef} className='py-32'>
      <div className='layout text-center' ref={contentRef}>
        <span className='text-muted text-xs uppercase tracking-widest mb-6 block'>Contact</span>
        <h2 className='font-display font-bold text-[clamp(2.5rem,8vw,8rem)] text-light leading-tight mb-8'>
          Let&apos;s Work<br />
          <span className='text-accent'>Together</span>
        </h2>
        <p className='text-muted max-w-md mx-auto mb-12 leading-relaxed'>
          Have a project in mind? I&apos;d love to hear about it. Let&apos;s create something amazing together.
        </p>
        <a
          href='mailto:gurpreet@email.com'
          className='inline-flex items-center gap-3 bg-accent text-bg font-display font-semibold px-10 py-4 rounded-full text-base hover:bg-light transition-colors duration-300'
        >
          Start a Project
          <svg width='16' height='16' viewBox='0 0 14 14' fill='none'>
            <path d='M1 13L13 1M13 1H4M13 1V10' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
          </svg>
        </a>
      </div>
    </section>
  );
}
