import React from 'react'
import { Code, Layout, Database, Wrench, ShieldAlert } from 'lucide-react'
import LeetCodeActivity from '../LeetCode/LeetCodeActivity.jsx'

const categories = [
  {
    name: 'Programming Languages',
    icon: Code,
    desc: 'Core languages for algorithms, problem solving, and backend logic.',
    tags: ['C', 'C++', 'Python', 'JavaScript (ES6+)'],
  },
  {
    name: 'Frontend Engineering',
    icon: Layout,
    desc: 'Building responsive, fast, and accessible user interfaces.',
    tags: ['React.js', 'Tailwind CSS', 'HTML5 & Semantics', 'CSS Modules', 'Vite'],
  },
  {
    name: 'Backend & Data',
    icon: Database,
    desc: 'REST APIs, authentication flows, and structured database storage.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Supabase', 'REST APIs'],
  },
  {
    name: 'Tools & DevOps',
    icon: Wrench,
    desc: 'Version control, developer tooling, and deployment workflows.',
    tags: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Postman', 'npm'],
  },
  {
    name: 'Cybersecurity Fundamentals',
    icon: ShieldAlert,
    desc: 'Hands-on practical security, CTF challenges, and system recon.',
    tags: ['Linux / Bash', 'CTF Challenges', 'Basic Networking', 'OSINT Tools', 'Wireshark'],
  },
]

function Skill() {
  return (
    <div id="skills" className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24">

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 pb-6 border-b border-stone-200">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#991b1b] bg-red-50 border border-red-200 px-3 py-1 rounded-md inline-block mb-3">
            02 / Toolkit
          </span>
          <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            Skills & Technologies.
          </h2>
        </div>
        <p className="text-stone-500 font-mono text-xs sm:text-right max-w-xs">
          Carefully chosen tools I rely on to turn concepts into software.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, idx) => {
          const Icon = cat.icon
          return (
            <div
              key={cat.name}
              className={`bg-white border-2 border-stone-900 rounded-2xl p-6 shadow-brutal-sm shadow-card-hover flex flex-col justify-between ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-300 flex items-center justify-center text-stone-900">
                    <Icon size={20} className="text-[#991b1b]" />
                  </div>
                  <h3 className="font-display font-bold text-base text-stone-900">
                    {cat.name}
                  </h3>
                </div>

                <p className="text-stone-600 text-xs leading-relaxed mb-5 font-normal">
                  {cat.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-stone-100">
                {cat.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono font-medium text-stone-800 bg-[#faf8f5] border border-stone-300 px-2.5 py-1 rounded-md hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <LeetCodeActivity />

    </div>
  )
}

export default Skill