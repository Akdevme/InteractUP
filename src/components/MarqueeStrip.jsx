export default function MarqueeStrip({
  items = [
    '6,000+ MEMBERS',
    '45+ CAMPUSES',
    '100% FREE ECOSYSTEM',
    '30S SPEAK BOOTH',
    'PAN-INDIA LIVE PROJECTS',
    'ZERO STAGE FEAR',
  ],
  bg = 'bg-[#9fb2ac]',
  text = 'text-[#1f060a]',
}) {
  const repeated = [...items, ...items, ...items]
  return (
    <div
      className={`relative z-30 w-full overflow-hidden border-y-2 border-[#1f060a] py-3 select-none ${bg} ${text}`}
    >
      <div className="flex whitespace-nowrap animate-[marquee_24s_linear_infinite]">
        {repeated.map((label, idx) => (
          <span
            key={idx}
            className="font-mono text-xs sm:text-sm font-bold tracking-widest uppercase mx-6 inline-flex items-center gap-6"
          >
            <span>{label}</span>
            <span className="w-2 h-2 bg-current rotate-45 inline-block" />
          </span>
        ))}
      </div>
    </div>
  )
}
