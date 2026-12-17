
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const weeklyData = [
  { name: 'Durga Mahicherla', score: 980, streak: 12, college: 'Godavari Global University' },
  { name: 'Rahul Sharma', score: 920, streak: 10, college: 'IIT Hyderabad' },
  { name: 'Priya Reddy', score: 890, streak: 9, college: 'BITS Pilani' },
  { name: 'Kiran Kumar', score: 850, streak: 7, college: 'NIT Warangal' },
  { name: 'Ananya Singh', score: 820, streak: 6, college: 'VIT Vellore' },
  { name: 'Sai Teja', score: 790, streak: 5, college: 'JNTUH' },
  { name: 'Meghna Patel', score: 760, streak: 4, college: 'Osmania University' },
  { name: 'Arjun Nair', score: 730, streak: 3, college: 'IIT Bombay' },
]

const allTimeData = [
  { name: 'Priya Reddy', score: 12500, streak: 42, college: 'BITS Pilani' },
  { name: 'Durga Mahicherla', score: 11850, streak: 35, college: 'Godavari Global University' },
  { name: 'Rahul Sharma', score: 11200, streak: 30, college: 'IIT Hyderabad' },
  { name: 'Ananya Singh', score: 10500, streak: 28, college: 'VIT Vellore' },
  { name: 'Kiran Kumar', score: 9800, streak: 25, college: 'NIT Warangal' },
  { name: 'Sai Teja', score: 9200, streak: 21, college: 'JNTUH' },
  { name: 'Arjun Nair', score: 8700, streak: 18, college: 'IIT Bombay' },
  { name: 'Meghna Patel', score: 8100, streak: 15, college: 'Osmania University' },
]

const getRankedData = (data) =>
  [...data]
    .sort((a, b) => b.score - a.score)
    .map((student, index) => ({
      ...student,
      rank: index + 1,
      badge: ['🏆', '🥈', '🥉'][index] || '⭐',
    }))

