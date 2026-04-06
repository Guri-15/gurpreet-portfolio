import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { num: '01', title: 'UI/UX Design', desc: 'End-to-end product design from wireframes to polished interfaces that delight users.' },
  { num: '02', title: 'Brand Identity', desc: 'Visual identity systems that communicate your brand\'s personality and values.' },
  { num: '03', title: 'Web Design', desc: 'Responsive, conversion-focused websites built with modern design principles.' },
  { num: '04', title: 'Design Systems', desc: 'Scalable component libraries and design tokens for consistent product experiences.' },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: i * 0.1,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        }
      );
    });
  }, []);

  return (
    <section id='services' ref={sectionRef} className='py-28' style={{ borderBottom: '1px solid #1e1e1e' }}>
      <div className='layout'>
        <span className='text-muted text-xs uppercase tracking-widest mb-6 block'>Services</span>
        <h2 className='font-display font-bold text-[clamp(2rem,5vw,4rem)] text-light leading-tight mb-16'>
          What I <span className='text-accent'>Do</span>
        </h2>

        <div className='grid md:grid-cols-2 gap-px' style={{ background: '#1e1e1e' }}>
          {services.map((s, i) => (
            <div
              key={s.num}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className='bg-bg p-10 group hover:bg-surface transition-colors duration-300 opacity-0'
            >
              <span className='text-muted text-xs font-mono mb-6 block'>{s.num}</span>
              <h3 className='font-display font-semibold text-2xl text-light mb-4 group-hover:text-accent transition-colors duration-300'>
                {s.title}
              </h3>
              <p className='text-muted text-sm leading-relaxed'>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
