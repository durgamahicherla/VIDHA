
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

function MoodCheckIn() {
  const [mood, setMood] = useState(null)
  const [focus, setFocus] = useState(5)
  const [intention, setIntention] = useState('')
  const navigate = useNavigate()

  const moods = [
    { emoji: '😞', label: 'Terrible', value: 1, color: 'border-red-400 bg-red-500/10' },
    { emoji: '😕', label: 'Bad', value: 2, color: 'border-orange-400 bg-orange-500/10' },
    { emoji: '😐', label: 'Okay', value: 3, color: 'border-yellow-400 bg-yellow-500/10' },
    { emoji: '😊', label: 'Good', value: 4, color: 'border-green-400 bg-green-500/10' },
    { emoji: '🔥', label: 'Amazing', value: 5, color: 'border-violet-400 bg-violet-500/10' },
  ]

  const focusMessage =
    focus <= 3
      ? 'Take it slow. Small steps matter. 🌱'
      : focus <= 6
        ? 'You are getting ready. Keep going! 💜'
        : focus <= 8
          ? 'Great focus! You can achieve a lot. ✨'
          : 'You are in the zone. Make it count! 🚀'

  const handleStart = () => {
    if (!mood) return
    // Mood and focus will be saved to MySQL during backend integration.
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#0D0B16] text-white flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute top-[-120px] right-[-80px] w-80 h-80 bg-violet-600/20 rounded-full blur-[110px]" />
      <div className="absolute bottom-[-120px] left-[-80px] w-80 h-80 bg-violet-500/10 rounded-full blur-[110px]" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-2xl"
      >
        <div className="bg-[#111329] border border-white/10 rounded-3xl p-6 sm:p-9 shadow-2xl shadow-purple-950/30">

          {/* Header */}
          <div className="text-center mb-9">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-400/20 text-violet-300 text-xs font-medium mb-5">
              <span>✦</span> YOUR DAILY CHECK-IN
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Good Morning! <span>👋</span>
            </h1>

            <p className="text-[#a1a1bd] mt-3 text-sm sm:text-base">
              Before we begin, take a moment for yourself.
            </p>
          </div>

          {/* Mood selection */}
          <div className="mb-9">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">
                How are you feeling today?
              </h2>
              <span className="text-xs text-[#a1a1bd]">Step 01</span>
            </div>

            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {moods.map((item) => (
                <motion.button
                  key={item.value}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setMood(item.value)}
                  className={`flex flex-col items-center justify-center gap-2 rounded-2xl border p-3 sm:p-4 transition-all duration-200 ${
                    mood === item.value
                      ? `${item.color} scale-105 shadow-lg`
                      : 'bg-[#1B1A32] border-white/5 hover:border-violet-400/40'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl">
                    {item.emoji}
                  </span>

                  <span
                    className={`text-[10px] sm:text-xs font-medium ${
                      mood === item.value
                        ? 'text-white'
                        : 'text-[#a1a1bd]'
                    }`}
                  >
                    {item.label}
                  </span>

                  {mood === item.value && (
                    <span className="text-[10px] text-violet-300">
                      Selected ✓
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Focus slider */}
          <div className="mb-8 bg-[#1B1A32] border border-white/5 rounded-2xl p-5">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="font-semibold">
                  Your Focus Level
                </h2>
                <p className="text-xs text-[#a1a1bd] mt-1">
                  How ready are you to concentrate?
                </p>
              </div>

              <div className="text-right">
                <span className="text-2xl font-bold text-violet-400">
                  {focus}
                </span>
                <span className="text-sm text-[#a1a1bd]">/10</span>
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="10"
              value={focus}
              onChange={(e) => setFocus(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer"
            />

            <div className="flex justify-between text-xs text-[#a1a1bd] mt-2">
              <span>Low focus</span>
              <span>High focus</span>
            </div>

            <p className="text-sm text-violet-300 mt-4 text-center">
              {focusMessage}
            </p>
          </div>

          {/* Daily intention */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <label className="font-semibold text-sm">
                Today's Study Intention
              </label>
              <span className="text-xs text-[#777895]">
                Optional
              </span>
            </div>

            <textarea
              value={intention}
              onChange={(e) => setIntention(e.target.value)}
              placeholder="What would you like to achieve today?"
              rows={2}
              className="w-full bg-[#1B1A32] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none resize-none focus:border-violet-500 transition"
            />
          </div>

          {/* Start button */}
          <button
            onClick={handleStart}
            disabled={!mood}
            className={`w-full font-semibold py-4 rounded-xl transition-all duration-300 ${
              mood
                ? 'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white shadow-lg shadow-purple-900/30 hover:-translate-y-0.5'
                : 'bg-[#1B1A32] text-gray-500 cursor-not-allowed'
            }`}
          >
            Start My Study Session <span className="ml-2">→</span>
          </button>

          {!mood && (
            <p className="text-center text-xs text-[#777895] mt-3">
              Select your mood to continue.
            </p>
          )}

          {mood && (
            <p className="text-center text-xs text-[#a1a1bd] mt-4">
              Today's mood: {moods.find((item) => item.value === mood)?.emoji}
              {' '} · Focus: {focus}/10
            </p>
          )}
        </div>

        <p className="text-center text-xs text-gray-500 mt-5">
          VIDHA · Your learning journey, one day at a time.
        </p>
      </motion.div>
    </div>
  )
}

export default MoodCheckIn
