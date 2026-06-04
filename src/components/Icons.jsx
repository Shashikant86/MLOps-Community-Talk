/*
 * Lightweight line-art icons. Each is a 24x24 stroke SVG that inherits the
 * current text color, so it picks up the accent color wherever it is dropped.
 * Kept deliberately simple and consistent (1.8 stroke, round caps).
 */
const S = ({ children, size = 22 }) => (
  <svg
    className="ic"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
)

export const IconBrain = (p) => (
  <S {...p}>
    <path d="M12 5a2.5 2.5 0 0 0-5 .2A2.5 2.5 0 0 0 4.5 9 2.5 2.5 0 0 0 5 13a2.5 2.5 0 0 0 2 4 2.5 2.5 0 0 0 5-.2Z" />
    <path d="M12 5a2.5 2.5 0 0 1 5 .2A2.5 2.5 0 0 1 19.5 9 2.5 2.5 0 0 1 19 13a2.5 2.5 0 0 1-2 4 2.5 2.5 0 0 1-5-.2Z" />
  </S>
)

export const IconSession = (p) => (
  <S {...p}>
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <path d="M3 8h18M7 12l2 2 2-2M7 12V8" />
  </S>
)

export const IconSearch = (p) => (
  <S {...p}>
    <circle cx="11" cy="11" r="6" />
    <path d="m20 20-3.2-3.2" />
  </S>
)

export const IconTarget = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
  </S>
)

export const IconClock = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 8v4l2.5 2" />
  </S>
)

export const IconBook = (p) => (
  <S {...p}>
    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z" />
    <path d="M4 5v14" />
  </S>
)

export const IconGear = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
  </S>
)

export const IconBolt = (p) => (
  <S {...p}>
    <path d="M13 2 4 13h6l-1 9 9-11h-6Z" />
  </S>
)

export const IconLayers = (p) => (
  <S {...p}>
    <path d="m12 3 9 5-9 5-9-5Z" />
    <path d="m3 13 9 5 9-5M3 16l9 5 9-5" />
  </S>
)

export const IconGraph = (p) => (
  <S {...p}>
    <circle cx="6" cy="6" r="2.4" />
    <circle cx="18" cy="7" r="2.4" />
    <circle cx="12" cy="18" r="2.4" />
    <path d="M7.7 7.6 10.6 16M16.3 8.7 13 16M8.2 6.4h7.6" />
  </S>
)

export const IconDatabase = (p) => (
  <S {...p}>
    <ellipse cx="12" cy="6" rx="7" ry="3" />
    <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
    <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
  </S>
)

export const IconShield = (p) => (
  <S {...p}>
    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6Z" />
    <path d="m9 12 2 2 4-4" />
  </S>
)

export const IconBridge = (p) => (
  <S {...p}>
    <path d="M3 8c2 0 3 1.5 3 4M21 8c-2 0-3 1.5-3 4" />
    <path d="M3 12h18M6 12v5M18 12v5M12 12v5M3 8h18" />
  </S>
)

export const IconSparkle = (p) => (
  <S {...p}>
    <path d="M12 3v6M12 15v6M3 12h6M15 12h6" />
    <path d="M7 7l3 3M14 14l3 3M17 7l-3 3M10 14l-3 3" />
  </S>
)

export const IconFiles = (p) => (
  <S {...p}>
    <path d="M8 3h6l5 5v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path d="M14 3v5h5M9 13h6M9 17h6" />
  </S>
)

/* filled brand marks (use currentColor) */
const Brand = ({ children, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{children}</svg>
)
export const IconGithub = (p) => (
  <Brand {...p}><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17 4.7 18 5 18 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z" /></Brand>
)
export const IconLinkedin = (p) => (
  <Brand {...p}><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></Brand>
)
export const IconX = (p) => (
  <Brand {...p}><path d="M18.9 1.5h3.4l-7.4 8.5L24 22.5h-6.8l-5.3-7-6.1 7H2.4l7.9-9.1L0 1.5h7l4.8 6.4L18.9 1.5zm-1.2 19h1.9L6.4 3.4H4.4l13.3 17.1z" /></Brand>
)

export const IconRecycle = (p) => (
  <S {...p}>
    <path d="M7 8 4.5 12l2 1M17 16l2.5-4-2-1" />
    <path d="M4.5 12A8 8 0 0 1 18 8.5M19.5 12A8 8 0 0 1 6 15.5" />
    <path d="m9 5 2 2-2 2M15 19l-2-2 2-2" />
  </S>
)
