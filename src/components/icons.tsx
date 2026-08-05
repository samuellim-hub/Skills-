type P = { className?: string }

const base = 'h-full w-full'

export const Lock = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8 10.5V7.8a4 4 0 1 1 8 0v2.7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
  </svg>
)

export const Flask = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M9.5 3.5h5M10.5 3.5v6.2L5.6 18a2 2 0 0 0 1.7 3h9.4a2 2 0 0 0 1.7-3l-4.9-8.3V3.5"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M7.8 15h8.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const Shield = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M12 3.2 19 6v5.4c0 4.3-2.8 7.6-7 9.4-4.2-1.8-7-5.1-7-9.4V6l7-2.8Z"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="m9 12.2 2.1 2.1 4-4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Truck = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M3 7.5h10.5v9H3zM13.5 10.5h4l3 3v3h-7z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="7" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="17" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const Stethoscope = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M6 3.5v5a4 4 0 0 0 8 0v-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M10 12.5v2a5 5 0 0 0 10 0v-1.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="20" cy="10.8" r="2" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

export const Check = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="m5 12.5 4.4 4.4L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Arrow = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M5 12h13M12.5 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Chevron = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="m7 10 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const Star = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      fill="currentColor"
      d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"
    />
  </svg>
)

export const Bag = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M5.5 8h13l-1 12.5h-11z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9 10V6.8a3 3 0 0 1 6 0V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const Search = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <circle cx="11" cy="11" r="6.2" stroke="currentColor" strokeWidth="1.7" />
    <path d="m15.6 15.6 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
)

export const User = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <circle cx="12" cy="8.5" r="3.6" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4.8 20c.9-3.6 3.8-5.6 7.2-5.6s6.3 2 7.2 5.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const Menu = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
)

export const Close = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
)

export const Whatsapp = ({ className = base }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path
      d="M12 3.8a8.1 8.1 0 0 0-6.9 12.3L4 20.3l4.3-1.1A8.1 8.1 0 1 0 12 3.8Z"
      stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
    />
    <path
      d="M9.4 8.6c.3 0 .5.2.6.5l.5 1.2c.1.3 0 .6-.2.8l-.3.3a5 5 0 0 0 2.6 2.6l.3-.4c.2-.2.5-.3.8-.2l1.2.5c.3.1.5.3.5.6a1.8 1.8 0 0 1-1.8 1.6c-3 0-6-3-6-6a1.8 1.8 0 0 1 1.8-1.5Z"
      fill="currentColor"
    />
  </svg>
)
