import React from 'react'
import { Terminal, Shield, Cpu, Flame, ArrowUpRight, Code2 } from 'lucide-react'

const highlights = [
  {
    icon: Terminal,
    title: 'Full-Stack Crafts',
    desc: 'Shipping responsive, end-to-end apps with React, TailwindCSS, Node.js & modern databases.',
    badge: 'Code & Ship',
  },
  {
    icon: Shield,
    title: 'Cybersecurity & CTFs',
    desc: 'Diving into Linux internals, ethical hacking, network analysis, and cracking CTF flags.',
    badge: 'Pwn & Defend',
  },
  {
    icon: Cpu,
    title: 'Dev Tooling & Scripts',
    desc: 'Automating boring manual tasks, building CLI tools, and optimizing development workflows.',
    badge: 'Automation',
  },
  {
    icon: Flame,
    title: 'Relentless Builder',
    desc: 'Not a tutorial collector. I learn best by getting my hands dirty and shipping real products.',
    badge: 'Build → Learn',
  },
]

export default function AboutMe() {
  return (
    <div id="about" className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 pb-6 border-b border-stone-200">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#991b1b] bg-red-50 border border-red-200 px-3 py-1 rounded-md inline-block mb-3">
            01 / The Lore
          </span>
          <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            Curious mind. Obsessive builder.
          </h2>
        </div>
        <p className="text-stone-500 font-mono text-xs sm:text-right max-w-xs">
          Turning lines of code into things that actually solve problems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* ── Left Column: Story (6 cols) ── */}
        <div className="lg:col-span-6 space-y-6">
          <p className="font-body text-stone-800 text-lg sm:text-xl font-medium leading-relaxed">
            Hey, I'm Sagar. A Computer Science student who spends way too much time in VS Code and the terminal.
          </p>

          <p className="font-body text-stone-600 text-base leading-relaxed">
            My philosophy is simple: tutorials teach syntax, but building real projects teaches problem-solving. Whether it's architecting full-stack web apps, configuring secure Linux environments, or building developer tooling — I like making software that feels good to use.
          </p>

          {/* Core Pillars */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4">
            <div className="bg-white border-2 border-stone-900 rounded-2xl p-1 sm:p-4 shadow-brutal-sm text-center">
              <span className="block font-display text-xs sm:text-xl font-extrabold text-[#991b1b] uppercase">Clean</span>
              <span className="text-[8px] min-[360px]:text-[9px] sm:text-[10px] font-mono text-stone-600 uppercase tracking-wide font-semibold">Architecture</span>
            </div>
            <div className="bg-white border-2 border-stone-900 rounded-2xl p-1 sm:p-4 shadow-brutal-sm text-center">
              <span className="block font-display text-xs sm:text-xl font-extrabold text-stone-900 uppercase">Fast</span>
              <span className="text-[8px] min-[360px]:text-[9px] sm:text-[10px] font-mono text-stone-600 uppercase tracking-wide font-semibold">Execution</span>
            </div>
            <div className="bg-white border-2 border-stone-900 rounded-2xl p-1 sm:p-4 shadow-brutal-sm text-center">
              <span className="block font-display text-xs sm:text-xl font-extrabold text-stone-900 uppercase">Always</span>
              <span className="text-[8px] min-[360px]:text-[9px] sm:text-[10px] font-mono text-stone-600 uppercase tracking-wide font-semibold">Shipping</span>
            </div>
          </div>

          <div className="flex flex-nowrap items-center gap-2 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-6 py-2 sm:py-3 rounded-xl bg-stone-900 text-white font-semibold text-xs sm:text-sm border-2 border-stone-900 shadow-brutal hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg hover:bg-[#991b1b] hover:border-[#991b1b] transition-all whitespace-nowrap"
            >
              <span>Let's Connect</span>
              <ArrowUpRight size={14} className="sm:w-4 sm:h-4" />
            </a>

            <a
              href="#skills"
              className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-6 py-2 sm:py-3 rounded-xl bg-white text-stone-900 font-semibold text-xs sm:text-sm border-2 border-stone-900 shadow-brutal hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg hover:bg-stone-100 transition-all whitespace-nowrap"
            >
              <Code2 size={14} className="sm:w-4 sm:h-4" />
              <span>See Tech Stack</span>
            </a>
          </div>
        </div>

        {/* ── Right Column: Pillars (6 cols) ── */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="bg-white border-2 border-stone-900 rounded-2xl p-5 shadow-brutal-sm shadow-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-300 flex items-center justify-center text-[#991b1b] mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display font-bold text-base text-stone-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 text-xs leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100">
                  <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider text-stone-600 bg-stone-50 px-2.5 py-1 rounded border border-stone-200">
                    {item.badge}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

      </div>

    </div>
  )
}

