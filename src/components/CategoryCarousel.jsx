import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import StoryCard from './StoryCard.jsx'

const SPEED = 28 // piksela u sekundi, namjerno sporo
const RESUME_AFTER = 2500 // ms nakon dodira ili prelaska mišem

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

  // Automatsko vrtenje: pomičemo scrollLeft i "zamatamo" preko kopije kartica.
  useEffect(() => {
    if (!moving) return undefined
    const el = viewportRef.current
    const setWidth = () => setRef.current.offsetWidth
    const dir = reverse ? -1 : 1
    // Položaj se računa iz proteklog vremena, pa brzina ne ovisi o broju sličica u sekundi.
    let base = reverse ? setWidth() : 0
    let start = performance.now()
    let paused = false
    let resumeTimer = null
    let frame

    el.scrollLeft = base

    const wrap = (p) => {
      const w = setWidth()
      return ((p % w) + w) % w
    }
    const tick = (now) => {
      if (!paused) {
        const pos = wrap(base + (dir * SPEED * (now - start)) / 1000)
        el.scrollLeft = pos
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const pause = () => {
      paused = true
      clearTimeout(resumeTimer)
    }
    const resumeLater = () => {
      clearTimeout(resumeTimer)
      resumeTimer = setTimeout(() => {
        base = wrap(el.scrollLeft)
        start = performance.now()
        el.scrollLeft = base
        paused = false
      }, RESUME_AFTER)
    }
    const onEnter = (e) => e.pointerType === 'mouse' && pause()
    const onLeave = (e) => e.pointerType === 'mouse' && resumeLater()

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('touchstart', pause, { passive: true })
    el.addEventListener('touchend', resumeLater, { passive: true })
    el.addEventListener('focusin', pause)
    el.addEventListener('focusout', resumeLater)

    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(resumeTimer)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('touchstart', pause)
      el.removeEventListener('touchend', resumeLater)
      el.removeEventListener('focusin', pause)
      el.removeEventListener('focusout', resumeLater)
    }
  }, [moving, reverse, articles])

  // Beskonačno povlačenje prstom: kad red dođe do kraja, tiho skoči na istu
  // poziciju u kopiji kartica, pa nakon zadnje priče opet dolazi prva.
  useEffect(() => {
    if (!moving) return undefined
    const el = viewportRef.current
    const onScroll = () => {
      const w = setRef.current.offsetWidth
      if (el.scrollLeft < 1) el.scrollLeft += w
      else if (el.scrollLeft >= w) el.scrollLeft -= w
    }
    // Prije dodira odmakni se od lijevog ruba, da i povlačenje udesno nema kraja.
    const onTouchStart = () => {
      const w = setRef.current.offsetWidth
      if (el.scrollLeft < el.clientWidth) el.scrollLeft += w
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('touchstart', onTouchStart)
    }
  }, [moving])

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
        // Beskonačan red: kad prijeđeš kraj, nastavi s kopijom kartica.
        const w = setRef.current.offsetWidth
        if (target < 0) {
          target += w
          startScroll += w
        } else if (target >= w) {
          target -= w
          startScroll -= w
        }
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

  return (
    <div className={`carousel ${overflow ? 'is-overflowing' : ''}`} ref={viewportRef}>
      <div className="carousel-track">
        <div className="carousel-set" ref={setRef}>
          {articles.map((a) => (
            <StoryCard key={a.slug} article={a} />
          ))}
        </div>
        {moving && (
          <div className="carousel-set" aria-hidden="true">
            {articles.map((a) => (
              <StoryCard key={a.slug} article={a} hidden />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
