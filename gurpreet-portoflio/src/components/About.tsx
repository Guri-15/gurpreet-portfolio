import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = ['Figma', 'Framer', 'Webflow', 'After Effects', 'Illustrator', 'Prototyping', 'Design Systems', 'User Research'];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      leftRef.current,
      { x: -60, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
    gsap.fromTo(
      rightRef.current,
      { x: 60, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
      }
    );
  }, []);

  return (
    <section id='about' ref={sectionRef} className='py-28' style={{ borderBottom: '1px solid #1e1e1e' }}>
      <div className='layout grid md:grid-cols-2 gap-16 md:gap-24'>
        <div ref={leftRef} className='opacity-0'>
          <span className='text-muted text-xs uppercase tracking-widest mb-6 block'>About</span>
          <h2 className='font-display font-bold text-[clamp(2rem,4vw,3.5rem)] text-light leading-tight mb-8'>
            Designing with<br />
            <span className='text-accent'>purpose</span> &amp; passion
          </h2>
          <p className='text-muted leading-relaxed mb-4'>
            I&apos;m a UI/UX designer with 5+ years of experience crafting digital products that people love to use. I bridge the gap between beautiful design and meaningful user experiences.
          </p>
          <p className='text-muted leading-relaxed'>
            Currently open to freelance projects and full-time opportunities where I can make a real impact.
          </p>
        </div>

        <div ref={rightRef} className='opacity-0'>
          <span className='text-muted text-xs uppercase tracking-widest mb-6 block'>Skills &amp; Tools</span>
          <div className='flex flex-wrap gap-3'>
            {skills.map((skill) => (
              <span
                key={skill}
                className='border border-border text-light text-sm px-4 py-2 rounded-full hover:border-accent hover:text-accent transition-colors duration-300'
              >
                {skill}
              </span>
            ))}
          </div>

          <div className='mt-12 grid grid-cols-2 gap-6'>
            {[
              { num: '50+', label: 'Projects Completed' },
              { num: '5+', label: 'Years Experience' },
              { num: '30+', label: 'Happy Clients' },
              { num: '10+', label: 'Awards Won' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className='font-display font-bold text-4xl text-accent'>{stat.num}</div>
                <div className='text-muted text-sm mt-1'>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
