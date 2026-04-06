export default function Footer() {
  return (
    <footer
      className='py-8'
      style={{ borderTop: '1px solid #1e1e1e' }}
    >
      <div className='layout flex flex-col md:flex-row items-center justify-between gap-4'>
        <span className='font-display font-bold text-light'>
          Gurpreet<span className='text-accent'>.</span>
        </span>
        <span className='text-muted text-xs'>
          © {new Date().getFullYear()} — All rights reserved
        </span>
        <div className='flex items-center gap-6 text-muted text-xs'>
          {['Dribbble', 'Behance', 'LinkedIn', 'Twitter'].map((s) => (
            <a key={s} href='#' className='hover:text-light transition-colors duration-300'>{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
