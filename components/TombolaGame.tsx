'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { ideas, type Idea } from '@/data/ideas'

const ORIG_BALL_COLORS = [
  '#f43f5e', '#f97316', '#eab308', '#22c55e',
  '#06b6d4', '#6366f1', '#a855f7', '#ec4899',
]

export default function TombolaGame() {
  const [spinning, setSpinning] = useState(false)
  const [btnDisabled, setBtnDisabled] = useState(false)
  const [btnText, setBtnText] = useState('Spin the drum')
  const [cardVisible, setCardVisible] = useState(false)
  const [currentIdea, setCurrentIdea] = useState<Idea | null>(null)
  const [currentIndex, setCurrentIndex] = useState<number | null>(null)

  const particlesRef = useRef<HTMLDivElement>(null)
  const ballsRef = useRef<HTMLDivElement>(null)
  const lastIndexRef = useRef(-1)

  // Generate floating background particles on mount
  useEffect(() => {
    const container = particlesRef.current
    if (!container) return
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        animation-duration: ${6 + Math.random() * 10}s;
        animation-delay: ${-Math.random() * 16}s;
        width: ${2 + Math.random() * 5}px;
        height: ${2 + Math.random() * 5}px;
        background: rgba(${Math.random() > 0.5 ? '130,80,255' : '96,165,250'},${0.2 + Math.random() * 0.4});
      `
      container.appendChild(p)
    }
  }, [])

  const handleSpin = useCallback(() => {
    setCardVisible(false)
    setBtnDisabled(true)
    setSpinning(true)
    setBtnText('Drawing\u2026')

    // Pick a new idea (different from last)
    let idx: number
    do { idx = Math.floor(Math.random() * ideas.length) }
    while (idx === lastIndexRef.current && ideas.length > 1)
    lastIndexRef.current = idx

    const idea = ideas[idx]

    // Spin for 2s then stop and reveal
    setTimeout(() => {
      setSpinning(false)

      const ballEls = ballsRef.current?.querySelectorAll<HTMLElement>('.ball')
      if (!ballEls) return
      const winnerIdx = Math.floor(Math.random() * ballEls.length)
      const winner = ballEls[winnerIdx]
      winner.classList.add('exit')
      winner.style.background = idea.color

      setTimeout(() => {
        winner.classList.remove('exit')
        winner.style.background = ORIG_BALL_COLORS[winnerIdx]

        setCurrentIdea(idea)
        setCurrentIndex(idx)
        setCardVisible(true)
        setBtnDisabled(false)
        setBtnText('Spin again')
      }, 500)
    }, 2000)
  }, [])

  return (
    <main>
      <div className="particles" ref={particlesRef} />

      <h1>Claude Code Idea Tombola</h1>

      <div className="scene">
        <div className={`drum-wrap${spinning ? ' spinning' : ''}`}>
          <div className="ring ring-1" />
          <div className="ring ring-2" />
          <div className="ring ring-3" />
          <div className="drum">
            <div className="balls-container" ref={ballsRef}>
              {ORIG_BALL_COLORS.map((_, i) => (
                <div key={i} className="ball">{i + 1}</div>
              ))}
            </div>
          </div>
          <div className="axle" />
        </div>
      </div>

      <button className="btn-spin" onClick={handleSpin} disabled={btnDisabled}>
        {btnText}
      </button>

      <div className="card-wrap">
        <div className={`card${cardVisible ? ' visible' : ''}`}>
          {currentIdea && (
            <>
              <div className="card-tag">{currentIdea.tag}</div>
              <div className="card-title">{currentIdea.title}</div>
              <div className="card-desc">{currentIdea.desc}</div>
              <pre className="card-code">{currentIdea.code}</pre>
              <div
                className="card-number"
                style={{
                  background: currentIdea.color,
                  boxShadow: `0 0 10px ${currentIdea.color}`,
                }}
              >
                {currentIndex !== null
                  ? `#${String(currentIndex + 1).padStart(2, '0')}`
                  : ''}
              </div>
            </>
          )}
        </div>
      </div>

      <p className="hint">Press spin to draw a random Claude Code tool idea</p>
    </main>
  )
}
