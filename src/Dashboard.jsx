
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()
  const [darkMode, setDarkMode] = useState(true)

  const navItems = [
    { name: 'Dashboard', icon: '⌂', path: '/dashboard' },
    { name: 'Study Plan', icon: '▣', path: '/studyplan' },
    { name: 'Quiz', icon: '✎', path: '/quiz' },
    { name: 'Aura AI', icon: '✧', path: '/aura' },
    { name: 'Focus Timer', icon: '◷', path: '/timer' },
    { name: 'My Progress', icon: '▥', path: '/progress' },
    { name: 'Leaderboard', icon: '♛', path: '/leaderboard' },
    { name: 'Interview Prep', icon: '◎', path: '/interview' },
    { name: 'Mock Interview', icon: '▤', path: '/mock' },
  ]

  const studyPlan = [
    { subject: 'Machine Learning', time: '2 hours', priority: 'High', icon: '🧠' },
    { subject: 'Database Management', time: '1.5 hours', priority: 'Medium', icon: '💾' },
    { subject: 'Operating Systems', time: '1 hour', priority: 'Low', icon: '💻' },
  ]

  const weeklyData = [
    { day: 'Mon', hours: 3 },
    { day: 'Tue', hours: 5 },
    { day: 'Wed', hours: 2 },
    { day: 'Thu', hours: 6 },
    { day: 'Fri', hours: 4 },
    { day: 'Sat', hours: 7 },
    { day: 'Sun', hours: 3 },
  ]

  const weakTopics = ['Neural Networks', 'OS Scheduling', 'DBMS Joins']
  const strongTopics = ['Python Basics', 'Linear Algebra', 'Git & GitHub']

  const theme = darkMode
    ? {
        page: 'bg-[#0D0B16] text-white',
        sidebar: 'bg-[#110E1B] border-[#30233F]',
        card: 'bg-[#171323] border-[#30233F]',
        inner: 'bg-[#211831]',
        heading: 'text-white',
        muted: 'text-[#A99BB9]',
        hover: 'hover:bg-[#261B35]',
        border: 'border-[#30233F]',
      }
    : {
        page: 'bg-[#F7F3FC] text-[#241832]',
        sidebar: 'bg-white border-[#E9DFF2]',
        card: 'bg-white border-[#E9DFF2]',
        inner: 'bg-[#F3ECF9]',
        heading: 'text-[#241832]',
        muted: 'text-[#796B88]',
        hover: 'hover:bg-[#F3ECF9]',
        border: 'border-[#E9DFF2]',
      }

  const cardClass = `${theme.card} border rounded-[22px] shadow-[0_8px_30px_rgba(0,0,0,0.12)]`

  return (
    <div className={`min-h-screen ${theme.page} transition-colors duration-300 relative overflow-hidden`}>

      {/* Ambient background glow */}
      {darkMode && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-48 left-[25%] w-[550px] h-[550px] bg-purple-700/[0.10] rounded-full blur-[150px]" />
          <div className="absolute top-[45%] right-[-180px] w-[450px] h-[450px] bg-violet-600/[0.07] rounded-full blur-[150px]" />
          <div className="absolute bottom-[-200px] left-[20%] w-[400px] h-[400px] bg-fuchsia-700/[0.05] rounded-full blur-[130px]" />
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className={`hidden md:flex fixed left-0 top-0 h-screen w-[255px] flex-col border-r ${theme.sidebar} p-5 z-30`}>

        <div className="flex items-center gap-3 mb-10 px-1">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#A45CE0] via-[#823CC0] to-[#51277D] flex items-center justify-center text-2xl shadow-lg shadow-purple-700/30">
            ✦
          </div>
          <div>
            <h1 className="text-[25px] font-extrabold tracking-[3px]">VIDHA</h1>
            <p className={`text-[10px] tracking-[2px] ${theme.muted}`}>
              LEARN · ADAPT · GROW
            </p>
          </div>
        </div>

        <p className={`text-[10px] font-bold tracking-[2px] uppercase ${theme.muted} px-3 mb-4`}>
          Main Workspace
        </p>

        <nav className="space-y-1.5 flex-1">
          {navItems.map(item => (
            <button
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                item.name === 'Dashboard'
                  ? 'bg-gradient-to-r from-[#7137A5] to-[#9B55D0] text-white shadow-lg shadow-purple-900/30'
                  : `${theme.muted} ${theme.hover} hover:text-[#D8B8FF]`
              }`}
            >
              <span className="text-xl w-6 text-center">{item.icon}</span>
              <span className="text-[13px] font-semibold">{item.name}</span>
              {item.name === 'Aura AI' && (
                <span className="ml-auto text-[9px] font-bold px-2 py-1 rounded-md bg-purple-400/15 text-[#D8B8FF]">
                  AI
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="relative overflow-hidden rounded-2xl p-4 bg-gradient-to-br from-[#38224F] to-[#21152F] border border-purple-400/20">
          <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-purple-400/20 blur-2xl" />
          <div className="relative">
            <span className="text-2xl">✨</span>
            <p className="font-bold text-sm mt-3 text-white">Keep growing!</p>
            <p className="text-[11px] text-purple-200/70 mt-1 leading-5">
              Small steps every day lead to big results.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/')}
          className={`mt-5 text-sm text-left px-3 py-3 rounded-xl ${theme.muted} hover:text-red-400 hover:bg-red-500/5 transition`}
        >
          ↪ Sign out
        </button>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 md:ml-[255px] p-4 sm:p-6 lg:p-8 max-w-[1700px]">

        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-7">
          <div>
            <p className={`text-xs font-medium tracking-wide ${theme.muted}`}>
              YOUR PERSONAL LEARNING SPACE
            </p>
            <h2 className={`text-3xl sm:text-[34px] font-extrabold tracking-tight ${theme.heading} mt-1`}>
              Dashboard <span className="text-[#B77AE8]">✦</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`${cardClass} px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold ${theme.heading} hover:border-purple-400/50 transition`}
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>

            <button
              onClick={() => navigate('/mood')}
              className="bg-gradient-to-r from-[#7137A5] to-[#9B55D0] hover:brightness-110 text-white px-3 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-purple-900/30 transition"
            >
              + Daily Check-In
            </button>
          </div>
        </header>

        {/* Mobile Navigation */}
        <div className="md:hidden flex gap-2 overflow-x-auto pb-4 mb-5">
          {navItems.map(item => (
            <button
              key={item.name}
              onClick={() => navigate(item.path)}
              className={`shrink-0 px-4 py-2.5 rounded-xl text-xs font-semibold border ${
                item.name === 'Dashboard'
                  ? 'bg-gradient-to-r from-[#7137A5] to-[#9B55D0] text-white border-transparent'
                  : `${theme.card} ${theme.muted}`
              }`}
            >
              {item.icon} {item.name}
            </button>
          ))}
        </div>

        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-[28px] p-6 sm:p-9 mb-7 bg-gradient-to-br from-[#281638] via-[#48245F] to-[#251536] border border-purple-400/20 shadow-xl shadow-purple-950/30">

          <div className="absolute -right-16 -top-20 w-72 h-72 rounded-full border border-purple-200/10" />
          <div className="absolute -right-5 -top-9 w-52 h-52 rounded-full border border-purple-200/10" />
          <div className="absolute right-10 bottom-[-110px] w-64 h-64 rounded-full bg-purple-400/15 blur-[70px]" />
          <div className="absolute left-1/2 top-0 w-64 h-64 bg-fuchsia-400/10 blur-[90px]" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.07] border border-white/10 text-[10px] font-bold tracking-[1.5px] text-[#D8B8FF] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B77AE8]" />
              YOUR LEARNING JOURNEY
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight">
              Welcome back! 👋
            </h2>

            <p className="text-purple-100/75 mt-4 text-sm sm:text-base leading-7 max-w-xl">
              Every concept you learn brings you one step closer to your goals.
              Let's make today productive!
            </p>

            <button
              onClick={() => navigate('/studyplan')}
              className="mt-7 bg-[#E8D5FA] text-[#43205D] font-bold px-6 py-3 rounded-xl hover:bg-white hover:-translate-y-0.5 transition shadow-lg text-sm"
            >
              View My Study Plan <span className="ml-2">→</span>
            </button>
          </div>

          <div className="hidden lg:flex absolute right-16 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-purple-200/20 bg-white/[0.04] items-center justify-center text-7xl shadow-2xl">
            🚀
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
          {[
            { title: 'Day Streak', value: '7 Days', icon: '🔥', note: 'Keep the streak alive', color: 'text-orange-400', bar: 'bg-orange-400', width: '75%' },
            { title: 'Quiz Score', value: '82%', icon: '🎯', note: 'Great performance', color: 'text-[#C99BEF]', bar: 'bg-[#A45CE0]', width: '82%' },
            { title: 'Topics Completed', value: '12', icon: '📚', note: 'Keep learning more', color: 'text-[#D8B8FF]', bar: 'bg-[#B77AE8]', width: '65%' },
            { title: 'Study Hours', value: '30 hrs', icon: '⏱️', note: 'This week', color: 'text-[#A879DB]', bar: 'bg-[#8B45C6]', width: '78%' },
          ].map(stat => (
            <div
              key={stat.title}
              className={`${cardClass} relative overflow-hidden p-5 group hover:-translate-y-1 hover:border-purple-400/30 transition-all duration-300`}
            >
              <div className="absolute -right-10 -top-10 w-28 h-28 rounded-full bg-purple-500/[0.07] blur-2xl" />
              <div className="relative">
                <div className="flex justify-between items-center">
                  <p className={`text-xs font-semibold ${theme.muted}`}>{stat.title}</p>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-400/10 flex items-center justify-center text-xl">
                    {stat.icon}
                  </div>
                </div>

                <h3 className={`text-3xl font-extrabold mt-4 ${stat.color}`}>
                  {stat.value}
                </h3>
                <p className={`text-[11px] ${theme.muted} mt-1.5`}>{stat.note}</p>

                <div className={`mt-5 h-1.5 rounded-full ${darkMode ? 'bg-white/10' : 'bg-gray-100'}`}>
                  <div className={`h-full rounded-full ${stat.bar}`} style={{ width: stat.width }} />
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Weekly Analytics and Study Plan */}
        <section className="grid grid-cols-1 xl:grid-cols-5 gap-5 mb-7">

          <div className={`${cardClass} p-5 sm:p-6 xl:col-span-3`}>
            <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
              <div>
                <h3 className={`text-lg font-bold ${theme.heading}`}>Weekly Activity</h3>
                <p className={`text-xs ${theme.muted} mt-1`}>Your study hours throughout the week</p>
              </div>
              <span className="text-[10px] font-bold bg-purple-500/10 text-[#C99BEF] border border-purple-400/10 px-3 py-2 rounded-lg">
                THIS WEEK
              </span>
            </div>

            <div className="flex items-end justify-between gap-3 h-48 px-1">
              {weeklyData.map((item, index) => (
                <div key={item.day} className="flex flex-col items-center gap-3 flex-1 h-full justify-end">
                  <span className={`text-[10px] font-semibold ${theme.muted}`}>{item.hours}h</span>
                  <div
                    className={`w-full max-w-10 rounded-t-xl relative overflow-hidden ${darkMode ? 'bg-[#30213E]' : 'bg-[#EAE0F3]'}`}
                    style={{ height: `${(item.hours / 8) * 125}px` }}
                  >
                    <div
                      className={`absolute inset-0 rounded-t-xl ${
                        index === 5
                          ? 'bg-gradient-to-t from-[#7137A5] to-[#D2A2F3]'
                          : 'bg-gradient-to-t from-[#583078] to-[#A879DB]'
                      }`}
                    />
                  </div>
                  <span className={`text-[10px] font-medium ${theme.muted}`}>{item.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Study Plan */}
          <div className={`${cardClass} p-5 sm:p-6 xl:col-span-2`}>
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className={`text-lg font-bold ${theme.heading}`}>Today's Study Plan</h3>
                <p className={`text-xs ${theme.muted} mt-1`}>Your learning priorities</p>
              </div>
              <span className="text-2xl">📅</span>
            </div>

            <div className="space-y-3">
              {studyPlan.map(item => (
                <div key={item.subject} className={`${theme.inner} rounded-xl p-3 flex items-center gap-3 border ${theme.border}`}>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-xl shrink-0">
                    {item.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`font-semibold text-xs ${theme.heading}`}>{item.subject}</p>
                    <p className={`text-[10px] ${theme.muted} mt-1`}>{item.time}</p>
                  </div>

                  <span className={`text-[9px] font-bold px-2 py-1 rounded-lg ${
                    item.priority === 'High'
                      ? 'bg-red-500/10 text-red-400'
                      : item.priority === 'Medium'
                        ? 'bg-amber-500/10 text-amber-400'
                        : 'bg-emerald-500/10 text-emerald-400'
                  }`}>
                    {item.priority}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/studyplan')}
              className="w-full mt-5 py-3 rounded-xl text-[#C99BEF] text-xs font-bold border border-purple-500/20 hover:bg-purple-500/10 transition"
            >
              Open Full Study Plan →
            </button>
          </div>
        </section>

        {/* Topic Performance */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">

          <div className={`${cardClass} p-5 sm:p-6`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-rose-500/10 flex items-center justify-center text-xl">📈</div>
              <div>
                <h3 className={`font-bold ${theme.heading}`}>Topics to Improve</h3>
                <p className={`text-[11px] ${theme.muted} mt-1`}>Give these topics extra attention</p>
              </div>
            </div>

            <div className="space-y-3">
              {weakTopics.map(topic => (
                <div key={topic} className={`${theme.inner} rounded-xl px-4 py-3 flex items-center justify-between gap-2 border ${theme.border}`}>
                  <span className={`text-xs font-medium ${theme.heading}`}>{topic}</span>
                  <span className="text-[9px] font-bold text-rose-400 bg-rose-500/10 px-2 py-1 rounded-lg whitespace-nowrap">
                    NEEDS REVISION
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={`${cardClass} p-5 sm:p-6`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center text-xl">🏆</div>
              <div>
                <h3 className={`font-bold ${theme.heading}`}>Your Strong Topics</h3>
                <p className={`text-[11px] ${theme.muted} mt-1`}>You are doing well in these areas</p>
              </div>
            </div>

            <div className="space-y-3">
              {strongTopics.map(topic => (
                <div key={topic} className={`${theme.inner} rounded-xl px-4 py-3 flex items-center justify-between gap-2 border ${theme.border}`}>
                  <span className={`text-xs font-medium ${theme.heading}`}>{topic}</span>
                  <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">
                    STRONG
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Aura AI Insight */}
        <section className="relative overflow-hidden rounded-[24px] p-6 sm:p-7 bg-gradient-to-r from-[#2B193D] via-[#38204D] to-[#21162F] border border-purple-400/20 mb-7">
          <div className="absolute -right-12 -top-16 w-60 h-60 rounded-full bg-purple-400/15 blur-[70px]" />
          <div className="absolute right-1/3 bottom-[-100px] w-48 h-48 rounded-full bg-fuchsia-400/10 blur-[70px]" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex gap-4">
              <div className="w-12 h-12 shrink-0 rounded-2xl bg-gradient-to-br from-[#A45CE0]/30 to-[#51277D]/30 border border-purple-300/20 flex items-center justify-center text-2xl">
                ✨
              </div>

              <div>
                <p className="text-[#D8B8FF] text-[10px] font-extrabold tracking-[2px] uppercase">
                  AURA AI INSIGHT
                </p>
                <h3 className="text-white text-lg font-bold mt-2">
                  A little focus can make a big difference!
                </h3>
                <p className="text-purple-100/70 text-xs mt-2 max-w-2xl leading-6">
                  Based on the sample performance shown here, Neural Networks needs more revision.
                  Try a focused 45-minute study session to strengthen your understanding.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate('/aura')}
              className="shrink-0 bg-[#E8D5FA] text-[#43205D] font-bold px-5 py-3 rounded-xl hover:bg-white transition text-xs"
            >
              Chat with Aura →
            </button>
          </div>
        </section>

        <footer className={`text-center text-[10px] ${theme.muted} py-5`}>
          Made with <span className="text-[#B77AE8]">✦</span> for your learning journey · VIDHA 2.0
        </footer>
      </main>
    </div>
  )
}

export default Dashboard