function Leaderboard() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('weekly')
  const [search, setSearch] = useState('')

  const data = useMemo(
    () => getRankedData(activeTab === 'weekly' ? weeklyData : allTimeData),
    [activeTab]
  )

  const filteredData = data.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.college.toLowerCase().includes(search.toLowerCase())
  )

  const currentUser = data.find(
    (student) => student.name === 'Durga Mahicherla'
  )

  const topThree = data.slice(0, 3)

  const podium = [
    { student: topThree[1], position: 2, height: 'h-24', medal: '🥈' },
    { student: topThree[0], position: 1, height: 'h-32', medal: '🏆' },
    { student: topThree[2], position: 3, height: 'h-20', medal: '🥉' },
  ]

  return (
    <div className="min-h-screen bg-[#0D0B16] text-white px-4 py-6 sm:px-6 lg:px-8 relative overflow-hidden">

      {/* Ambient background glow */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-purple-700/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-violet-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-sm text-[#C59AEF] font-semibold mb-2 tracking-[0.2em]">
              VIDHA COMMUNITY
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Leaderboard <span className="text-[#C59AEF]">🏆</span>
            </h1>

            <p className="text-[#A99BB9] mt-2 text-sm">
              Celebrate progress. Grow together.
            </p>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="px-5 py-3 rounded-xl bg-[#1D1729] border border-[#49345F] text-[#E8D5FA] hover:bg-[#35204F] hover:border-[#8B45C6] transition-all duration-300"
          >
            ← Dashboard
          </button>
        </header>

        {/* User highlight */}
        <section className="relative overflow-hidden rounded-3xl p-6 sm:p-8 mb-8 border border-[#70469A]/40 bg-gradient-to-br from-[#35204F] via-[#241832] to-[#171323] shadow-[0_15px_50px_rgba(91,33,145,0.16)]">

          <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-purple-500/20 blur-3xl" />
          <div className="absolute -left-10 bottom-0 w-48 h-48 rounded-full bg-violet-600/10 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="text-[#D8B8FF] text-sm font-semibold tracking-wider">
                YOUR LEARNING JOURNEY
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold mt-2">
                Every point counts!
              </h2>

              <p className="text-[#D3C2E3]/75 mt-2 max-w-lg text-sm">
                Keep learning, complete quizzes and build your daily study streak.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="bg-black/20 border border-white/10 backdrop-blur rounded-2xl p-4 flex-1 min-w-0 sm:min-w-28">
                <p className="text-[#CDA7F3] text-xs">Your rank</p>
                <p className="text-3xl font-bold mt-1">
                  #{currentUser?.rank ?? '-'}
                </p>
              </div>

              <div className="bg-black/20 border border-white/10 backdrop-blur rounded-2xl p-4 flex-1 min-w-0 sm:min-w-28">
                <p className="text-[#CDA7F3] text-xs">Your points</p>
                <p className="text-3xl font-bold mt-1 tabular-nums">
                  {currentUser?.score.toLocaleString('en-IN') ?? 0}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="flex flex-wrap items-center justify-between gap-4 mb-7">
          <div>
            <h2 className="text-xl font-bold">Top Learners</h2>
            <p className="text-sm text-[#A99BB9] mt-1">
              Discover the most active learners.
            </p>
          </div>

          <div className="flex gap-2 p-1 rounded-xl bg-[#171323] border border-[#382849]">
            {[
              { label: 'This Week', value: 'weekly' },
              { label: 'All Time', value: 'alltime' },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => {
                  setActiveTab(tab.value)
                  setSearch('')
                }}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab.value
                    ? 'bg-gradient-to-r from-[#7137A5] to-[#9B55D0] text-white shadow-lg shadow-purple-950/40'
                    : 'text-[#A99BB9] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Podium */}
        <section className="rounded-3xl bg-[#171323] border border-[#382849] p-5 sm:p-8 mb-8 shadow-[0_12px_40px_rgba(0,0,0,0.2)]">

          <div className="text-center mb-8">
            <p className="text-[#C59AEF] text-sm font-semibold tracking-[0.2em]">
              HALL OF FAME
            </p>
            <h2 className="text-2xl font-bold mt-2">
              Top 3 Champions
            </h2>
          </div>

          <div className="flex justify-center items-end gap-3 sm:gap-8 max-w-xl mx-auto">
            {podium.map((item, index) => (
              <motion.div
                key={`${activeTab}-${item.position}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                className="flex-1 min-w-0 text-center"
              >
                <div className="text-3xl sm:text-4xl mb-2">
                  {item.medal}
                </div>

                <div className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto rounded-full flex items-center justify-center border-2 ${
                  item.position === 1
                    ? 'border-[#D8B8FF] bg-[#8B45C6]/30 shadow-[0_0_25px_rgba(139,69,198,0.3)]'
                    : 'border-[#604777] bg-[#241832]'
                }`}>
                  <span className="text-lg sm:text-xl font-bold text-[#E8D5FA]">
                    {item.student?.name.charAt(0)}
                  </span>
                </div>

                <p className="text-sm font-bold mt-3 truncate">
                  {item.student?.name.split(' ')[0]}
                </p>

                <p className="text-xs text-[#CDA7F3] mt-1">
                  {item.student?.score.toLocaleString('en-IN')} pts
                </p>

                <div className={`mt-3 ${item.height} rounded-t-xl flex items-center justify-center border-t border-white/10 shadow-[0_-5px_25px_rgba(139,69,198,0.12)] ${
                  item.position === 1
                    ? 'bg-gradient-to-b from-[#9B55D0] to-[#4A2869]'
                    : item.position === 2
                      ? 'bg-gradient-to-b from-[#654A7D] to-[#30213E]'
                      : 'bg-gradient-to-b from-[#78436F] to-[#3D203D]'
                }`}>
                  <span className="text-3xl font-black text-white/90">
                    {item.position}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Rankings */}
        <section className="rounded-3xl bg-[#171323] border border-[#382849] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.2)]">

          <div className="p-5 sm:p-6 border-b border-[#382849]">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div>
                <h2 className="text-xl font-bold">Student Rankings</h2>
                <p className="text-sm text-[#A99BB9] mt-1">
                  {activeTab === 'weekly'
                    ? 'Weekly performance'
                    : 'Overall performance'}
                </p>
              </div>

              <span className="text-xs px-3 py-2 rounded-full bg-[#35204F] text-[#D8B8FF] border border-[#70469A]/40">
                {data.length} learners
              </span>
            </div>

            {/* Search */}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search learner or college..."
              className="w-full mt-5 bg-[#211831] border border-[#49345F] rounded-xl px-4 py-3 text-sm text-white placeholder-[#8F809E] outline-none focus:border-[#A66BD6] focus:ring-2 focus:ring-purple-500/10 transition-all"
            />
          </div>

          <div className="divide-y divide-[#30243D]">
            {filteredData.length === 0 ? (
              <p className="text-center text-sm text-[#A99BB9] py-10">
                No learners found.
              </p>
            ) : (
              filteredData.map((student, index) => (
                <motion.div
                  key={student.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className={`flex items-center gap-3 sm:gap-5 px-4 sm:px-6 py-4 transition-colors ${
                    student.name === 'Durga Mahicherla'
                      ? 'bg-[#35204F]/50'
                      : 'hover:bg-white/[0.025]'
                  }`}
                >
                  <span className="w-7 text-center text-lg">
                    {student.badge}
                  </span>

                  <span className="w-7 text-sm font-bold text-[#A99BB9]">
                    #{student.rank}
                  </span>

                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 ${
                    student.name === 'Durga Mahicherla'
                      ? 'bg-[#8B45C6]/30 text-[#E8D5FA] border border-[#A66BD6]/40'
                      : 'bg-[#30213E] text-[#D8C6E8] border border-[#49345F]'
                  }`}>
                    {student.name.charAt(0)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-sm truncate ${
                      student.name === 'Durga Mahicherla'
                        ? 'text-[#D8B8FF]'
                        : 'text-white'
                    }`}>
                      {student.name}
                      {student.name === 'Durga Mahicherla' && (
                        <span className="text-xs ml-2 text-[#C59AEF]">
                          (You)
                        </span>
                      )}
                    </p>

                    <p className="text-xs text-[#A99BB9] truncate mt-1">
                      {student.college}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="font-bold text-[#D8B8FF] tabular-nums text-sm">
                      {student.score.toLocaleString('en-IN')} pts
                    </p>
                    <p className="text-xs text-[#B98BDF] mt-1">
                      🔥 {student.streak} day streak
                    </p>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </section>

        <p className="text-center text-xs text-[#82738F] mt-7">
          VIDHA 2.0 · Learn consistently. Grow together.
        </p>
      </div>
    </div>
  )
}

export default Leaderboard
