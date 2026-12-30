export default function InteractUpMark({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle outer gear silhouette */}
      <path
        d="M28 6H36L37.5 11.5C39.2 12 40.8 12.7 42.3 13.6L47.3 10.7L53 16.4L50.1 21.4C51 22.9 51.7 24.5 52.2 26.2L57.7 27.7V35.7L52.2 37.2C51.7 38.9 51 40.5 50.1 42L53 47L47.3 52.7L42.3 49.8C40.8 50.7 39.2 51.4 37.5 51.9L36 57.4H28L26.5 51.9C24.8 51.4 23.2 50.7 21.7 49.8L16.7 52.7L11 47L13.9 42C13 40.5 12.3 38.9 11.8 37.2L6.3 35.7V27.7L11.8 26.2C12.3 24.5 13 22.9 13.9 21.4L11 16.4L16.7 10.7L21.7 13.6C23.2 12.7 24.8 12 26.5 11.5L28 6Z"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Back overlapping speech bubble */}
      <path
        d="M36 22C43.2 22 49 26.5 49 32C49 34.4 47.9 36.6 46 38.4L47.5 43.2L42.1 41.2C40.3 41.7 38.2 42 36 42C30.4 42 25.7 39.2 23.9 35.3"
        fill="#1f060a"
        stroke="#9fb2ac"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Front overlapping speech bubble */}
      <path
        d="M19 25.5C19 19.7 24.8 15 32 15C39.2 15 45 19.7 45 25.5C45 31.3 39.2 36 32 36C29.4 36 27 35.4 25 34.3L19.2 36.4L20.8 31.5C19.6 29.8 19 27.7 19 25.5Z"
        fill="#fff9eb"
        stroke="#1f060a"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Three bold speaking dots */}
      <circle cx="26.5" cy="25.5" r="2.2" fill="#1f060a" />
      <circle cx="32" cy="25.5" r="2.2" fill="#5d0d18" />
      <circle cx="37.5" cy="25.5" r="2.2" fill="#1f060a" />

      {/* Podium-mic "I" foreground accent */}
      <path d="M11 40H21L19.6 43.5H12.4L11 40Z" fill="#9fb2ac" stroke="#1f060a" strokeWidth="1.5" />
      <rect x="14.3" y="43.5" width="3.4" height="8" fill="#fff9eb" stroke="#1f060a" strokeWidth="1.3" />
      <rect x="11.8" y="51.5" width="8.4" height="2.6" rx="0.6" fill="#9fb2ac" stroke="#1f060a" strokeWidth="1.2" />
      <path d="M16 40V37.2L19.5 34.8" stroke="#fff9eb" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="20.2" cy="34.2" r="1.8" fill="#9fb2ac" />
    </svg>
  )
}
