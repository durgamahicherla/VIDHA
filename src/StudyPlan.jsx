import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch } from './services/api'

function StudyPlan() {
  const navigate = useNavigate()

  const [subjects, setSubjects] = useState([''])
  const [examDate, setExamDate] = useState('')
  const [dailyHours, setDailyHours] = useState(3)
  const [plan, setPlan] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
const [success, setSuccess] = useState('')
const [savedPlans, setSavedPlans] = useState([])
const [loadingPlans, setLoadingPlans] = useState(true)

useEffect(() => {
  const fetchSavedPlans = async () => {
    try {
      const data = await apiFetch('/api/study-plans')
      setSavedPlans(data)
    } catch (err) {
      console.error('Unable to load saved plans:', err)
    } finally {
      setLoadingPlans(false)
    }
  }

  fetchSavedPlans()
}, [])

  const today = new Date().toISOString().split('T')[0]

  const addSubject = () => setSubjects([...subjects, ''])

  const updateSubject = (index, value) => {
    const updated = [...subjects]
    updated[index] = value
    setSubjects(updated)
  }

  const removeSubject = (index) => {
    if (subjects.length === 1) {
      setSubjects([''])
      return
    }
    setSubjects(subjects.filter((_, i) => i !== index))
  }



const generatePlan = async () => {
  const validSubjects = subjects
    .map(s => s.trim())
    .filter(Boolean)

  if (validSubjects.length === 0) {
    setError('Please enter at least one subject.')
    return
  }

  if (!examDate) {
    setError('Please select your exam date.')
    return
  }

  const todayDate = new Date()
  todayDate.setHours(0, 0, 0, 0)

  const exam = new Date(`${examDate}T00:00:00`)
  const daysLeft = Math.ceil(
    (exam - todayDate) / (1000 * 60 * 60 * 24)
  )

  if (daysLeft < 0) {
    setError('Exam date cannot be in the past.')
    return
  }

  const totalHours = (daysLeft + 1) * dailyHours

  const hoursPerSubject = Math.round(
    (totalHours / validSubjects.length) * 10
  ) / 10

  const priorities = ['High', 'High', 'Medium', 'Medium', 'Low']

  const generatedPlan = validSubjects.map((subject, index) => {
    const minutes = Math.round(
      (dailyHours / validSubjects.length) * 60
    )

    return {
      subject,
      hoursPerSubject,
      priority: priorities[index] || 'Low',
      dailyTime: minutes >= 60
        ? `${(minutes / 60).toFixed(1)} hrs/day`
        : `${minutes} mins/day`
    }
  })

  setError('')
  setSuccess('')
  setSaving(true)

  try {
    const savedPlan = await apiFetch('/api/study-plans', {
      method: 'POST',
      body: JSON.stringify({
        examDate,
        dailyHours,
        daysLeft,
        totalHours,
        subjects: generatedPlan
      })
    })

    setSavedPlans(prev => [savedPlan, ...prev])

    setPlan({
      id: savedPlan.id,
      daysLeft,
      generatedPlan,
      totalHours
    })

    setSuccess('Your study plan has been saved successfully!')
  } catch (err) {
    setError(err.message || 'Unable to save your study plan.')
  } finally {
    setSaving(false)
  }
}


  const priorityStyle = {
    High: 'bg-rose-500/10 text-rose-300 border-rose-400/20',
    Medium: 'bg-amber-500/10 text-amber-300 border-amber-400/20',
    Low: 'bg-purple-400/10 text-purple-200 border-purple-300/20'
  }

  const cardStyle = {
    background: 'linear-gradient(145deg, #1D1729, #171323)',
    border: '1px solid rgba(180, 130, 230, 0.13)'
  }

  const inputStyle = {
    background: '#100D19',
    border: '1px solid rgba(180, 130, 230, 0.18)'
  }

  return (
    <div
      className="min-h-screen text-white px-4 py-6 md:px-8 md:py-8 relative overflow-hidden"
      style={{ background: '#0D0B16' }}
    >
      {/* Ambient background glow */}
      <div className="fixed top-0 left-1/4 w-80 h-80 rounded-full bg-purple-700/10 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-96 h-96 rounded-full bg-violet-600/10 blur-[140px] pointer-events-none" />

      {/* Header */}
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-8 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-purple-300 text-xs font-bold tracking-[0.2em]">
              VIDHA 2.0
            </span>
            <span className="text-purple-400/40">/</span>
            <span className="text-purple-300/60 text-xs tracking-widest">
              PLANNER
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            Study Planner <span className="text-purple-300">✦</span>
          </h1>

          <p className="text-sm mt-2 text-purple-100/50">
            Build a smarter study routine and prepare with confidence.
          </p>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2.5 rounded-xl text-sm text-purple-100/80 hover:text-white transition"
          style={{
            background: '#1C1728',
            border: '1px solid rgba(180, 130, 230, 0.2)'
          }}
        >
          ← Dashboard
        </button>
      </header>

      <main className="max-w-6xl mx-auto relative z-10">

        {!plan ? (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

            {/* Left information panel */}
            <section
              className="lg:col-span-2 rounded-3xl p-6 md:p-8 flex flex-col justify-between overflow-hidden relative min-h-[530px]"
              style={{
                background: 'linear-gradient(145deg, #35204F 0%, #21152F 48%, #171323 100%)',
                border: '1px solid rgba(194, 150, 245, 0.25)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.25)'
              }}
            >
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-purple-400/15 blur-[70px]" />

              <div className="relative z-10">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-7"
                  style={{
                    background: 'rgba(255,255,255,0.09)',
                    border: '1px solid rgba(255,255,255,0.12)'
                  }}
                >
                  📚
                </div>

                <p className="text-purple-200/70 text-xs font-bold tracking-[0.2em] mb-4">
                  PLAN YOUR SUCCESS
                </p>

                <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                  Your goals.
                  <br />
                  Your schedule.
                  <br />
                  <span className="text-purple-200">Your success.</span>
                </h2>

                <p className="text-sm text-purple-100/65 mt-6 leading-7">
                  Tell VIDHA about your subjects, exam date and available
                  study hours. We'll create a structured plan to help
                  you organize your preparation.
                </p>
              </div>

              <div className="mt-12 space-y-5 relative z-10">
                {[
                  ['01', 'Add your subjects'],
                  ['02', 'Choose your exam date'],
                  ['03', 'Set your daily study time']
                ].map(([number, label]) => (
                  <div key={number} className="flex items-center gap-4">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-purple-200"
                      style={{
                        background: 'rgba(216,184,255,0.12)',
                        border: '1px solid rgba(216,184,255,0.15)'
                      }}
                    >
                      {number}
                    </span>
                    <span className="text-sm text-purple-100/80">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="absolute -bottom-24 -right-12 w-64 h-64 rounded-full bg-purple-500/15 blur-[80px]" />
            </section>

            {/* Planner form */}
            <section
              className="lg:col-span-3 rounded-3xl p-5 md:p-8"
              style={{
                ...cardStyle,
                boxShadow: '0 20px 60px rgba(0,0,0,0.2)'
              }}
            >
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-purple-300 text-lg">✦</span>
                  <span className="text-xs font-bold tracking-widest text-purple-300">
                    PERSONALIZED PLANNING
                  </span>
                </div>

                <h2 className="text-xl md:text-2xl font-bold">
                  Create your study plan
                </h2>

                <p className="text-sm mt-2 text-purple-100/45">
                  Enter your preparation details below.
                </p>
              </div>

              {/* Subjects */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-semibold text-purple-50">
                    📖 Your Subjects
                  </label>

                  <span className="text-xs text-purple-300 px-3 py-1 rounded-full bg-purple-400/10">
                    {subjects.filter(s => s.trim()).length} added
                  </span>
                </div>

                <div className="space-y-3">
                  {subjects.map((subject, index) => (
                    <div key={index} className="flex gap-2">
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => updateSubject(index, e.target.value)}
                        placeholder={`Subject ${index + 1} (e.g. Machine Learning)`}
                        className="min-w-0 flex-1 rounded-xl px-4 py-3.5 text-sm text-white outline-none transition focus:border-purple-400 placeholder:text-purple-100/25"
                        style={inputStyle}
                      />

                      <button
                        onClick={() => removeSubject(index)}
                        className="w-12 rounded-xl text-purple-200/50 hover:text-rose-300 hover:bg-rose-400/10 transition"
                        title="Remove subject"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={addSubject}
                  className="mt-4 text-sm text-purple-300 hover:text-purple-200 font-semibold transition"
                >
                  + Add another subject
                </button>
              </div>

              {/* Exam date */}
              <div className="mb-8">
                <label className="text-sm font-semibold block mb-3 text-purple-50">
                  📅 Exam Date
                </label>

                <input
                  type="date"
                  value={examDate}
                  min={today}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none focus:border-purple-400 transition"
                  style={{ ...inputStyle, colorScheme: 'dark' }}
                />
              </div>

              {/* Daily hours */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-5">
                  <label className="text-sm font-semibold text-purple-50">
                    ⏰ Daily Study Hours
                  </label>

                  <span
                    className="px-4 py-2 rounded-xl text-sm font-bold text-purple-100"
                    style={{
                      background: 'linear-gradient(135deg, #542D76, #35204F)',
                      border: '1px solid rgba(216,184,255,0.2)'
                    }}
                  >
                    {dailyHours} hours
                  </span>
                </div>

                <input
                  type="range"
                  min="1"
                  max="12"
                  value={dailyHours}
                  onChange={(e) => setDailyHours(Number(e.target.value))}
                  className="w-full accent-purple-400 cursor-pointer"
                />

                <div className="flex justify-between text-xs mt-3 text-purple-100/35">
                  <span>1 hour</span>
                  <span>6 hours</span>
                  <span>12 hours</span>
                </div>
              </div>

              {error && (
                <p className="text-sm text-rose-300 mb-4 bg-rose-500/10 border border-rose-400/20 rounded-xl px-4 py-3">
                  ⚠️ {error}
                </p>
              )}

              {success && (
  <p className="text-sm text-green-300 mb-4 bg-green-500/10 border border-green-400/20 rounded-xl px-4 py-3">
    ✓ {success}
  </p>
)}

              <button
                onClick={generatePlan}
                className="w-full py-4 rounded-xl font-bold text-white transition hover:scale-[1.01] hover:shadow-lg hover:shadow-purple-900/30"
                style={{
                  background: 'linear-gradient(100deg, #7137A5, #9B55D0)',
                  boxShadow: '0 8px 25px rgba(139,69,198,0.2)'
                }}
              >
                {saving ? 'Saving Your Plan...' : 'Generate My Study Plan ✨'}
              </button>
            </section>
          </div>
        ) : (
          <div className="space-y-6">

            {/* Results heading */}
            <div
              className="rounded-3xl p-6 md:p-8 relative overflow-hidden"
              style={{
                background: 'linear-gradient(120deg, #35204F, #21152F 65%, #171323)',
                border: '1px solid rgba(216,184,255,0.2)'
              }}
            >
              <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full bg-purple-400/15 blur-[80px]" />

              <div className="relative z-10">
                <p className="text-purple-200 text-xs font-bold tracking-[0.2em] mb-3">
                  YOUR PREPARATION ROADMAP
                </p>

                <h2 className="text-2xl md:text-3xl font-bold">
                  Your study plan is ready! 🎯
                </h2>

                <p className="text-sm text-purple-100/60 mt-3">
                  Stay consistent, follow your schedule and track your preparation.
                </p>
              </div>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  label: 'Days Left',
                  value: plan.daysLeft,
                  icon: '📅',
                  color: '#D8B8FF'
                },
                {
                  label: 'Hours Per Day',
                  value: dailyHours,
                  icon: '⏰',
                  color: '#C49AEF'
                },
                {
                  label: 'Total Study Hours',
                  value: plan.totalHours,
                  icon: '📖',
                  color: '#E8D5FA'
                }
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-5 transition hover:-translate-y-1"
                  style={cardStyle}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-purple-100/50">
                      {item.label}
                    </span>
                    <span className="text-xl">{item.icon}</span>
                  </div>

                  <p
                    className="text-3xl font-bold mt-4"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Subject plan */}
            <section
              className="rounded-3xl p-5 md:p-7"
              style={cardStyle}
            >
              <div className="mb-7">
                <p className="text-purple-300 text-xs font-bold tracking-widest mb-2">
                  YOUR SUBJECTS
                </p>

                <h3 className="text-xl font-bold">
                  Subject-wise Schedule
                </h3>

                <p className="text-sm mt-2 text-purple-100/45">
                  Your available study time divided across your subjects.
                </p>
              </div>

              <div className="space-y-4">
                {plan.generatedPlan.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl p-5 transition hover:border-purple-400/30"
                    style={{
                      background: 'linear-gradient(145deg, #211831, #171323)',
                      border: '1px solid rgba(180,130,230,0.13)'
                    }}
                  >
                    <div className="flex flex-wrap justify-between gap-3 items-center">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-purple-100"
                          style={{
                            background: 'linear-gradient(135deg, #7137A5, #35204F)'
                          }}
                        >
                          {index + 1}
                        </div>

                        <h4 className="font-semibold text-purple-50">
                          {item.subject}
                        </h4>
                      </div>

                      <span className={`text-xs px-3 py-1.5 rounded-full border font-semibold ${priorityStyle[item.priority]}`}>
                        {item.priority} Priority
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div>
                        <p className="text-xs text-purple-100/40 tracking-wider">
                          DAILY STUDY TIME
                        </p>

                        <p className="text-sm font-semibold mt-2 text-purple-100">
                          {item.dailyTime}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-purple-100/40 tracking-wider">
                          TOTAL ALLOCATED TIME
                        </p>

                        <p className="text-sm font-semibold mt-2 text-purple-100">
                          {item.hoursPerSubject} hours
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Insight */}
            <section
              className="rounded-2xl p-5 md:p-6"
              style={{
                background: 'linear-gradient(120deg, #35204F, #21152F)',
                border: '1px solid rgba(216,184,255,0.2)'
              }}
            >
              <h3 className="font-bold text-purple-200 mb-3">
                ✨ VIDHA Study Insight
              </h3>

              <p className="text-sm text-purple-100/75 leading-7">
                You have <strong>{plan.daysLeft} days</strong> remaining.
                Try to study for <strong>{dailyHours} hours every day</strong>.
                Your available study time has been divided across
                your {plan.generatedPlan.length} subjects.
                Remember to take short breaks and revise regularly!
              </p>
            </section>

            <button
              onClick={() => setPlan(null)}
              className="w-full py-4 rounded-xl font-bold text-purple-100 transition hover:bg-purple-400/10"
              style={{
                background: '#1D1729',
                border: '1px solid rgba(180,130,230,0.2)'
              }}
            >
              ← Create Another Study Plan
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default StudyPlan
