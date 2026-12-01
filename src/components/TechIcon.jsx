import {
  BarChart3,
  Braces,
  Cpu,
  KeyRound,
  Layers,
  MapPin,
  Palette,
  Plug,
  Smartphone,
  Trophy
} from 'lucide-react'

const SVG = ({ children, size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    {children}
  </svg>
)

export default function TechIcon({ name, size = 20, className = '' }) {
  switch (name) {
    case 'React':
      return (
        <SVG size={size} className={className}>
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            stroke="#61DAFB"
            strokeWidth="1.4"
            transform="rotate(120 12 12)"
          />
        </SVG>
      )

    case 'JavaScript':
      return (
        <SVG size={size} className={className}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <path
            d="M10.5 16.4c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.4.6.8.6.4 0 .6-.2.6-.8v-4.9h1.5v4.9zm6.4.4c0 1.2-.9 1.8-2.3 1.8-1.2 0-2-.5-2.5-1.3l1.2-.8c.3.5.7.8 1.3.8.5 0 .8-.2.8-.5 0-.4-.3-.6-1-.9l-.4-.2c-1-.4-1.6-1-1.6-2 0-1 .8-1.8 2-1.8 1 0 1.7.4 2.1 1.2l-1.2.7c-.2-.4-.5-.6-.9-.6s-.6.2-.6.5c0 .4.2.5.9.8l.4.2c1.2.5 1.8 1.1 1.8 2.1z"
            fill="#111827"
          />
        </SVG>
      )

    case 'HTML5':
      return (
        <SVG size={size} className={className}>
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#E34F26" />
          <path d="M12 4.5v15l5.2-1.9L18.4 4.5H12z" fill="#EF652A" />
          <path
            d="M7.5 7.5h9l-.3 2.2H9.9l.2 2h5.9l-.5 5.1L12 17.8l-3.5-1-.2-2.6h2.1l.1 1.2 1.5.4 1.5-.4.2-1.9H8.1L7.5 7.5z"
            fill="#FFF"
          />
        </SVG>
      )

    case 'CSS3':
      return (
        <SVG size={size} className={className}>
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#1572B6" />
          <path d="M12 4.5v15l5.2-1.9L18.4 4.5H12z" fill="#33A9DC" />
          <path
            d="M7.6 7.5h8.8l-.2 2.1H9.8l.2 2h5.9l-.5 5.1-3.4 1-3.4-1-.2-2.5h2.1l.1 1.1 1.4.4 1.4-.4.2-1.9H8.1l-.5-5.9z"
            fill="#FFF"
          />
        </SVG>
      )

    case 'Tailwind CSS':
      return (
        <SVG size={size} className={className}>
          <path
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z"
            fill="#38BDF8"
          />
        </SVG>
      )

    case 'Python':
      return (
        <SVG size={size} className={className}>
          <path
            d="M11.9 2C8.8 2 9 3.3 9 3.3v1.9h3v.6H6.8S4 5.5 4 9.5s2.5 3.9 2.5 3.9h1.5v-1.9s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.2V3.9S17.2 2 11.9 2zm-1.6 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c3.1 0 2.9-1.3 2.9-1.3v-1.9h-3v-.6h5.2s2.8.3 2.8-3.7-2.5-3.9-2.5-3.9H16v1.9s.1 2.5-2.4 2.5H9.4s-2.3 0-2.3 2.2v2.9S6.8 22 12.1 22zm1.6-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
            fill="#FFD43B"
          />
        </SVG>
      )

    case 'Django':
      return (
        <SVG size={size} className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#092E20" stroke="#44B78B" strokeWidth="1.2" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill="#44B78B"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            dj
          </text>
        </SVG>
      )

    case 'Django REST Framework':
    case 'DRF':
      return (
        <SVG size={size} className={className}>
          <rect x="2" y="4" width="20" height="16" rx="4" fill="#7F1D1D" stroke="#F87171" strokeWidth="1.2" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill="#FCA5A5"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            DRF
          </text>
        </SVG>
      )

    case 'FastAPI':
      return (
        <SVG size={size} className={className}>
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M13 5.5L7.5 13h4.2l-.7 5.5L16.5 11h-4.2l.7-5.5z" fill="#FFF" />
        </SVG>
      )

    case 'Oracle':
      return (
        <SVG size={size} className={className}>
          <rect x="2.5" y="7" width="19" height="10" rx="5" stroke="#F80000" strokeWidth="3.2" />
        </SVG>
      )

    case 'PostgreSQL':
      return (
        <SVG size={size} className={className}>
          <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#4169E1" />
          <path
            d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"
            stroke="#60A5FA"
            strokeWidth="1.7"
            fill="#1E3A8A"
            fillOpacity="0.4"
          />
          <path
            d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"
            stroke="#60A5FA"
            strokeWidth="1.7"
          />
        </SVG>
      )

    case 'MySQL':
      return (
        <SVG size={size} className={className}>
          <path
            d="M4 17c1.8-4.5 5-8.5 9-9.5 2-.5 3.6.3 4.5 1.8-.9-.3-1.8-.2-2.6.4 1.6.8 2.8 2.2 3.4 4.1 1.1.3 1.9 1 2.2 1.9-1.2-.2-2.2 0-3 .5-1.1 1.4-2.5 2.1-4 2.1-1.5 0-2.6-.7-3.4-1.8-1.4 1-3.3 1.2-6.1.5z"
            fill="#00758F"
            stroke="#F29111"
            strokeWidth="1.2"
          />
        </SVG>
      )

    case 'Git':
      return (
        <SVG size={size} className={className}>
          <rect
            x="4.5"
            y="4.5"
            width="15"
            height="15"
            rx="2.5"
            transform="rotate(45 12 12)"
            fill="#F05032"
          />
          <circle cx="12" cy="9" r="1.4" fill="#FFF" />
          <circle cx="12" cy="15.5" r="1.4" fill="#FFF" />
          <circle cx="15" cy="12" r="1.4" fill="#FFF" />
          <path d="M12 10.4v3.7M12 10.2l2 1.4" stroke="#FFF" strokeWidth="1.4" strokeLinecap="round" />
        </SVG>
      )

    case 'GitHub':
      return (
        <SVG size={size} className={className}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0112 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0022 12.24C22 6.58 17.52 2 12 2z"
            fill="currentColor"
          />
        </SVG>
      )

    case 'Bitbucket':
      return (
        <SVG size={size} className={className}>
          <path
            d="M3.3 4.5a.7.7 0 00-.7.82l2.4 14.3a1 1 0 001 .84h12.2a.7.7 0 00.7-.6l2.5-14.54a.7.7 0 00-.7-.82H3.3zm10.4 10.2H10.3l-.9-4.7h5.2l-.9 4.7z"
            fill="#2684FF"
          />
        </SVG>
      )

    case 'Postman':
      return (
        <SVG size={size} className={className}>
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M15.8 8.2l-5.2 3.1 2.1 2.1 3.1-5.2z" fill="#FFF" />
          <circle cx="10.2" cy="13.8" r="1.6" fill="#FFF" />
        </SVG>
      )

    case 'Flutter':
      return (
        <SVG size={size} className={className}>
          <path d="M14 2L4 12l3.1 3.1L20.2 2H14z" fill="#54C5F8" />
          <path d="M14 11.2l-5.4 5.4 3.1 3.1 8.5-8.5H14z" fill="#29B6F6" />
          <path d="M11.7 19.7L14 22h6.2l-5.4-5.4-3.1 3.1z" fill="#01579B" />
        </SVG>
      )

    case 'Dart':
      return (
        <SVG size={size} className={className}>
          <path d="M6.5 6.5L12 3l8 8v7.5H12L4 10.5l2.5-4z" fill="#0175C2" />
          <path d="M6.5 6.5L17.5 6.5 20 11H10.5L6.5 6.5z" fill="#40C4FF" />
          <path d="M10.5 11L20 20.5h-8L6.5 15l4-4z" fill="#29B6F6" />
        </SVG>
      )

    case 'Streamlit':
      return (
        <SVG size={size} className={className}>
          <path d="M2 15.5l4-7.5 6 4.5 6-4.5 4 7.5-10 4.5-10-4.5z" fill="#FF4B4B" />
          <path d="M8 12l4-6 4 6-4 3-4-3z" fill="#FF7B7B" />
        </SVG>
      )

    case 'Scikit-learn':
      return (
        <SVG size={size} className={className}>
          <circle cx="9.5" cy="13" r="6" fill="#3499CD" fillOpacity="0.85" />
          <circle cx="15" cy="11" r="5" fill="#F89939" fillOpacity="0.9" />
        </SVG>
      )

    case 'Pandas':
      return (
        <SVG size={size} className={className}>
          <rect x="6" y="4" width="2.4" height="7" rx="1" fill="#8B5CF6" />
          <rect x="6" y="13" width="2.4" height="7" rx="1" fill="#8B5CF6" />
          <rect x="10.8" y="3" width="2.4" height="18" rx="1" fill="#E70488" />
          <rect x="15.6" y="4" width="2.4" height="7" rx="1" fill="#FACC15" />
          <rect x="15.6" y="13" width="2.4" height="7" rx="1" fill="#38BDF8" />
        </SVG>
      )

    case 'REST APIs':
      return <Plug size={size} className={`text-cyan2 ${className}`} />

    case 'JWT':
      return <KeyRound size={size} className={`text-fuchsia-400 ${className}`} />

    case 'UI/UX Design':
    case 'Mobile App UI':
    case 'Design System':
    case 'Material Design':
      return <Palette size={size} className={`text-amber-300 ${className}`} />

    case 'Machine Learning':
    case 'AI Integration':
      return <Cpu size={size} className={`text-emerald-400 ${className}`} />

    case 'Matplotlib':
    case 'Seaborn':
      return <BarChart3 size={size} className={`text-sky-400 ${className}`} />

    case 'Mobile App':
      return <Smartphone size={size} className={`text-emerald-400 ${className}`} />

    case 'Gamification':
      return <Trophy size={size} className={`text-amber-400 ${className}`} />

    case 'Interactive Maps':
      return <MapPin size={size} className={`text-amber-300 ${className}`} />

    case 'Prototyping':
      return <Layers size={size} className={`text-brand ${className}`} />

    default:
      return <Braces size={size} className={`text-brand ${className}`} />
  }
}
