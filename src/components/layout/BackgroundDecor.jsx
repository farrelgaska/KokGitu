function StickerFrame({ children, shape }) {
  return (
    <svg
      className="background-decor__svg"
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      {shape === 'circle' ? (
        <circle className="doodle-frame" cx="20" cy="20" r="17" />
      ) : shape === 'diamond' ? (
        <path className="doodle-frame" d="M20 2.5 37.5 20 20 37.5 2.5 20Z" />
      ) : (
        <rect className="doodle-frame" x="3" y="3" width="34" height="34" rx="6" />
      )}
      <g className="doodle-mark">{children}</g>
    </svg>
  )
}

function SparkleDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="m20 8 2.7 8.2L31 19l-8.3 2.8L20 30l-2.7-8.2L9 19l8.3-2.8Z" />
    </StickerFrame>
  )
}

function BracesDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="M16 9h-2.2c-2 0-3 1.3-3 3.5v3.2c0 2.2-1.2 3.5-3.3 4.3 2.1.8 3.3 2.1 3.3 4.3v3.2c0 2.2 1 3.5 3 3.5H16M24 9h2.2c2 0 3 1.3 3 3.5v3.2c0 2.2 1.2 3.5 3.3 4.3-2.1.8-3.3 2.1-3.3 4.3v3.2c0 2.2-1 3.5-3 3.5H24" />
    </StickerFrame>
  )
}

function HeartDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="M20 30S9 24 9 16.7c0-5.7 7.4-7.2 11-2.2 3.6-5 11-3.5 11 2.2C31 24 20 30 20 30Z" />
    </StickerFrame>
  )
}

function ErrorDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <text x="20" y="23.5" textAnchor="middle">
        404
      </text>
    </StickerFrame>
  )
}

function BoltDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="m22.5 7-11 15h7l-1 11 11-16h-7Z" />
    </StickerFrame>
  )
}

function QuestionDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="M14 15.5c.4-4 3-6.2 6.7-6.2 3.9 0 6.5 2.3 6.5 5.7 0 3-1.6 4.2-4 5.7-2.1 1.3-3.1 2.4-3.1 4.5" />
      <circle cx="20.1" cy="30.2" r="1.5" />
    </StickerFrame>
  )
}

function CrossDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="m12 12 16 16M28 12 12 28" />
    </StickerFrame>
  )
}

function BangDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="M20 9v15" />
      <circle cx="20" cy="30" r="1.7" />
    </StickerFrame>
  )
}

function CodeDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="m16 12-7 8 7 8M24 12l7 8-7 8M22 9l-4 22" />
    </StickerFrame>
  )
}

function FlowerDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <circle cx="20" cy="12" r="5" />
      <circle cx="28" cy="20" r="5" />
      <circle cx="20" cy="28" r="5" />
      <circle cx="12" cy="20" r="5" />
      <circle cx="20" cy="20" r="3.5" />
    </StickerFrame>
  )
}

function PlusDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="M20 10v20M10 20h20" />
    </StickerFrame>
  )
}

function BugDoodle({ shape }) {
  return (
    <StickerFrame shape={shape}>
      <path d="M16 13c0-3 1.7-5 4-5s4 2 4 5M14 18h12v7c0 4-2.4 7-6 7s-6-3-6-7Z" />
      <path d="M14 20 9 17M14 25 8 25M26 20l5-3M26 25h6M20 18v14" />
    </StickerFrame>
  )
}

const doodles = {
  bang: BangDoodle,
  bolt: BoltDoodle,
  braces: BracesDoodle,
  bug: BugDoodle,
  code: CodeDoodle,
  cross: CrossDoodle,
  error: ErrorDoodle,
  flower: FlowerDoodle,
  heart: HeartDoodle,
  plus: PlusDoodle,
  question: QuestionDoodle,
  sparkle: SparkleDoodle,
}

