
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { apiFetch } from './services/api'

const initialTopics = [
  { id: 1, name: 'Neural Networks', subject: 'Machine Learning', completed: false },
  { id: 2, name: 'Supervised Learning', subject: 'Machine Learning', completed: true },
  { id: 3, name: 'Decision Trees', subject: 'Machine Learning', completed: true },
  { id: 4, name: 'SQL Joins', subject: 'DBMS', completed: false },
  { id: 5, name: 'Normalization', subject: 'DBMS', completed: true },
  { id: 6, name: 'Transactions', subject: 'DBMS', completed: false },
  { id: 7, name: 'Process Scheduling', subject: 'OS', completed: false },
  { id: 8, name: 'Memory Management', subject: 'OS', completed: true },
  { id: 9, name: 'Deadlocks', subject: 'OS', completed: false },
]

const subjectColors = {
  'Machine Learning': {
    color: '#D8B8FF',
    background: '#8B45C626',
    icon: '🧠',
  },
  DBMS: {
    color: '#C9A5F5',
    background: '#7137A526',
    icon: '🗄️',
  },
  OS: {
    color: '#E0C7FF',
    background: '#9B55D026',
    icon: '⚙️',
  },
}

function Progress() {
  const navigate = useNavigate()

  const [topics, setTopics] = useState(initialTopics)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const [quizResults, setQuizResults] = useState([])
const [quizLoading, setQuizLoading] = useState(true)
const [quizError, setQuizError] = useState('')


const [topicsLoading, setTopicsLoading] = useState(true)

useEffect(() => {
  const loadTopicProgress = async () => {
    try {
      const savedTopics = await apiFetch('/api/topics/progress')

      setTopics((prev) =>
        prev.map((topic) => {
          const savedTopic = savedTopics.find(
            (item) => item.topicId === topic.id
          )

          return savedTopic
            ? { ...topic, completed: savedTopic.completed }
            : topic
        })
      )
    } catch (error) {
      console.error('Failed to load topic progress:', error)
    } finally {
      setTopicsLoading(false)
    }
  }

  loadTopicProgress()
}, [])


  const completed = topics.filter((topic) => topic.completed).length
  const total = topics.length
  const pending = total - completed
  const percentage = Math.round((completed / total) * 100)

  const subjects = [...new Set(topics.map((topic) => topic.subject))]

  const subjectStats = subjects.map((subject) => {
    const subjectTopics = topics.filter(
      (topic) => topic.subject === subject
    )

    const done = subjectTopics.filter(
      (topic) => topic.completed
    ).length

    return {
      name: subject,
      total: subjectTopics.length,
      completed: done,
      percentage: Math.round((done / subjectTopics.length) * 100),
      theme: subjectColors[subject],
    }
  })

  // Fetch quiz results from the backend
  useEffect(() => {
    const loadQuizResults = async () => {
      try {
        const data = await apiFetch('/api/quiz/results')
        setQuizResults(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('Quiz results loading failed:', error)
        setQuizError(error.message || 'Unable to load quiz results.')
      } finally {
        setQuizLoading(false)
      }
    }

    loadQuizResults()
  }, [])

  // Calculate quiz statistics
  const sortedQuizResults = [...quizResults].sort(
    (a, b) => new Date(b.completedAt) - new Date(a.completedAt)
  )

  const totalAttempts = quizResults.length

  const averageScore = totalAttempts > 0
    ? (
        quizResults.reduce(
          (sum, result) => sum + Number(result.percentage || 0),
          0
        ) / totalAttempts
      ).toFixed(1)
    : 0

  const bestScore = totalAttempts > 0
    ? Math.max(...quizResults.map((result) => Number(result.percentage || 0)))
    : 0

  const latestQuiz = sortedQuizResults[0]

  const filteredTopics = useMemo(() => {
    return topics.filter((topic) => {
      const matchesSearch = topic.name
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchesFilter =
        filter === 'All' ||
        (filter === 'Completed' && topic.completed) ||
        (filter === 'Pending' && !topic.completed)

      return matchesSearch && matchesFilter
    })
  }, [topics, filter, search])


const toggleTopic = async (id) => {
  const selectedTopic = topics.find((topic) => topic.id === id)

  if (!selectedTopic) return

  const updatedTopic = {
    topicId: selectedTopic.id,
    topicName: selectedTopic.name,
    subject: selectedTopic.subject,
    completed: !selectedTopic.completed,
  }

  try {
    const savedTopic = await apiFetch('/api/topics/progress', {
      method: 'PUT',
      body: JSON.stringify(updatedTopic),
    })

    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === id
          ? { ...topic, completed: savedTopic.completed }
          : topic
      )
    )
  } catch (error) {
    console.error('Failed to update topic progress:', error)
    alert(error.message || 'Could not save topic progress.')
  }
}



