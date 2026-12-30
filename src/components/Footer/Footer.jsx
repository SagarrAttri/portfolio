import React from 'react'
import github from '../../assets/github-svgrepo-com.svg'
import insta from '../../assets/instagram-1-svgrepo-com.svg'
import linkedin from '../../assets/instagram-one-svgrepo-com.svg'
import leetcode from '../../assets/leetcode-light.svg'
import { ArrowUpRight, ArrowUp, Sparkles, Terminal, Mail } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home', code: '01' },
  { label: 'About', href: '#about', code: '02' },
  { label: 'Skills', href: '#skills', code: '03' },
  { label: 'Contact', href: '#contact', code: '04' },
]

const socials = [
  {
    name: 'GitHub',
    handle: '@SagarrAttri',
    url: 'https://github.com/SagarrAttri',
    icon: github,
  },
  {
    name: 'LinkedIn',
    handle: '/in/sagarattri',
    url: 'https://www.linkedin.com/in/sagarattri',
    icon: linkedin,
  },
  {
    name: 'LeetCode',
    handle: '/u/sagar_attri',
    url: 'https://leetcode.com/u/sagar_attri/',
    icon: leetcode,
  },
  {
    name: 'Instagram',
    handle: '@sagar.attrii',
    url: 'https://www.instagram.com/sagar.attrii/',
    icon: insta,
  },
  {
    name: 'Email',
    handle: 'attri.sagar07@gmail.com',
    url: 'mailto:attri.sagar07@gmail.com',
    icon: null,
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="w-full bg-[#121214] text-stone-200 border-t-2 border-stone-900 relative overflow-hidden">
      
      {/* Top Banner Strip */}
      <div className="border-b border-stone-800/80 bg-[#18181b]/60 px-6 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-2 text-stone-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-stone-300">STATUS: READY TO SHIP & COLLAB</span>
          </div>

          <div className="flex items-center gap-4 text-stone-400">
            <span>BASED IN INDIA</span>
            <span>•</span>
            <span>TIMEZONE: IST (UTC+5:30)</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 pt-16 pb-12">

        {/* ── Big Callout Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-stone-800">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#fca5a5] tracking-widest uppercase">
              <Sparkles size={14} className="text-[#991b1b]" />
              <span>Let's make cool things happen</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Have an idea? Let's build something iconic together.
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-stone-950 font-bold text-sm shadow-[4px_4px_0px_0px_#991b1b] hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#991b1b] transition-all"
            >
              <span>Say What's Up</span>
              <ArrowUpRight size={18} />
            </a>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-stone-700 bg-stone-900/80 text-stone-300 hover:text-white hover:border-stone-500 transition-all font-mono text-xs cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp size={16} />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* ── Footer Columns Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-stone-800">

          {/* Col 1: Brand & Vibe (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="inline-flex items-center gap-2.5 font-display font-bold text-2xl text-white">
              <span className="w-8 h-8 rounded-lg bg-[#991b1b] text-white flex items-center justify-center text-sm font-mono font-bold shadow-sm">
                S
              </span>
              <span>sagar.attri</span>
            </a>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              CS undergrad building modern web experiences, tinkering with cybersecurity, and learning by breaking things on purpose.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-stone-900 border border-stone-800 text-[11px] font-mono text-stone-400">
              <Terminal size={13} className="text-[#991b1b]" />
              <span>stack: react • tailwind • node • linux</span>
            </div>
          </div>

          {/* Col 2: Navigation (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-stone-400">
              Sitemap
            </p>
            <nav className="flex flex-col space-y-2 font-mono text-xs">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-2 text-stone-400 hover:text-white transition-colors group w-fit"
                >
                  <span className="text-[#991b1b] text-[10px]">{link.code}</span>
                  <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3: Socials with Working Links (4 cols) */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-stone-400">
              Find Me Everywhere
            </p>
            <div className="flex flex-col space-y-2">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target={s.name === 'Email' ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-between gap-2 p-2.5 rounded-lg bg-stone-900/60 border border-stone-800/80 hover:border-stone-700 hover:bg-stone-800/70 transition-all text-xs group"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {s.icon ? (
                      <img src={s.icon} alt={s.name} className="w-4 h-4 brightness-100 opacity-80 group-hover:opacity-100" />
                    ) : (
                      <Mail size={16} className="text-stone-400 group-hover:text-white" />
                    )}
                    <span className="font-medium text-stone-300 group-hover:text-white font-mono">
                      {s.name}
                    </span>
                  </div>
                  <div className="flex min-w-0 items-center justify-end gap-1 text-[11px] text-stone-500 group-hover:text-stone-300 font-mono">
                    <span className={s.name === 'Email' ? 'break-all text-right' : 'text-right'}>{s.handle}</span>
                    <ArrowUpRight size={13} className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* ── Bottom Credits Bar ── */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500">
          <p>© {currentYear} Sagar Attri • All rights reserved.</p>
          <p className="flex items-center gap-1 text-stone-400">
            <span>Hand-coded line by line • Zero templates • Pure craft</span>
          </p>
        </div>

      </div>
    </footer>
  )
}