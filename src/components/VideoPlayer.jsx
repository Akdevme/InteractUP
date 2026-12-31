import { useEffect, useRef, useState } from 'react'
import {
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'

export const INTERACTUP_VIDEO_URL =
  'https://ha6ki96zir.ucarecd.net/56a23641-209a-4904-8476-b0298dcf1a63/interactup.mp4'

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function VideoPlayer({
  src = INTERACTUP_VIDEO_URL,
  title = 'INTERACTUP™ SHOWREEL.MP4',
  autoPlay = true,
  windowed = false,
  onClose,
  className = '',
}) {
  const wrapperRef = useRef(null)
  const videoRef = useRef(null)

  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [buffering, setBuffering] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (autoPlay) {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {
          // Autoplay with audio may be blocked by browser policy; retry muted
          v.muted = true
          setMuted(true)
          v.play()
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false))
        })
    }
  }, [src, autoPlay])

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === wrapperRef.current)
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused || v.ended) {
      if (v.ended) v.currentTime = 0
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {})
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const handleSeek = (e) => {
    const v = videoRef.current
    if (!v || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    v.currentTime = ratio * duration
    setCurrentTime(v.currentTime)
  }

  const toggleFullscreen = () => {
    const el = wrapperRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const totalBlocks = 24
  const filledBlocks = Math.round((progress / 100) * totalBlocks)

  const playerBody = (
    <div
      ref={wrapperRef}
      className={`relative w-full h-full bg-[#1b0509] flex flex-col overflow-hidden ${
        !windowed ? 'border-2 border-[#fff9eb]' : ''
      } ${className}`}
    >
      {/* Video Screen */}
      <div className="relative flex-1 w-full bg-[#110305] overflow-hidden cursor-pointer" onClick={togglePlay}>
        <video
          ref={videoRef}
          src={src}
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0)
            setBuffering(false)
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onWaiting={() => setBuffering(true)}
          onPlaying={() => {
            setBuffering(false)
            setPlaying(true)
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => {
            setBuffering(false)
            setError(true)
          }}
          className="w-full h-full object-contain bg-[#110305]"
        />

        {/* Subtle CRT pixel scanline texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, #fff9eb 0px, #fff9eb 1px, transparent 1px, transparent 4px)',
          }}
        />

        {/* Live badge */}
        <div className="pointer-events-none absolute top-3 left-3 font-mono text-[9px] sm:text-[10px] font-bold tracking-widest uppercase px-2 py-1 bg-[#1f060a]/85 text-[#9fb2ac] border border-[#9fb2ac]/60 backdrop-blur-sm">
          {error ? '● STREAM ERROR' : buffering ? '● BUFFERING...' : playing ? '● PLAYING' : '❚❚ PAUSED'}
        </div>

        {/* Optional close/back button inside embedded view */}
        {onClose && !windowed && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
            className="absolute top-3 right-3 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#1f060a] hover:bg-[#fff9eb] transition-colors cursor-pointer"
          >
            ← BACK
          </button>
        )}

        {/* Center Play Overlay when paused */}
        {!playing && !error && !buffering && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#1f060a]/30">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#9fb2ac] border-[3px] border-[#1f060a] brutal-shadow flex items-center justify-center">
              <Play className="w-7 h-7 sm:w-9 sm:h-9 text-[#1f060a] fill-current ml-1" />
            </div>
          </div>
        )}

        {/* Error Fallback */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1f060a]/95 text-center p-6">
            <div className="font-mono text-xs text-[#9fb2ac] uppercase tracking-widest mb-2">
              COULD NOT LOAD VIDEO STREAM
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setError(false)
                setBuffering(true)
                videoRef.current?.load()
              }}
              className="font-mono text-xs font-bold uppercase px-4 py-2 bg-[#9fb2ac] text-[#1f060a] border-2 border-[#fff9eb] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              RETRY
            </button>
          </div>
        )}
      </div>

      {/* Custom Retro Pixel Control Bar */}
      <div className="shrink-0 bg-[#9fb2ac] border-t-[3px] border-[#1f060a] px-2.5 sm:px-4 py-2 flex items-center gap-2 sm:gap-3 text-[#1f060a]">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause video' : 'Play video'}
          className="w-8 h-8 shrink-0 bg-[#1f060a] text-[#fff9eb] border border-[#1f060a] hover:bg-[#5d0d18] transition-colors flex items-center justify-center cursor-pointer"
        >
          {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        {/* Pixel Block Progress Bar */}
        <div
          role="slider"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
          onClick={handleSeek}
          className="flex-1 h-6 bg-[#1f060a] border-2 border-[#1f060a] p-0.5 flex items-center gap-[2px] cursor-pointer"
        >
          {Array.from({ length: totalBlocks }).map((_, idx) => (
            <span
              key={idx}
              className={`flex-1 h-full transition-colors duration-100 ${
                idx < filledBlocks
                  ? idx === filledBlocks - 1
                    ? 'bg-[#fff9eb]'
                    : 'bg-[#9fb2ac]'
                  : 'bg-[#5d0d18]/45'
              }`}
            />
          ))}
        </div>

        {/* Time Counter */}
        <div className="hidden sm:block font-mono text-[10px] font-bold tracking-wider tabular-nums whitespace-nowrap bg-[#fff9eb] px-2 py-1 border border-[#1f060a]">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute video' : 'Mute video'}
          className="w-8 h-8 shrink-0 bg-[#fff9eb] text-[#1f060a] border border-[#1f060a] hover:bg-[#5d0d18] hover:text-[#fff9eb] transition-colors flex items-center justify-center cursor-pointer"
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          className="w-8 h-8 shrink-0 bg-[#fff9eb] text-[#1f060a] border border-[#1f060a] hover:bg-[#5d0d18] hover:text-[#fff9eb] transition-colors flex items-center justify-center cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  )

  if (!windowed) return playerBody

  return (
    <div className="w-full bg-[#fff9eb] border-[3px] border-[#1f060a] brutal-shadow-lg overflow-hidden">
      {/* Mac-style retro OS window title bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-[#9fb2ac] border-b-[3px] border-[#1f060a]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-3.5 h-3.5 rounded-sm bg-[#5d0d18] border border-[#1f060a] shrink-0" />
          <span className="w-3.5 h-3.5 rounded-sm bg-[#fff9eb] border border-[#1f060a] shrink-0" />
          <span className="w-3.5 h-3.5 rounded-sm bg-[#16c96c] border border-[#1f060a] shrink-0" />
          <span className="ml-2 font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase text-[#1f060a] truncate">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[#1f060a] shrink-0">
          <Minus className="w-3.5 h-3.5" />
          <Square className="w-3 h-3" />
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video window"
              className="hover:text-[#5d0d18] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <X className="w-3.5 h-3.5" />
          )}
        </div>
      </div>

      <div className="aspect-[16/9] w-full">{playerBody}</div>
    </div>
  )
}
