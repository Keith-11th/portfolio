import { useMemo } from 'react'

function Background() {
  const stars = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
      })),
    []
  )

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#060b1a] pointer-events-none">
      <div className="blob animate-float-a bg-blue-600 w-[620px] h-[620px] -top-48 -left-48" />
      <div className="blob animate-float-b bg-indigo-500 w-[520px] h-[520px] top-1/4 -right-48" />
      <div className="blob animate-float-c bg-sky-500 w-[600px] h-[600px] -bottom-56 left-1/4" />
      <div className="blob animate-float-d bg-violet-600 w-[360px] h-[360px] top-1/2 left-1/2 opacity-30" />

      <div className="absolute inset-0 grid-overlay" />

      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

export default Background
