import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

export default function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLSpanElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.4 });

    tl.fromTo(badgeRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
      .fromTo(line1Ref.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }, '-=0.3')
      .fromTo(imgRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' }, '-=0.6')
      .fromTo(line2Ref.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }, '-=0.8')
      .fromTo(line3Ref.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }, '-=0.8')
      .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.5')
      .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.3');
  }, []);

  return (
    <section
      className='relative min-h-screen flex flex-col justify-end pb-20 pt-36 overflow-hidden'
      style={{ borderBottom: '1px solid #1e1e1e' }}
    >
      <div className='layout'>

        {/* Badge */}
        <div ref={badgeRef} className='mb-10 opacity-0'>
          <span className='inline-flex items-center gap-2 border border-border rounded-full px-4 py-1.5 text-xs text-muted'>
            <span className='w-1.5 h-1.5 rounded-full bg-accent inline-block animate-pulse' />
            Available for work
          </span>
        </div>

        {/* Line 1 */}
        <div className='overflow-hidden'>
          <div
            ref={line1Ref}
            className='font-display font-bold text-light leading-[0.9] opacity-0'
            style={{ fontSize: 'clamp(3.2rem, 9.5vw, 10rem)' }}
          >
            Gurpreet
          </div>
        </div>

        {/* Line 2 — with inline circular image */}
        <div className='overflow-hidden'>
          <div
            ref={line2Ref}
            className='font-display font-bold text-light leading-[0.9] opacity-0 flex items-center gap-4 flex-wrap'
            style={{ fontSize: 'clamp(3.2rem, 9.5vw, 10rem)' }}
          >
            Singh
            <span
              ref={imgRef}
              className='inline-block rounded-full overflow-hidden opacity-0 flex-shrink-0'
              style={{
                width: 'clamp(70px, 9vw, 130px)',
                height: 'clamp(70px, 9vw, 130px)',
                border: '2px solid #2a2a2a',
                verticalAlign: 'middle',
                position: 'relative',
                top: '0.05em',
              }}
            >
              <Image
                src='/images/large-og.png'
                alt='Gurpreet'
                width={130}
                height={130}
                className='w-full h-full object-cover'
              />
            </span>
          </div>
        </div>

        {/* Line 3 */}
        <div className='overflow-hidden mb-12'>
          <div
            ref={line3Ref}
            className='font-display font-bold leading-[0.9] opacity-0'
            style={{ fontSize: 'clamp(3.2rem, 9.5vw, 10rem)', color: 'var(--color-accent)' }}
          >
            Designer
          </div>
        </div>

        {/* Bottom row */}
        <div
          ref={subRef}
          className='flex flex-col md:flex-row md:items-end justify-between gap-8 opacity-0'
        >
          <p className='text-muted text-sm md:text-base max-w-sm leading-relaxed'>
            Crafting digital experiences that blend aesthetics with function —
            from brand identity to interactive interfaces.
          </p>
          <div className='flex items-center gap-4'>
            <a
              href='#work'
              className='inline-flex items-center gap-3 bg-accent text-bg font-display font-semibold px-7 py-3.5 rounded-full text-sm hover:bg-light transition-colors duration-300'
            >
              View Work
              <svg width='14' height='14' viewBox='0 0 14 14' fill='none'>
                <path d='M1 13L13 1M13 1H4M13 1V10' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
              </svg>
            </a>
            <a
              href='#about'
              className='inline-flex items-center gap-3 border border-border text-light px-7 py-3.5 rounded-full text-sm hover:border-accent hover:text-accent transition-colors duration-300'
            >
              About Me
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className='absolute bottom-8 right-[4%] flex items-center gap-2 text-muted text-xs opacity-0'
      >
        <span>Scroll</span>
        <div className='w-px h-10 bg-border' />
      </div>
    </section>
  );
}