const resetProgress = async () => {
  const confirmed = window.confirm(
    'Are you sure you want to reset all topic progress?'
  )

  if (!confirmed) return

  try {
    await Promise.all(
      topics.map((topic) =>
        apiFetch('/api/topics/progress', {
          method: 'PUT',
          body: JSON.stringify({
            topicId: topic.id,
            topicName: topic.name,
            subject: topic.subject,
            completed: false,
          }),
        })
      )
    )

    setTopics((prev) =>
      prev.map((topic) => ({ ...topic, completed: false }))
    )

    setFilter('All')
    setSearch('')

    alert('Your topic progress has been reset successfully!')
  } catch (error) {
    console.error('Failed to reset progress:', error)
    alert(error.message || 'Could not reset topic progress.')
  }
}


  return (
    <div className="min-h-screen bg-[#0D0B16] text-white px-4 py-6 md:px-8 md:py-8 relative overflow-hidden">

      {/* Background Glow */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-purple-700/10 blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-violet-700/10 blur-[140px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <p className="text-[#B98AE8] text-xs font-bold tracking-[0.2em] mb-2">
            VIDHA 2.0 / ANALYTICS
          </p>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
            My Learning Progress <span className="text-[#C99AF5]">✦</span>
          </h1>

          <p className="text-sm text-[#A69AB8] mt-2">
            Track your learning journey and celebrate every milestone.
          </p>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2.5 rounded-xl border border-[#62447C]/40 bg-[#171323] text-sm text-[#E0D0F2] hover:bg-[#35204F] hover:border-[#A66AD6]/50 transition-all"
        >
          ← Dashboard
        </button>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto space-y-7">

        {/* Main Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">

          {/* Overall Progress */}
          <div className="sm:col-span-2 rounded-3xl p-6 md:p-8 border border-[#A66AD6]/25 relative overflow-hidden bg-gradient-to-br from-[#35204F] via-[#241832] to-[#171323] shadow-[0_12px_50px_rgba(80,35,120,0.15)]">
            <div className="relative z-10">
              <p className="text-[#D8B8FF] text-sm font-semibold tracking-wide">
                OVERALL LEARNING PROGRESS
              </p>

              <div className="flex flex-wrap items-end justify-between gap-4 mt-4">
                <div>
                  <h2 className="text-5xl font-bold text-white">
                    {percentage}%
                  </h2>
                  <p className="text-sm text-[#D1C0E2]/70 mt-2">
                    Topics successfully completed
                  </p>
                </div>

                <p className="text-xl font-bold text-white">
                  {completed}{' '}
                  <span className="text-[#C7A8E0]/60">/ {total}</span>
                </p>
              </div>

              <div className="h-3 rounded-full mt-7 overflow-hidden bg-[#0D0B16]/60">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.8 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#7137A5] via-[#A66AD6] to-[#E0C7FF] shadow-[0_0_15px_rgba(166,106,214,0.5)]"
                />
              </div>

              <p className="text-xs text-[#D1C0E2]/70 mt-3">
                {pending === 0
                  ? 'All topics completed! Excellent work.'
                  : `${pending} topics remaining. Keep moving forward!`}
              </p>
            </div>

            <div className="absolute -right-16 -bottom-24 w-64 h-64 rounded-full blur-3xl bg-purple-500/20" />
          </div>

          {/* Completed Topics */}
          <div className="rounded-3xl p-6 border border-[#62447C]/30 bg-[#171323] shadow-[0_10px_35px_rgba(0,0,0,0.2)]">
            <p className="text-sm text-[#A69AB8]">Completed Topics</p>

            <p className="text-4xl font-bold text-[#D8B8FF] mt-5">
              {completed}
            </p>

            <p className="text-xs text-[#847795] mt-2">
              Out of {total} topics
            </p>

            <div className="flex gap-1 mt-6">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="h-2 flex-1 rounded-full transition-all"
                  style={{
                    background: topic.completed ? '#A66AD6' : '#352A42',
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Quick Statistics */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-[#171323] border border-[#62447C]/30 rounded-2xl p-5">
            <p className="text-sm text-[#A69AB8]">Completed</p>
            <p className="text-3xl font-bold text-[#D8B8FF] mt-2">
              {completed}
            </p>
            <p className="text-xs text-[#847795] mt-1">
              Topics mastered
            </p>
          </div>

          <div className="bg-[#171323] border border-[#62447C]/30 rounded-2xl p-5">
            <p className="text-sm text-[#A69AB8]">Remaining</p>
            <p className="text-3xl font-bold text-[#C9A5F5] mt-2">
              {pending}
            </p>
            <p className="text-xs text-[#847795] mt-1">
              Topics to complete
            </p>
          </div>
        </section>


{/* Quiz Performance */}
<section className="rounded-3xl p-5 md:p-7 border border-[#A66AD6]/30 bg-[#171323]">

  <div className="mb-5">
    <h2 className="text-xl font-bold text-white">
      Quiz Performance 📊
    </h2>
    <p className="text-sm text-[#A69AB8] mt-1">
      Your actual quiz results from VIDHA.
    </p>
  </div>

  {quizLoading ? (
    <p className="text-sm text-[#A69AB8]">
      Loading quiz results...
    </p>
  ) : quizError ? (
    <p className="text-sm text-rose-400">
      {quizError}
    </p>
  ) : totalAttempts === 0 ? (
    <p className="text-sm text-[#A69AB8]">
      No quiz attempts yet. Complete your first quiz!
    </p>
  ) : (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <div className="rounded-2xl p-4 bg-[#211831]">
          <p className="text-xs text-[#A69AB8]">Total Attempts</p>
          <p className="text-3xl font-bold text-[#D8B8FF] mt-2">
            {totalAttempts}
          </p>
        </div>

        <div className="rounded-2xl p-4 bg-[#211831]">
          <p className="text-xs text-[#A69AB8]">Average Score</p>
          <p className="text-3xl font-bold text-[#D8B8FF] mt-2">
            {averageScore}%
          </p>
        </div>

        <div className="rounded-2xl p-4 bg-[#211831]">
          <p className="text-xs text-[#A69AB8]">Best Score</p>
          <p className="text-3xl font-bold text-[#D8B8FF] mt-2">
            {bestScore}%
          </p>
        </div>

        <div className="rounded-2xl p-4 bg-[#211831]">
          <p className="text-xs text-[#A69AB8]">Latest Score</p>
          <p className="text-3xl font-bold text-[#D8B8FF] mt-2">
            {latestQuiz.percentage}%
          </p>
        </div>

      </div>

      <div className="mt-5 rounded-2xl p-4 bg-[#211831]">
        <p className="text-sm font-semibold text-[#D8B8FF]">
          Latest Quiz Attempt
        </p>

        <p className="text-sm text-[#E8DDF2] mt-2">
          Score: {latestQuiz.score} / {latestQuiz.totalQuestions}
        </p>

        <p className="text-xs text-[#93849F] mt-1">
          Completed: {new Date(latestQuiz.completedAt).toLocaleString()}
        </p>
      </div>
    </>
  )}
</section>


{/* Quiz Attempt History */}
<section className="rounded-3xl p-5 md:p-7 border border-[#A66AD6]/30 bg-[#171323]">

  <div className="mb-5">
    <h2 className="text-xl font-bold text-white">
      Quiz Attempt History 📜
    </h2>
    <p className="text-sm text-[#A69AB8] mt-1">
      Track all your previous quiz attempts.
    </p>
  </div>

  {quizLoading ? (
    <p className="text-sm text-[#A69AB8]">
      Loading quiz history...
    </p>
  ) : quizError ? (
    <p className="text-sm text-rose-400">
      {quizError}
    </p>
  ) : totalAttempts === 0 ? (
    <p className="text-sm text-[#A69AB8]">
      No quiz attempts available yet.
    </p>
  ) : (
    <div className="space-y-3">
      {sortedQuizResults.map((result, index) => (
        <div
          key={result.id}
          className="rounded-2xl p-4 bg-[#211831] flex items-center justify-between gap-4"
        >
          <div>
            <p className="text-white font-semibold">
              Attempt {totalAttempts - index}
            </p>
            <p className="text-xs text-[#93849F] mt-1">
              {new Date(result.completedAt).toLocaleString()}
            </p>
            <p className="text-sm text-[#C8B5D9] mt-2">
              Score: {result.score}/{result.totalQuestions}
            </p>
          </div>

          <div className="text-right">
            <p className="text-2xl font-bold text-[#D8B8FF]">
              {result.percentage}%
            </p>
            <p className="text-xs text-[#A69AB8]">
              {result.percentage >= 75
                ? 'Excellent!'
                : result.percentage >= 50
                ? 'Good effort!'
                : 'Keep practising!'}
            </p>
          </div>
        </div>
      ))}
    </div>
  )}
</section>



        {/* Subject Overview */}
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">
              Subject Overview
            </h2>
            <p className="text-sm text-[#A69AB8] mt-1">
              Your performance across different subjects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {subjectStats.map((subject) => (
              <motion.div
                key={subject.name}
                whileHover={{ y: -3 }}
                className="rounded-2xl p-5 border border-[#62447C]/30 bg-[#171323] hover:border-[#A66AD6]/50 transition-all"
              >
                <div className="flex justify-between items-center mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-xl border border-[#A66AD6]/15"
                    style={{ background: subject.theme.background }}
                  >
                    {subject.theme.icon}
                  </div>

                  <span
                    className="text-sm font-bold"
                    style={{ color: subject.theme.color }}
                  >
                    {subject.percentage}%
                  </span>
                </div>

                <h3 className="font-bold text-[#F1E9FA]">
                  {subject.name}
                </h3>

                <p className="text-xs text-[#93849F] mt-1">
                  {subject.completed} of {subject.total} completed
                </p>

                <div className="h-2 rounded-full mt-5 overflow-hidden bg-[#30243D]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${subject.percentage}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{ background: subject.theme.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Topic Checklist */}
        <section className="rounded-3xl p-5 md:p-7 border border-[#62447C]/30 bg-[#171323] shadow-[0_10px_40px_rgba(0,0,0,0.2)]">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">
                Topic Checklist
              </h2>
              <p className="text-sm text-[#A69AB8] mt-1">
                Update your learning progress topic by topic.
              </p>
            </div>

            <button
              onClick={resetProgress}
              className="text-xs text-[#D5A8E8] hover:text-white border border-[#A66AD6]/30 rounded-lg px-3 py-2 hover:bg-[#35204F] transition-all"
            >
              ↻ Reset Progress
            </button>
          </div>

          {/* Search */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search topics..."
            className="w-full bg-[#211831] border border-[#62447C]/40 rounded-xl px-4 py-3 text-sm text-white placeholder-[#81718F] outline-none focus:border-[#A66AD6] focus:ring-2 focus:ring-[#8B45C6]/20 mb-4 transition-all"
          />

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['All', 'Completed', 'Pending'].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  filter === item
                    ? 'bg-gradient-to-r from-[#7137A5] to-[#9B55D0] text-white shadow-lg shadow-purple-900/30'
                    : 'bg-[#211831] border border-[#62447C]/20 text-[#A69AB8] hover:text-white hover:border-[#A66AD6]/40'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Topics */}
          <div className="space-y-3">
            {filteredTopics.length === 0 ? (
              <div className="text-center py-10 text-sm text-[#A69AB8]">
                No topics found. Try another search or filter.
              </div>
            ) : (
              filteredTopics.map((topic) => (
                <motion.button
                  key={topic.id}
                  type="button"
                  whileTap={{ scale: 0.99 }}
                  onClick={() => toggleTopic(topic.id)}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl text-left border transition-all ${
                    topic.completed
                      ? 'bg-[#35204F]/45 border-[#A66AD6]/35'
                      : 'bg-[#211831] border-[#62447C]/20 hover:border-[#A66AD6]/50 hover:bg-[#2A1D39]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center border-2 transition-all ${
                      topic.completed
                        ? 'bg-[#A66AD6] border-[#A66AD6] text-white'
                        : 'border-[#806A95] text-transparent'
                    }`}
                  >
                    {topic.completed && '✓'}
                  </span>

                  <span className="flex-1 min-w-0">
                    <span
                      className={`block text-sm font-medium ${
                        topic.completed
                          ? 'text-[#D8B8FF] line-through'
                          : 'text-[#E8DDF2]'
                      }`}
                    >
                      {topic.name}
                    </span>

                    <span className="block text-xs text-[#93849F] mt-1">
                      {topic.subject}
                    </span>
                  </span>

                  <span
                    className={`text-xs shrink-0 ${
                      topic.completed ? 'text-[#D8B8FF]' : 'text-[#93849F]'
                    }`}
                  >
                    {topic.completed ? 'Completed' : 'Mark complete'}
                  </span>
                </motion.button>
              ))
            )}
          </div>
        </section>

        {/* Motivation */}
        <section className="rounded-2xl p-5 border border-[#A66AD6]/25 bg-gradient-to-r from-[#35204F] to-[#211831]">
          <h3 className="font-bold text-[#E0C7FF] mb-2">
            ✨ A little motivation
          </h3>

          <p className="text-sm text-[#D1C0E2]/80 leading-6">
            {percentage === 100
              ? 'Amazing! Every topic on your tracker is complete. Keep revising to retain your knowledge!'
              : `You have completed ${percentage}% of your learning topics. ${pending} more to go. Consistency matters more than speed!`}
          </p>
        </section>

        <p className="text-center text-xs text-[#746780] pb-4">
          VIDHA 2.0 · Your progress, your journey.
        </p>
      </main>
    </div>
  )
}

export default Progress
