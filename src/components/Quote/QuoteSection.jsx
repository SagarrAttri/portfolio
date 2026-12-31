import { useState } from 'react'

const REST = 14
const limit = (value) => Math.min(100, Math.max(REST, value))

// A "translation blade": slide across the Greek to uncover the English.
export default function QuoteSection() {
  const [pos, setPos] = useState(REST)

  const [dragging, setDragging] = useState(false)

  const startDrag = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
  }

  const drag = (e) => {
    if (!dragging) return
    const box = e.currentTarget.closest('figure').getBoundingClientRect()
    setPos(limit(((e.clientX - box.left) / box.width) * 100))
  }

  const onKeyDown = (e) => {
    const next = { ArrowLeft: pos - 5, ArrowRight: pos + 5, Home: REST, End: 100 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setPos(limit(next))
  }

  // Keeps the handle on screen at both ends.
  const edge = `clamp(26px, ${pos}%, calc(100% - 34px))`
  const glide = dragging ? '' : 'transition-[clip-path,left] duration-200 ease-out motion-reduce:transition-none'

  return (
    // Negative margins tuck the strip into the padding of About and Skills.
    <div role="group" aria-label="Personal philosophy" className="relative z-10 -my-10 md:-my-14 bg-amber-50 overflow-x-clip py-3">
      <figure
        className="relative -rotate-1 -mx-2 h-28 md:h-32 border-y-2 border-[#0f0f0f] bg-[#f5f0e8] shadow-[0px_7px_0px_0px_#991b1b] select-none"
      >
        {/* Greek */}
        <p lang="grc" className="font-greek absolute inset-0 flex items-center justify-center whitespace-nowrap pl-[8%] text-[clamp(1.75rem,7.5vw,5rem)] text-[#0f0f0f]">
          Αἰὲν&nbsp;<span className="text-[#991b1b]">ἀριστεύειν.</span>
        </p>

        <span className="absolute top-1 right-4 font-mono text-[8px] md:text-[9px] uppercase tracking-[0.25em] text-stone-500">
          Homer · Iliad VI.208
        </span>

        {/* English, uncovered by the blade */}
        <blockquote
          style={{ clipPath: `inset(0 calc(100% - ${edge}) 0 0)` }}
          className={`absolute inset-0 flex items-center justify-center bg-[#991b1b] px-[17%] ${glide}`}
        >
          <p className="flex flex-col items-center gap-2 text-center text-[#f5f0e8]">
            <span className="font-display font-extrabold uppercase leading-tight tracking-tight text-sm sm:text-2xl md:text-4xl">
              Always strive to{' '}
              <span className="inline-block -rotate-3 bg-[#f5f0e8] text-[#991b1b] border-2 border-[#0f0f0f] shadow-[3px_3px_0px_0px_#0f0f0f] px-2">
                excel.
              </span>
            </span>
            <span className="flex items-center gap-3 font-mono uppercase text-[9px] md:text-xs tracking-[0.12em] md:tracking-[0.32em]">
              <span aria-hidden="true" className="hidden md:block h-px w-10 bg-[#f5f0e8]/60" />
              Always be the best you can be.
              <span aria-hidden="true" className="hidden md:block h-px w-10 bg-[#f5f0e8]/60" />
            </span>
          </p>
        </blockquote>

        {/* Blade edge: only the round handle can be dragged */}
        <span
          style={{ left: edge }}
          className={`pointer-events-none absolute -top-2 -bottom-2 w-[3px] -translate-x-1/2 bg-[#0f0f0f] ${glide}`}
        >
          <button
            type="button"
            role="slider"
            aria-label="Drag to translate the Greek quote"
            aria-valuemin={REST}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            onPointerDown={startDrag}
            onPointerMove={drag}
            onLostPointerCapture={() => setDragging(false)}
            onKeyDown={onKeyDown}
            className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0f0f0f] bg-[#f5f0e8] font-mono text-base text-[#991b1b] touch-none cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#991b1b]"
          >
            ⇄
          </button>
        </span>
      </figure>
    </div>
  )
}