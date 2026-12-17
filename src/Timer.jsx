
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function Timer() {
  const navigate = useNavigate()

  const [selectedTime, setSelectedTime] = useState(25)
  const [minutes, setMinutes] = useState(25)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const [mode, setMode] = useState('focus')
  const [completed, setCompleted] = useState(false)

  const totalSeconds = selectedTime * 60
  const remainingSeconds = minutes * 60 + seconds
  const progress = totalSeconds > 0
    ? ((totalSeconds - remainingSeconds) / totalSeconds) * 100
    : 0

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      if (minutes === 0 && seconds === 0) {
        setIsRunning(false)

        if (mode === 'focus') {
          setSessions((prev) => prev + 1)
        }

        setCompleted(true)
        return
      }

      if (seconds === 0) {
        setMinutes((prev) => prev - 1)
        setSeconds(59)
      } else {
        setSeconds((prev) => prev - 1)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, minutes, seconds, mode])

  const selectTime = (time) => {
    setIsRunning(false)
    setMode('focus')
    setSelectedTime(time)
    setMinutes(time)
    setSeconds(0)
    setCompleted(false)
  }

  const reset = () => {
    setIsRunning(false)
    setMinutes(selectedTime)
    setSeconds(0)
    setCompleted(false)
  }

  const startBreak = (breakMinutes) => {
    setMode('break')
    setSelectedTime(breakMinutes)
    setMinutes(breakMinutes)
    setSeconds(0)
    setCompleted(false)
    setIsRunning(false)
  }

  const startFocus = () => {
    setMode('focus')
    setSelectedTime(25)
    setMinutes(25)
    setSeconds(0)
    setCompleted(false)
    setIsRunning(false)
  }

  const formatTime = (value) => String(value).padStart(2, '0')

  const circumference = 2 * Math.PI * 45

  return (
    <div className="min-h-screen bg-[#0D0B16] text-white px-4 sm:px-6 py-6 relative overflow-hidden">

      {/* Background Glow */}
      <div className="fixed top-[-120px] right-[-80px] w-80 h-80 bg-purple-700/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="fixed bottom-[-120px] left-[-80px] w-80 h-80 bg-violet-700/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7137A5] to-[#D8B8FF] flex items-center justify-center text-xl shadow-lg shadow-purple-900/30">
              ⏱️
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Focus Studio
              </h1>
              <p className="text-sm text-[#A69AB8]">
                Your personal productivity space
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 rounded-xl bg-[#171323] border border-[#62447C]/40 text-sm text-[#D8C9E8] hover:text-white hover:bg-[#35204F] hover:border-[#A66AD6]/50 transition-all"
          >
            ← Dashboard
          </button>
        </div>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6">

          {/* Main Timer */}
          <div className="bg-[#171323] border border-[#62447C]/30 rounded-3xl p-6 sm:p-10 flex flex-col items-center shadow-[0_15px_50px_rgba(0,0,0,0.25)]">

            {/* Mode */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#35204F] border border-[#A66AD6]/30 text-[#D8B8FF] text-xs font-semibold tracking-wider">
              {mode === 'focus' ? '🧠 FOCUS SESSION' : '☕ BREAK TIME'}
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold mt-5 text-white">
              {mode === 'focus'
                ? 'Time to concentrate'
                : 'Relax and recharge'}
            </h2>

            <p className="text-sm text-[#A69AB8] mt-2 text-center">
              {mode === 'focus'
                ? 'One task at a time. Give it your best.'
                : 'Step away from your screen for a while.'}
            </p>

            {/* Focus Presets */}
            {mode === 'focus' && (
              <div className="flex flex-wrap justify-center gap-2 mt-8">
                {[15, 25, 45, 60].map((time) => (
                  <button
                    key={time}
                    onClick={() => selectTime(time)}
                    className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                      selectedTime === time
                        ? 'bg-gradient-to-r from-[#7137A5] to-[#9B55D0] text-white shadow-lg shadow-purple-900/30'
                        : 'bg-[#211831] text-[#A69AB8] border border-[#62447C]/30 hover:border-[#A66AD6]/60 hover:text-white'
                    }`}
                  >
                    {time} min
                  </button>
                ))}
              </div>
            )}

            {/* Timer Circle */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 my-8">
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 100 100"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#352A42"
                  strokeWidth="3.5"
                />

                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#A66AD6"
                  strokeWidth="3.5"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - progress / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                  style={{
                    filter: 'drop-shadow(0 0 5px rgba(166,106,214,0.5))'
                  }}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl sm:text-6xl font-bold tracking-wider tabular-nums text-white">
                  {formatTime(minutes)}:{formatTime(seconds)}
                </span>

                <span className="text-sm text-[#A69AB8] mt-3">
                  {isRunning ? 'Stay focused ✨' : 'Ready when you are'}
                </span>

                <span className="text-xs text-[#D8B8FF] mt-3">
                  {Math.round(progress)}% completed
                </span>
              </div>
            </div>

            {/* Timer Controls */}
            <div className="flex gap-3 w-full max-w-sm">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setCompleted(false)
                  setIsRunning((prev) => !prev)
                }}
                disabled={completed}
                className={`flex-1 py-3.5 rounded-xl font-semibold transition-all ${
                  completed
                    ? 'bg-[#352A42] text-[#81718F] cursor-not-allowed'
                    : isRunning
                      ? 'bg-[#7137A5] hover:bg-[#8245B8] text-white'
                      : 'bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:from-[#8245B8] hover:to-[#A66AD6] text-white shadow-lg shadow-purple-900/30'
                }`}
              >
                {isRunning ? 'Ⅱ Pause' : '▶ Start'}
              </motion.button>

              <button
                onClick={reset}
                className="px-6 py-3 rounded-xl bg-[#352A42] hover:bg-[#49365D] border border-[#62447C]/30 text-[#D8C9E8] transition-all"
              >
                ↻ Reset
              </button>
            </div>

            {/* Completion Message */}
            {completed && (
              <div className="w-full max-w-sm mt-6 p-4 rounded-2xl bg-[#35204F]/60 border border-[#A66AD6]/30 text-center">
                <p className="text-[#E0C7FF] font-semibold">
                  {mode === 'focus'
                    ? '🎉 Focus session completed!'
                    : '☀️ Break completed!'}
                </p>

                <p className="text-sm text-[#C9B8D8] mt-1">
                  {mode === 'focus'
                    ? 'Great work! Take a short break.'
                    : 'Ready for another focus session?'}
                </p>

                {mode === 'focus' ? (
                  <button
                    onClick={() => startBreak(5)}
                    className="mt-3 px-5 py-2 rounded-lg bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:from-[#8245B8] hover:to-[#A66AD6] text-white text-sm font-semibold transition-all"
                  >
                    Start 5-min Break
                  </button>
                ) : (
                  <button
                    onClick={startFocus}
                    className="mt-3 px-5 py-2 rounded-lg bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:from-[#8245B8] hover:to-[#A66AD6] text-white text-sm font-semibold transition-all"
                  >
                    Start Focus Session
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Side Panel */}
          <div className="space-y-5">

            {/* Completed Sessions */}
            <div className="bg-[#171323] border border-[#62447C]/30 rounded-2xl p-6">
              <p className="text-sm text-[#A69AB8]">
                Completed Focus Sessions
              </p>

              <div className="flex items-end justify-between mt-3">
                <span className="text-4xl font-bold text-[#D8B8FF]">
                  {sessions}
                </span>
                <span className="text-2xl">🔥</span>
              </div>

              <div className="h-2 rounded-full bg-[#352A42] mt-5 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#7137A5] to-[#D8B8FF] rounded-full transition-all"
                  style={{
                    width: `${Math.min(sessions / 4 * 100, 100)}%`
                  }}
                />
              </div>

              <p className="text-xs text-[#A69AB8] mt-2">
                {Math.min(sessions, 4)} / 4 sessions towards your daily goal
              </p>
            </div>

            {/* Break Shortcuts */}
            <div className="bg-[#171323] border border-[#62447C]/30 rounded-2xl p-6">
              <h3 className="font-semibold mb-4 text-white">
                Quick Breaks ☕
              </h3>

              <div className="space-y-3">
                {[5, 10, 15].map((time) => (
                  <button
                    key={time}
                    onClick={() => startBreak(time)}
                    className="w-full flex items-center justify-between bg-[#211831] hover:bg-[#35204F] border border-[#62447C]/25 hover:border-[#A66AD6]/40 rounded-xl px-4 py-3 transition-all"
                  >
                    <span className="text-sm text-[#D8C9E8]">
                      {time} minute break
                    </span>
                    <span className="text-[#C99AF5] text-sm">→</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Focus Tip */}
            <div className="bg-gradient-to-br from-[#35204F] to-[#171323] border border-[#A66AD6]/25 rounded-2xl p-6">
              <div className="text-2xl mb-3">💡</div>

              <h3 className="font-semibold text-[#E0C7FF] mb-2">
                Focus Tip
              </h3>

              <p className="text-sm text-[#D1C0E2]/80 leading-relaxed">
                Keep your phone away, close unnecessary tabs, and focus on one task until the timer ends.
              </p>
            </div>

          </div>
        </div>

        <p className="text-center text-xs text-[#746780] mt-8">
          VIDHA Focus Studio · Make every minute count.
        </p>
      </div>
    </div>
  )
}

export default Timer
