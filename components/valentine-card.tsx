"use client"

import { useState, useEffect, useRef, useCallback } from "react"

interface FallingHeart {
  id: number
  left: string
  fontSize: string
  duration: string
}

function FallingHearts() {
  const [hearts, setHearts] = useState<FallingHeart[]>([])
  const counterRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      const id = counterRef.current++
      const newHeart: FallingHeart = {
        id,
        left: `${Math.random() * 100}%`,
        fontSize: `${Math.random() * 20 + 15}px`,
        duration: `${Math.random() * 2 + 3}s`,
      }
      setHearts((prev) => [...prev, newHeart])
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id))
      }, 5000)
    }, 200)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-fall"
          style={{
            left: heart.left,
            top: "-20px",
            fontSize: heart.fontSize,
            animationDuration: heart.duration,
            color: "hsl(342, 90%, 59%)",
          }}
        >
          {"\u2764\uFE0F"}
        </div>
      ))}
    </div>
  )
}

function TypewriterText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("")
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
        setTimeout(() => setShowCursor(false), 2000)
      }
    }, 150)
    return () => clearInterval(interval)
  }, [text])

  return (
    <p className="font-serif text-3xl md:text-5xl text-foreground mt-8 inline-block">
      {displayText}
      {showCursor && (
        <span className="animate-blink border-r-2 border-foreground ml-0.5">
          &nbsp;
        </span>
      )}
    </p>
  )
}

export default function ValentineCard() {
  const [showYes, setShowYes] = useState(false)
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 })
  const [fadeOut, setFadeOut] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const moveNoButton = useCallback(() => {
    const x = Math.random() * 260 - 130
    const y = Math.random() * 260 - 130
    setNoOffset({ x, y })
  }, [])

  const handleYes = useCallback(() => {
    setFadeOut(true)
    setTimeout(() => {
      setShowYes(true)
      if (audioRef.current) {
        audioRef.current.play().catch(() => {})
      }
    }, 600)
  }, [])

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background image with blur overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/background.jpeg')" }}
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />

      {/* Audio */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* Main content */}
      {!showYes ? (
        <div
          className={`relative z-20 text-center px-6 md:px-12 py-10 md:py-14 rounded-[30px] max-w-xl mx-4 transition-all duration-600 ${
            fadeOut ? "opacity-0 scale-95" : "opacity-100 scale-100"
          }`}
          style={{
            background: "rgba(0, 0, 0, 0.4)",
            boxShadow: "0 0 60px rgba(255, 46, 99, 0.25)",
            backdropFilter: "blur(12px)",
          }}
        >
          <h1 className="font-serif text-2xl md:text-4xl leading-relaxed text-foreground text-balance">
            {"Good morning, my love..."}
            <br />
            {"You know I'm not really into Valentine's Day,"}
            <br />
            {"but can I see you today and be your date?"}
          </h1>

          <div className="flex items-center justify-center gap-4 mt-10 relative">
            <button
              onClick={handleYes}
              className="px-8 py-3 rounded-full text-base font-sans font-light tracking-wide bg-primary text-primary-foreground cursor-pointer transition-transform duration-300 hover:scale-110"
              style={{
                boxShadow: "0 0 25px rgba(255, 46, 99, 0.6)",
              }}
            >
              {"Yes \u2764\uFE0F"}
            </button>

            <button
              onMouseOver={moveNoButton}
              onClick={moveNoButton}
              className="px-8 py-3 rounded-full text-base font-sans font-light tracking-wide cursor-pointer transition-transform duration-200"
              style={{
                background: "hsl(0, 0%, 33%)",
                color: "hsl(0, 0%, 98%)",
                transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
              }}
            >
              {"No \uD83D\uDE22"}
            </button>
          </div>
        </div>
      ) : (
        <>
          <FallingHearts />

          <div
            className="relative z-20 text-center px-6 md:px-12 py-10 md:py-14 rounded-[30px] max-w-xl mx-4 animate-fade-in-up"
            style={{
              background: "rgba(0, 0, 0, 0.4)",
              boxShadow: "0 0 60px rgba(255, 46, 99, 0.25)",
              backdropFilter: "blur(12px)",
            }}
          >
            <h1 className="font-serif text-2xl md:text-4xl leading-relaxed text-foreground text-balance">
              {"Waiting for you at Green Plaza,"}
              <br />
              {"at Caf\u00E9 Red Rose after you finish the wedding..."}
              <br />
              {"but don't be late on me, my love."}
            </h1>

            <div className="mt-6">
              <TypewriterText text={"Love you Yura \u2665\uFE0F"} />
            </div>
          </div>

          {/* Flowers */}
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 text-3xl z-20 animate-flower-open">
            {"\uD83C\uDF39 \uD83C\uDF38 \uD83C\uDF37 \uD83C\uDF3A \uD83C\uDF39"}
          </div>

          {/* Hidden heart at bottom */}
          <div
            className="fixed bottom-1 left-1/2 -translate-x-1/2 z-30 text-xs cursor-default opacity-30 hover:opacity-100 transition-opacity duration-500 text-center"
            title="Can't wait to see you ya Yura"
          >
            <span style={{ color: "hsl(342, 90%, 59%)", fontSize: "10px" }}>
              {"\u2764"}
            </span>
          </div>
        </>
      )}
    </div>
  )
}
