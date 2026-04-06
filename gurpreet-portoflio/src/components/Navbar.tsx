import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className='fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[4%] py-6'
      style={{ borderBottom: '1px solid #1e1e1e', background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(12px)' }}
    >
      <span className='font-display text-lg font-bold tracking-tight text-light'>
        Gurpreet<span className='text-accent'>.</span>
      </span>

      <ul className='hidden md:flex items-center gap-10 text-sm text-muted font-primary'>
        {['Work', 'About', 'Services', 'Contact'].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className='hover:text-light transition-colors duration-300'
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <a
        href='mailto:gurpreet@email.com'
        className='hidden md:inline-flex items-center gap-2 border border-border px-5 py-2 text-sm text-light rounded-full hover:bg-accent hover:text-bg hover:border-accent transition-all duration-300'
      >
        Let&apos;s Talk
      </a>
    </nav>
  );
}
