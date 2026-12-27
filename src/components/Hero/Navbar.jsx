import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home', num: '01' },
  { label: 'About', href: '#about', num: '02' },
  { label: 'Skills', href: '#skills', num: '03' },
  { label: 'Contact', href: '#contact', num: '04' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top accent line */}
      <div className='fixed top-0 left-0 right-0 z-[60] h-[3px] bg-red-800' />

      <nav
        className={`sticky top-0 z-50 w-full bg-[#f5f0e8] px-5 md:px-16 lg:px-24 py-0 flex items-stretch justify-between transition-all duration-200 ${scrolled ? 'border-b-2 border-[#0f0f0f]' : 'border-b border-stone-300'
          }`}
        style={{ paddingTop: '3px' }}
      >
        {/* Brand */}
        <a
          href="#home"
          className='font-display text-xl font-extrabold tracking-wider text-[#0f0f0f] uppercase select-none flex items-center pr-8 border-r-2 border-stone-200 py-4 hover:text-red-800 transition-colors duration-200'
        >
          SAGAR<span className='text-red-800 ml-0.5'>.</span>DEV
        </a>

        {/* Desktop Links */}
        <div className='hidden lg:flex items-stretch gap-0 flex-1 pl-2'>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className='group relative flex items-center gap-2 px-5 py-4 text-xs font-mono tracking-[0.15em] text-stone-500 uppercase hover:text-[#0f0f0f] transition-colors duration-200'
            >
              <span className='text-red-800 text-[10px] leading-none'>{link.num}</span>
              {link.label}
              <span className='absolute bottom-0 left-0 h-[2px] w-0 bg-red-800 transition-all duration-300 group-hover:w-full' />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className='hidden lg:flex items-center pl-6 border-l-2 border-stone-200'>
          <a
            href="#contact"
            className='font-mono text-[11px] tracking-[0.2em] uppercase font-bold px-5 py-2 bg-[#0f0f0f] text-[#f5f0e8] hover:bg-red-800 transition-colors duration-200'
          >
            Hire Me →
          </a>
        </div>

        {/* Hamburger */}
        <button
          className='lg:hidden flex items-center text-[#0f0f0f] hover:text-red-800 transition-colors px-2'
          onClick={() => setIsOpen(!isOpen)}
          aria-label='Toggle menu'
        >
          {isOpen ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className='lg:hidden fixed top-[55px] right-0 left-0 z-40 bg-[#f5f0e8] border-b-2 border-[#0f0f0f] px-5 py-6 flex flex-col gap-0'>
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className='flex items-center gap-3 py-4 border-b border-stone-300 font-mono text-xs tracking-[0.18em] uppercase text-stone-600 hover:text-[#0f0f0f] transition-colors'
            >
              <span className='text-red-800'>{link.num}</span>
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className='mt-4 text-center font-mono text-[11px] tracking-[0.2em] uppercase font-bold px-5 py-3 bg-[#0f0f0f] text-[#f5f0e8] hover:bg-red-800 transition-colors'
          >
            Hire Me →
          </a>
        </div>
      )}
    </>
  )
}

export default Navbar
