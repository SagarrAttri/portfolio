import React, { useState } from 'react'
import { Mail, MapPin, Send, CheckCircle2, Clock, Loader2, AlertCircle, ArrowUpRight } from 'lucide-react'
import leetcodeIcon from '../../assets/leetcode.svg'

// Google Sheets Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw8J8AinGH_vrR0ZD0HdBzDi3m_Y1DC1J00IZ6hoW51FzGs66_LghZcTifCszW14vix/exec'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [formSubmit, setFormSubmit] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  async function formHandler(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Fallback in case URL is not configured
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
      setTimeout(() => {
        setLoading(false)
        setFormSubmit(true)
      }, 800)
      return
    }

    try {
      const data = new FormData()
      data.append('Name', formData.name)
      data.append('Email', formData.email)
      data.append('Subject', formData.subject || 'Portfolio Inquiry')
      data.append('Message', formData.message)
      data.append('Timestamp', new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }))

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: data,
        mode: 'no-cors',
      })

      setLoading(false)
      setFormSubmit(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setLoading(false)
      setError('Something glitched on our end. Please hit retry!')
    }
  }

  return (
    <div id="contact" className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24">

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 pb-6 border-b border-stone-200">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#991b1b] bg-red-50 border border-red-200 px-3 py-1 rounded-md inline-block mb-3">
            03 / Connect
          </span>
          <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight">
            Got an idea? Let's cook.
          </h2>
        </div>
        <p className="text-stone-500 font-mono text-xs sm:text-right max-w-xs">
          Open for internships, wild collabs, and good banter.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* ── Left Column: Contact Info & Vibe (5 cols) ── */}
        <div className="lg:col-span-5 space-y-6">
          <p className="font-body text-stone-700 text-lg leading-relaxed">
            Whether you've got an internship opening, an unhinged startup idea, or just want to geek out over web stacks & cybersecurity — my inbox is always open.
          </p>

          <div className="space-y-4 pt-2">
            <div className="bg-white border-2 border-stone-900 rounded-2xl p-4 shadow-brutal-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-[#991b1b]">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-stone-500 uppercase tracking-wider font-semibold">Direct Email</p>
                <a href="mailto:attri.sagar07@gmail.com" className="text-sm font-bold text-stone-900 hover:text-[#991b1b] transition-colors">
                  attri.sagar07@gmail.com
                </a>
              </div>
            </div>

            <div className="bg-white border-2 border-stone-900 rounded-2xl p-4 shadow-brutal-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-300 flex items-center justify-center text-stone-800">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-stone-500 uppercase tracking-wider font-semibold">Based In</p>
                <p className="text-sm font-bold text-stone-900">India • Remote Everywhere</p>
              </div>
            </div>

            <div className="bg-white border-2 border-stone-900 rounded-2xl p-4 shadow-brutal-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-stone-500 uppercase tracking-wider font-semibold">Response Time</p>
                <p className="text-sm font-bold text-stone-900">&lt; 24 Hours (Usually faster)</p>
              </div>
            </div>

            <a
              href="https://leetcode.com/u/sagar_attri/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border-2 border-stone-900 rounded-2xl p-4 shadow-brutal-sm shadow-card-hover flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-300 flex items-center justify-center">
                <img src={leetcodeIcon} alt="" className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-mono text-stone-500 uppercase tracking-wider font-semibold">LeetCode</p>
                <p className="text-sm font-bold text-stone-900 group-hover:text-[#991b1b] transition-colors">sagar_attri</p>
              </div>
              <ArrowUpRight size={16} className="text-stone-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* ── Right Column: Interactive Form (7 cols) ── */}
        <div className="lg:col-span-7 bg-white border-2 border-stone-900 rounded-3xl p-6 md:p-8 shadow-brutal-lg">
          {!formSubmit ? (
            <form onSubmit={formHandler} className="space-y-5">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-stone-700">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 bg-stone-50/50 text-stone-900 text-sm focus:outline-none focus:border-stone-900 focus:bg-white transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-stone-700">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@startup.io"
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 bg-stone-50/50 text-stone-900 text-sm focus:outline-none focus:border-stone-900 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-stone-700">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship / Project collab / Just saying hi"
                  className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 bg-stone-50/50 text-stone-900 text-sm focus:outline-none focus:border-stone-900 focus:bg-white transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-stone-700">
                  Message *
                </label>
                <textarea
                  rows={4}
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your idea, what you're building, or drop a note..."
                  className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 bg-stone-50/50 text-stone-900 text-sm focus:outline-none focus:border-stone-900 focus:bg-white transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-stone-900 text-white font-semibold text-sm border-2 border-stone-900 shadow-brutal hover:translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg hover:bg-[#991b1b] hover:border-[#991b1b] transition-all cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending to Sagar...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="font-display font-bold text-2xl text-stone-900">
                Message locked in! 🚀
              </h3>
              <p className="text-stone-600 text-sm max-w-sm">
                Appreciate you reaching out! I've caught your message and will hit you back real soon.
              </p>
              <button
                onClick={() => setFormSubmit(false)}
                className="mt-2 text-xs font-mono font-bold text-[#991b1b] underline underline-offset-4 hover:text-stone-900 transition-colors"
              >
                Shoot another message →
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  )
}

export default Contact