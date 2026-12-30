import React, { useState, useEffect } from 'react'
import portfolioimg from '../../assets/Porfolio_image.png'
import github from '../../assets/github-svgrepo-com.svg'
import insta from '../../assets/instagram-1-svgrepo-com.svg'
import linkedin from '../../assets/instagram-one-svgrepo-com.svg'
import leetcode from '../../assets/leetcode.svg'

const ROLES = ['Web Developer', 'CS Student', 'CTF Enthusiast', 'Builder']

export default function Center() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const role = ROLES[roleIndex]
    let i = typing ? displayed.length : displayed.length - 1
    const interval = setInterval(() => {
      if (typing) {
        if (i <= role.length) {
          setDisplayed(role.slice(0, i))
          i++
        } else {
          clearInterval(interval)
          setTimeout(() => setTyping(false), 1200)
        }
      } else {
        if (i >= 0) {
          setDisplayed(role.slice(0, i))
          i--
        } else {
          clearInterval(interval)
          setRoleIndex((prev) => (prev + 1) % ROLES.length)
          setTyping(true)
        }
      }
    }, typing ? 55 : 35)
    return () => clearInterval(interval)
  }, [roleIndex, typing])

  return (
    <div id="home" className='relative w-full'>

      {/* ── Running tape top ── */}
      <div className='w-full overflow-hidden border-b-2 border-[#0f0f0f] bg-[#0f0f0f] py-2'>
        <div className='flex whitespace-nowrap animate-marquee gap-0'>
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className='font-mono text-[10px] tracking-[0.2em] text-[#f5f0e8] uppercase px-6 border-r border-stone-700'>
              Sagar Attri &nbsp;·&nbsp; Open to Internships &nbsp;·&nbsp; Full-Stack Dev &nbsp;·&nbsp; Cybersecurity
            </span>
          ))}
        </div>
      </div>

      {/* ── Main hero grid ── */}
      <div className='grid grid-cols-1 lg:grid-cols-[1fr_auto] items-stretch min-h-[calc(100vh-120px)]'>

        {/* ── Left: Name + content ── */}
        <div className='flex flex-col justify-between px-5 md:px-16 lg:px-24 pt-10 pb-8 border-r-0 lg:border-r-2 border-[#0f0f0f]'>

          {/* Top section */}
          <div>
            {/* Status badge */}
            <div className='flex items-center gap-3 mb-6'>
              <span className='flex items-center gap-2'>
                <span className='relative flex h-2 w-2'>
                  <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75' />
                  <span className='relative inline-flex rounded-full h-2 w-2 bg-green-500' />
                </span>
                <span className='font-mono text-[10px] tracking-[0.2em] text-green-700 uppercase'>Available for Work</span>
              </span>
              <span className='font-mono text-[10px] text-stone-400'>·</span>
              <span className='font-mono text-[10px] tracking-[0.2em] text-stone-400 uppercase'>India</span>
            </div>

            {/* Giant name with I'M and Desktop Doodle Arrow */}
            <div className='mb-4 overflow-visible relative'>

              {/* I'M prefix */}
              <p className="font-syne font-bold text-2xl sm:text-3xl lg:text-4xl text-stone-700 tracking-tight mb-1 select-none">
                I'M
              </p>

              {/* Name + Doodle Arrow pointing to portrait */}
              <div className="relative w-fit">
                <div className='flex flex-wrap items-baseline gap-x-4 gap-y-1'>
                  <h1
                    className='font-display font-extrabold text-[clamp(48px,8vw,100px)] leading-[0.95] tracking-[-0.03em] text-[#0f0f0f] glitch select-none uppercase'
                    data-text='SAGAR'
                  >
                    SAGAR
                  </h1>
                  <h1
                    className='font-display font-extrabold text-[clamp(48px,8vw,100px)] leading-[0.95] tracking-[-0.03em] text-red-800 glitch select-none uppercase'
                    data-text='ATTRI'
                  >
                    ATTRI
                  </h1>
                  {/* Year badge */}
                  <div className='hidden md:flex flex-col items-center justify-center border-2 border-[#0f0f0f] mb-2 px-2.5 py-0.5'>
                    <span className='font-mono text-[8px] tracking-[0.15em] text-stone-400 uppercase'>Since</span>
                    <span className='font-mono text-xs font-bold text-[#0f0f0f]'>2007</span>
                  </div>
                </div>

                {/* Doodle Arrow pointing to image in desktop view (Exact match to reference photo) */}
                <div className="hidden lg:block absolute left-[calc(100%+14px)] xl:left-[calc(100%+24px)] top-1/2 -translate-y-1/2 pointer-events-none select-none z-20">
                  <svg
                    className="w-28 md:w-32 lg:w-36 xl:w-40 h-auto text-[#0f0f0f]"
                    viewBox="62 151 405 202"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g fill="currentColor">
                      <g transform="rotate(27 250 250)">
                        <path d="M437.65 228.63c-11-11.3-28.02-30.74-43.85-33.25-13.68.4-4.24 16.99 4.72 15.98 1.67-.27 14.6 12 20.99 18.95-73.13-19.32-152.62-31.59-224.6-2.19-24.36-20.09-70.46-5.55-97.86 2.74-10.7 4.38-44.74 15.3-45.58 27.63 2.63 10.11 14.03 9.62 19.87 2.58 6.8-4.63 14.23-8.1 21.77-11.33 27.16-10.03 57.65-20.38 86.74-14.81-19.75 10.96-45.07 24.46-49.37 48.67-.98 20.42 24.81 26.36 39.14 16.1 18.7-11.31 37.58-31.54 34.51-54.98 67.16-28.65 141.54-17.06 210.28.69a634.53 634.53 0 0 0-26.86 9.82c-4.5 1.55-4.87 7.28-1.98 10.53 6.02 8.29 15.78 3.88 23.3.63 8.17-3.12 16.31-6.28 24.61-9.03 22.39-5.78 16.3-15.12 4.17-28.72Zm-286.98 58.93c4.9-15.45 20.39-24.72 33.42-32.9-6.02 14.67-18.84 26.87-33.42 32.9Z" />
                      </g>
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            {/* Animated role */}
            <div className='flex items-center gap-3 mb-6 py-2 border-t border-b border-stone-300'>
              <span className='font-mono text-[10px] tracking-[0.18em] text-stone-400 uppercase'>Role</span>
              <span className='w-px h-4 bg-stone-300' />
              <span className='font-mono text-sm tracking-wide text-[#0f0f0f]'>
                {displayed}<span className='animate-blink text-red-800 font-light'>|</span>
              </span>
            </div>

            {/* ── Cool Aesthetic Mobile Portrait Card (Visible on Phone/Tablet) ── */}
            <div className="lg:hidden w-full my-6 flex justify-center">
              <div className="relative w-64 sm:w-72">
                {/* Offset decorative red shadow frame */}
                <div 
                  className="absolute inset-0 translate-x-2.5 translate-y-2.5 bg-red-800 border-2 border-[#0f0f0f] rounded-2xl -z-10" 
                  aria-hidden="true"
                />

                {/* Handcrafted Card Container */}
                <div className="relative bg-[#f5f0e8] border-2 border-[#0f0f0f] rounded-2xl p-2.5 shadow-sm overflow-hidden group">
                  
                  {/* Card Header Strip */}
                  <div className="flex items-center justify-between px-2 py-1 mb-2 border-b border-stone-300 font-mono text-[9px] uppercase tracking-widest">
                    <span className="flex items-center gap-1.5 font-bold text-[#0f0f0f]">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      SAGAR ATTRI
                    </span>
                    <span className="text-red-800 font-bold">DEV_ID #0024</span>
                  </div>

                  {/* Photo with Overlay Badges */}
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-stone-300 bg-stone-200">
                    <img
                      src={portfolioimg}
                      alt="Sagar Attri"
                      className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-active:grayscale-0 transition-all duration-500"
                    />

                    {/* Top-Left Floating Pill */}
                    <div className="absolute top-2.5 left-2.5 bg-[#0f0f0f]/90 backdrop-blur-xs text-[#f5f0e8] text-[9px] font-mono px-2 py-0.5 rounded border border-stone-700 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>B.TECH CSE</span>
                    </div>

                    {/* Bottom-Right Floating Tag */}
                    <div className="absolute bottom-2.5 right-2.5 bg-red-800 text-white text-[9px] font-mono font-bold px-2.5 py-1 rounded shadow-sm border border-red-950">
                      BUILDER
                    </div>

                    {/* Corner Crosshair Accents */}
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-red-800" />
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-red-800" />
                  </div>

                  {/* Bottom Info Strip */}
                  <div className="mt-2.5 pt-1.5 flex items-center justify-between font-mono text-[10px] text-stone-600 px-1 border-t border-stone-300">
                    <span>📍 India</span>
                    <span className="text-emerald-700 font-bold uppercase tracking-wider flex items-center gap-1">
                      <span>Tap to reveal color</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tagline */}
            <p className='font-body text-stone-600 text-lg md:text-xl leading-relaxed max-w-lg mb-8 font-light'>
              B.Tech CSE student — building things for the web, exploring security systems, and shipping real projects.
            </p>

            {/* CTA */}
            <div className='flex flex-wrap gap-3 mb-8'>
              <a
                href="#about"
                className='font-mono text-xs tracking-[0.18em] uppercase px-6 py-3 border-2 border-[#0f0f0f] text-[#0f0f0f] hover:bg-[#0f0f0f] hover:text-[#f5f0e8] transition-colors duration-200'
              >
                About Me
              </a>
              <a
                href="/resume.pdf"
                download="Sagar_Attri_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className='font-mono text-xs tracking-[0.18em] uppercase px-6 py-3 bg-red-800 text-[#f5f0e8] hover:bg-red-900 transition-colors duration-200'
              >
                Download CV ↓
              </a>
            </div>
          </div>

          {/* Bottom: socials */}
          <div className='flex flex-wrap w-full items-center gap-y-3 pt-6 border-t-2 border-stone-200'>
            <div className='flex items-center gap-1'>
              <span className='font-mono text-[9px] tracking-[0.2em] text-stone-400 uppercase mr-3'>Find me</span>
              {[
                { href: 'https://www.linkedin.com/in/sagarattri', src: linkedin, alt: 'LinkedIn' },
                { href: 'https://www.instagram.com/sagar.attrii/', src: insta, alt: 'Instagram' },
                { href: 'https://github.com/SagarrAttri', src: github, alt: 'GitHub' },
                { href: 'https://leetcode.com/u/sagar_attri/', src: leetcode, alt: 'LeetCode' },
              ].map((s) => (
                <a
                  key={s.alt}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className='w-9 h-9 flex items-center justify-center border border-stone-300 hover:border-[#0f0f0f] hover:bg-[#0f0f0f] transition-all duration-200 group'
                >
                  <img src={s.src} alt={s.alt} className='h-3.5 w-3.5 grayscale group-hover:grayscale-0 group-hover:brightness-[10] transition-all' />
                </a>
              ))}
            </div>

            {/* Focus status badge */}
            <div className='flex grow items-center justify-end font-mono text-[11px] tracking-wider text-stone-600'>
              <div className='flex min-w-0 items-center gap-2 min-[360px]:gap-1 sm:gap-2'>
                <span className="w-2 h-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
                <span className="min-w-0 uppercase font-semibold text-stone-700 min-[360px]:whitespace-nowrap min-[360px]:text-[9px] min-[360px]:tracking-wide sm:text-[11px] sm:tracking-wider">Full-Stack & Security</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Right: Photo panel ── */}
        <div className='hidden lg:flex flex-col w-[360px] xl:w-[420px] border-t-0 border-l-2 border-[#0f0f0f] relative overflow-hidden'>

          {/* Photo fills panel */}
          <div className='relative flex-1 overflow-hidden'>
            <img
              src={portfolioimg}
              alt="Sagar Attri"
              className='w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700'
            />

            {/* Overlay labels */}
            <div className='absolute top-4 left-4 bg-[#f5f0e8] border border-[#0f0f0f] px-3 py-1.5'>
              <p className='font-mono text-[9px] tracking-[0.18em] text-stone-500 uppercase'>Portrait</p>
              <p className='font-mono text-[10px] font-bold text-[#0f0f0f]'>SAGAR ATTRI</p>
            </div>

            <div className='absolute bottom-4 right-4 bg-[#0f0f0f] px-3 py-2'>
              <p className='font-mono text-[9px] tracking-[0.18em] text-stone-400 uppercase'>CSE</p>
              <p className='font-display font-bold text-lg tracking-wider text-[#f5f0e8]'>B.TECH</p>
            </div>

            {/* Crosshair corner decorations */}
            <div className='absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-red-800' />
            <div className='absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-red-800' />
          </div>

          {/* Bottom info strip */}
          <div className='border-t-2 border-[#0f0f0f] p-4 bg-[#0f0f0f]'>
            <p className='font-mono text-[9px] tracking-[0.2em] text-stone-500 uppercase mb-1'>Location</p>
            <p className='font-mono text-sm text-[#f5f0e8]'>India &nbsp;·&nbsp; Open Remotely</p>
          </div>
        </div>
      </div>

      {/* ── Bottom accent bar ── */}
      <div className='w-full h-[3px] bg-red-800' />
    </div>
  )
}