const decorations = [
  { type: 'sparkle', top: 11, left: 3, size: 26, rotate: -10, tone: 'pink', shape: 'circle' },
  { type: 'braces', top: 16, left: 96, size: 34, rotate: 8, tone: 'blue', shape: 'square' },
  { type: 'heart', top: 24, left: 2, size: 24, rotate: -8, tone: 'orange', shape: 'circle' },
  { type: 'error', top: 32, left: 97, size: 36, rotate: 7, tone: 'purple', shape: 'square' },
  { type: 'bolt', top: 43, left: 4, size: 28, rotate: -12, tone: 'yellow', shape: 'diamond' },
  { type: 'question', top: 54, left: 96, size: 25, rotate: 11, tone: 'pink', shape: 'circle' },
  { type: 'cross', top: 65, left: 3, size: 22, rotate: 9, tone: 'mint', shape: 'square' },
  { type: 'bang', top: 76, left: 97, size: 24, rotate: -9, tone: 'orange', shape: 'diamond' },
  { type: 'code', top: 87, left: 4, size: 36, rotate: 6, tone: 'blue', shape: 'square' },
  { type: 'flower', top: 94, left: 95, size: 30, rotate: -7, tone: 'purple', shape: 'circle' },

  { type: 'plus', top: 13, left: 15, size: 22, rotate: 12, tone: 'mint', shape: 'circle', visibility: 'mobile-hidden' },
  { type: 'sparkle', top: 20, left: 84, size: 25, rotate: -8, tone: 'orange', shape: 'diamond', visibility: 'mobile-hidden' },
  { type: 'bug', top: 29, left: 12, size: 34, rotate: -5, tone: 'purple', shape: 'square', visibility: 'mobile-hidden' },
  { type: 'heart', top: 37, left: 88, size: 23, rotate: 9, tone: 'pink', shape: 'circle', visibility: 'mobile-hidden' },
  { type: 'braces', top: 48, left: 13, size: 32, rotate: 7, tone: 'yellow', shape: 'square', visibility: 'mobile-hidden' },
  { type: 'flower', top: 58, left: 86, size: 29, rotate: -11, tone: 'mint', shape: 'circle', visibility: 'mobile-hidden' },
  { type: 'error', top: 69, left: 14, size: 36, rotate: -7, tone: 'orange', shape: 'square', visibility: 'mobile-hidden' },
  { type: 'bolt', top: 79, left: 87, size: 27, rotate: 10, tone: 'blue', shape: 'diamond', visibility: 'mobile-hidden' },
  { type: 'cross', top: 89, left: 15, size: 23, rotate: -10, tone: 'pink', shape: 'square', visibility: 'mobile-hidden' },
  { type: 'question', top: 96, left: 83, size: 26, rotate: 8, tone: 'yellow', shape: 'circle', visibility: 'mobile-hidden' },
  { type: 'sparkle', top: 35, left: 51, size: 22, rotate: 10, tone: 'purple', shape: 'diamond', visibility: 'mobile-hidden' },
  { type: 'plus', top: 73, left: 49, size: 21, rotate: -8, tone: 'mint', shape: 'circle', visibility: 'mobile-hidden' },

  { type: 'bang', top: 9, left: 73, size: 21, rotate: -7, tone: 'orange', shape: 'diamond', visibility: 'desktop-only' },
  { type: 'flower', top: 18, left: 29, size: 28, rotate: 11, tone: 'pink', shape: 'circle', visibility: 'desktop-only' },
  { type: 'code', top: 26, left: 72, size: 36, rotate: -5, tone: 'blue', shape: 'square', visibility: 'desktop-only' },
  { type: 'cross', top: 41, left: 26, size: 23, rotate: 8, tone: 'yellow', shape: 'square', visibility: 'desktop-only' },
  { type: 'sparkle', top: 50, left: 74, size: 26, rotate: -12, tone: 'purple', shape: 'diamond', visibility: 'desktop-only' },
  { type: 'bug', top: 61, left: 28, size: 35, rotate: 6, tone: 'mint', shape: 'square', visibility: 'desktop-only' },
  { type: 'heart', top: 71, left: 75, size: 24, rotate: -9, tone: 'pink', shape: 'circle', visibility: 'desktop-only' },
  { type: 'braces', top: 81, left: 30, size: 32, rotate: 9, tone: 'orange', shape: 'square', visibility: 'desktop-only' },
  { type: 'bolt', top: 91, left: 70, size: 28, rotate: -8, tone: 'yellow', shape: 'diamond', visibility: 'desktop-only' },
  { type: 'question', top: 98, left: 42, size: 24, rotate: 7, tone: 'blue', shape: 'circle', visibility: 'desktop-only' },
]

function BackgroundDecor() {
  return (
    <div className="background-decor" aria-hidden="true">
      {decorations.map((item, index) => {
        const Doodle = doodles[item.type]

        return (
          <span
            className={`background-decor__item background-decor__item--${item.tone}${
              item.visibility ? ` is-${item.visibility}` : ''
            }`}
            key={`${item.type}-${item.top}-${index}`}
            style={{
              '--decor-left': `${item.left}%`,
              '--decor-rotation': `${item.rotate}deg`,
              '--decor-size': `${item.size}px`,
              '--decor-top': `${item.top}%`,
            }}
          >
            <Doodle shape={item.shape} />
          </span>
        )
      })}
    </div>
  )
}

export default BackgroundDecor
