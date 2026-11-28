import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import StoryCard from './StoryCard.jsx'

const SPEED = 28 // piksela u sekundi, namjerno sporo
const RESUME_AFTER = 2500 // ms nakon dodira ili prelaska mišem
const SIDE = 2 // kopija kartica sa svake strane prave

// Red priča jedne kategorije. Ako sve kartice ne stanu na ekran, red se polako
// sam vrti (smjer ovisi o `reverse`), a korisnik ga i dalje može povući prstom.
export default function CategoryCarousel({ articles, reverse }) {
  const viewportRef = useRef(null)
  const setRef = useRef(null)
  const [overflow, setOverflow] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  )

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return undefined
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Stane li sve u širinu? Ponovno provjeri pri svakoj promjeni veličine.
  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const set = setRef.current
    const check = () => {
      const gap = parseFloat(getComputedStyle(set).paddingRight) || 0
      setOverflow(set.offsetWidth - gap > viewport.clientWidth + 1)
    }
    check()
    const ro = new ResizeObserver(check)
    ro.observe(viewport)
    ro.observe(set)
    return () => ro.disconnect()
  }, [articles])

  const moving = overflow && !reducedMotion

  // Kopije kartica: prava je u sredini, s po dvije kopije sa svake strane, pa
  // zamah prstom ima dovoljno mjesta i nikad ne udari u rub.
  const w = () => setRef.current.offsetWidth
  const mid = () => SIDE * w()
  const wrap = (p) => {
    const width = w()
    return mid() + ((((p - mid()) % width) + width) % width)
  }

  // Automatsko vrtenje: položaj se računa iz proteklog vremena, pa brzina ne ovisi
  // o broju sličica u sekundi. Uvijek ostaje unutar srednje kopije.
  useEffect(() => {
    if (!moving) return undefined
    const el = viewportRef.current
    const dir = reverse ? -1 : 1
    let base = wrap(reverse ? mid() + w() - 1 : mid())
    let start = performance.now()
    let paused = false
    let touching = false
    let resumeTimer = null
    let idleTimer = null
    let frame

    el.scrollLeft = base

    const tick = (now) => {
      if (!paused) el.scrollLeft = wrap(base + (dir * SPEED * (now - start)) / 1000)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const pause = () => {
      paused = true
      clearTimeout(resumeTimer)
      resumeTimer = null
    }
    const resumeLater = () => {
      clearTimeout(resumeTimer)
      resumeTimer = setTimeout(() => {
        resumeTimer = null
        base = wrap(el.scrollLeft)
        start = performance.now()
        el.scrollLeft = base
        paused = false
      }, RESUME_AFTER)
    }
    // Tek kad red potpuno stane (nema prsta ni klizanja), tiho ga vrati u
    // srednju kopiju. Sadržaj je isti, pa se skok ne vidi i ne prekida klizanje.
    const onScroll = () => {
      if (!paused) return
      if (resumeTimer) resumeLater() // dok još klizi, ne kreći s vrtenjem
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => {
        if (touching) return
        const pos = wrap(el.scrollLeft)
        if (Math.abs(pos - el.scrollLeft) > 0.5) el.scrollLeft = pos
      }, 150)
    }
    const onTouchStart = () => {
      touching = true
      pause()
    }
    const onTouchEnd = () => {
      touching = false
      onScroll()
      resumeLater()
    }
    const onEnter = (e) => e.pointerType === 'mouse' && pause()
    const onLeave = (e) => e.pointerType === 'mouse' && resumeLater()

    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    el.addEventListener('touchcancel', onTouchEnd, { passive: true })
    el.addEventListener('focusin', pause)
    el.addEventListener('focusout', resumeLater)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(resumeTimer)
      clearTimeout(idleTimer)
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchEnd)
      el.removeEventListener('focusin', pause)
      el.removeEventListener('focusout', resumeLater)
    }
  }, [moving, reverse, articles])

  // Povlačenje mišem: drži lijevu tipku i pomakni lijevo ili desno.
  useEffect(() => {
    if (!overflow) return undefined
    const el = viewportRef.current
    let dragging = false
    let startX = 0
    let startScroll = 0
    let dragged = false

    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      dragging = true
      dragged = false
      startX = e.clientX
      startScroll = el.scrollLeft
      e.preventDefault() // bez označavanja teksta i povlačenja linkova
    }
    const onMove = (e) => {
      if (!dragging) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) {
        if (!dragged) el.classList.add('is-dragging')
        dragged = true
      }
      let target = startScroll - dx
      if (moving) {
        // Beskonačan red: drži se srednje kopije, sadržaj je isti pa se skok ne vidi.
        const wrapped = wrap(target)
        startScroll += wrapped - target
        target = wrapped
      }
      el.scrollLeft = target
    }
    const onUp = () => {
      if (!dragging) return
      dragging = false
      el.classList.remove('is-dragging')
    }
    // Nakon povlačenja klik ne smije otvoriti članak.
    const onClick = (e) => {
      if (dragged) {
        e.preventDefault()
        e.stopPropagation()
        dragged = false
      }
    }

    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    el.addEventListener('click', onClick, true)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('click', onClick, true)
    }
  }, [overflow, moving])

  const copies = (side) =>
    Array.from({ length: SIDE }, (_, i) => (
      <div className="carousel-set" aria-hidden="true" key={side + i}>
        {articles.map((a) => (
          <StoryCard key={a.slug} article={a} hidden />
        ))}
      </div>
    ))

  return (
    <div className={`carousel ${overflow ? 'is-overflowing' : ''}`} ref={viewportRef}>
      <div className="carousel-track">
        {moving && copies('l')}
        <div className="carousel-set" ref={setRef}>
          {articles.map((a) => (
            <StoryCard key={a.slug} article={a} />
          ))}
        </div>
        {moving && copies('r')}
      </div>
    </div>
  )
}
