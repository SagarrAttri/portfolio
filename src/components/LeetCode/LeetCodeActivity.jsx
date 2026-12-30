import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import leetcodeIcon from '../../assets/leetcode.svg'
import useLeetCodeActivity from '../../hooks/useLeetCodeActivity'
import { buildCalendar, LEETCODE_PROFILE_URL } from '../../services/leetcode'

// Muted forest greens that sit well on the cream and stone palette.
const SHADES = ['#ebe7df', '#c2d1b8', '#92ad87', '#5f8260', '#365a3e']

const format = (date, options) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' })

const describe = ({ date, count }) =>
  `${count} ${count === 1 ? 'submission' : 'submissions'} on ${format(date, { day: 'numeric', month: 'short', year: 'numeric' })}`

function monthLabels(weeks) {
  const labels = weeks.map((week, i) => {
    const first = week.find((d) => !d.hidden)
    const month = first?.date.slice(0, 7)
    const before = weeks[i - 1]?.find((d) => !d.hidden)?.date.slice(0, 7)
    return month && month !== before ? format(first.date, { month: 'short' }) : ''
  })
  // Drop a label that would collide with the next one.
  return labels.map((label, i) => (labels[i + 1] || labels[i + 2] ? '' : label))
}

export default function LeetCodeActivity() {
  const { data, loading, error, retry } = useLeetCodeActivity()
  const calendar = useMemo(() => (data ? buildCalendar(data.days) : null), [data])
  const [tip, setTip] = useState(null)
  const [focusLevel, setFocusLevel] = useState(null)
  const scroller = useRef(null)

  // On narrow screens, start at the most recent weeks.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth
  }, [calendar?.lastDate])

  useEffect(() => {
    const hide = () => setTip(null)
    window.addEventListener('scroll', hide, { passive: true })
    return () => window.removeEventListener('scroll', hide)
  }, [])

  const showTip = (event, day) => {
    const box = event.currentTarget.getBoundingClientRect()
    const x = Math.min(Math.max(box.left + box.width / 2, 110), window.innerWidth - 110)
    setTip({ x, y: box.top - 8, text: describe(day) })
  }

  const stats = calendar && [
    ['Submissions', calendar.total, 'last 12 months'],
    ['Active days', calendar.activeDays, 'last 12 months'],
    ['Current streak', calendar.currentStreak, 'days'],
    ['Max streak', calendar.maxStreak, 'days'],
  ]

  return (
    <div className="mt-6 bg-white border-2 border-stone-900 rounded-2xl p-4 sm:p-6 shadow-brutal-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-300 flex items-center justify-center">
            <img src={leetcodeIcon} alt="" className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-base text-stone-900">LeetCode Activity</h3>
            <p className="font-mono text-[11px] text-stone-500">@sagar_attri</p>
          </div>
        </div>
        <a
          href={LEETCODE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 font-mono text-xs font-bold text-[#991b1b] hover:text-stone-900 transition-colors"
        >
          View profile
          <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      {loading && !calendar && (
        <div role="status" className="h-44 rounded-xl bg-stone-100 animate-pulse flex items-center justify-center font-mono text-xs text-stone-500">
          Loading LeetCode activity…
        </div>
      )}

      {!loading && !calendar && (
        <div role="status" className="h-44 rounded-xl border border-dashed border-stone-300 flex flex-col items-center justify-center gap-3 text-center px-4">
          <p className="text-sm text-stone-600">
            {error ? 'LeetCode activity couldn’t be loaded right now.' : 'No LeetCode activity to show yet.'}
          </p>
          <button type="button" onClick={retry} className="font-mono text-xs font-bold text-[#991b1b] underline underline-offset-4 cursor-pointer">
            Try again
          </button>
        </div>
      )}

      {calendar && (
        <>
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-stone-200 border border-stone-200 rounded-xl overflow-hidden mb-5">
            {stats.map(([label, value, unit]) => (
              <div key={label} className="bg-[#faf8f5] px-3 py-2.5">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-stone-500">{label}</dt>
                <dd className="font-display text-xl font-extrabold text-stone-900">
                  {value} <span className="font-mono text-[10px] font-normal text-stone-400">{unit}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div
            ref={scroller}
            onScroll={() => setTip(null)}
            onMouseLeave={() => setTip(null)}
            tabIndex={0}
            role="img"
            aria-label={`LeetCode calendar: ${calendar.total} submissions on ${calendar.activeDays} days in the last 12 months`}
            className="overflow-x-auto pb-2"
          >
            <div className="flex w-max mx-auto gap-[3px] pt-0.5 pr-1">
              <div className="sticky left-0 z-10 bg-white flex flex-col gap-[3px] pr-1.5 font-mono text-[9px] leading-[11px] text-stone-500">
                {['', '', 'Mon', '', 'Wed', '', 'Fri', ''].map((label, i) => (
                  <span key={i} className="h-[11px]">{label}</span>
                ))}
              </div>
              {monthLabels(calendar.weeks).map((month, w) => (
                <div key={calendar.weeks[w][0].date} className="flex flex-col gap-[3px] w-[11px]">
                  <span className="h-[11px] whitespace-nowrap font-mono text-[9px] leading-[11px] text-stone-500">{month}</span>
                  {calendar.weeks[w].map((day) =>
                    day.hidden ? (
                      <span key={day.date} className="w-[11px] h-[11px]" />
                    ) : (
                      <span
                        key={day.date}
                        onMouseEnter={(e) => showTip(e, day)}
                        onClick={(e) => showTip(e, day)}
                        style={{ backgroundColor: SHADES[day.level] }}
                        className={`w-[11px] h-[11px] rounded-[2px] transition-[transform,opacity] duration-150 hover:scale-125 hover:outline hover:outline-1 hover:outline-stone-900 motion-reduce:transition-none ${
                          focusLevel !== null && focusLevel !== day.level ? 'opacity-25' : ''
                        }`}
                      />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mt-3 font-mono text-[10px] text-stone-500">
            <span>
              {error ? 'Refresh failed, showing saved data. ' : ''}
              Data up to {format(calendar.lastDate, { day: 'numeric', month: 'short', year: 'numeric' })} (UTC)
            </span>
            <div className="flex items-center gap-1" onMouseLeave={() => setFocusLevel(null)}>
              <span className="mr-1">Less</span>
              {SHADES.map((shade, level) => (
                <button
                  key={shade}
                  type="button"
                  aria-label={`Highlight activity level ${level}`}
                  onMouseEnter={() => setFocusLevel(level)}
                  onFocus={() => setFocusLevel(level)}
                  onBlur={() => setFocusLevel(null)}
                  style={{ backgroundColor: shade }}
                  className="w-[11px] h-[11px] rounded-[2px] cursor-pointer"
                />
              ))}
              <span className="ml-1">More</span>
            </div>
          </div>
        </>
      )}

      {tip && (
        <div
          role="tooltip"
          style={{ left: tip.x, top: tip.y }}
          className="fixed z-[70] -translate-x-1/2 -translate-y-full pointer-events-none whitespace-nowrap rounded-md bg-stone-900 px-2.5 py-1.5 font-mono text-[11px] text-white"
        >
          {tip.text}
        </div>
      )}
    </div>
  )
}